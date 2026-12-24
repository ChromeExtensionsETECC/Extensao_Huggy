(() => {
  'use strict';

  // Forma de onda nos áudios do chat: mostra, antes do play, os trechos de silêncio e os
  // trechos estourados (clipping). O áudio é baixado da mesma URL que a Huggy já usa para tocá-lo
  // e decodificado só no navegador; nada é enviado para fora. A largura da onda cresce com a
  // duração do áudio, entre um mínimo e um máximo, para não quebrar o layout do balão.
  // Se o download/decodificação falhar, o player original da Huggy fica como estava.

  const H = 32;              // altura da onda (mesma altura da linha do player)
  const BAR = 3, GAP = 2;    // barra + espaço
  const W_MIN = 64, W_MAX = 220;
  const PX_PER_SEC = 8, W_BASE = 40;
  const SILENT_RMS = 0.015;  // ~ -36 dBFS
  const CLIP_LEVEL = 0.98;   // amostra no limite = estouro
  const CLIP_MIN = 2;        // amostras estouradas no trecho para marcar a barra

  const instances = new Set();
  // src -> Promise<{dur, w, info}|null>. Guarda só o desenho da onda: o áudio decodificado ocupa
  // vários MB por minuto e é descartado logo depois da análise.
  const waves = new Map();
  const WAVES_MAX = 300;
  const GROW_MS = 260, GROW_STAGGER = 180;   // a onda cresce da esquerda para a direita ao carregar
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ctx = null;
  let lastErr = '';          // último erro de download/decodificação (vai para data-hg-wave-err, só para diagnóstico)
  let queue = Promise.resolve();

  const widthFor = (sec) => Math.max(W_MIN, Math.min(W_MAX, Math.round(sec * PX_PER_SEC + W_BASE)));

  function waveOf(src) {
    if (!waves.has(src)) {
      // um por vez, para não travar a aba quando o chat abre com vários áudios
      const p = queue.then(async () => {
        try {
          const res = await fetch(src);
          if (!res.ok) { lastErr = 'http ' + res.status; return null; }
          const data = await res.arrayBuffer();
          ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
          const buf = await ctx.decodeAudioData(data);
          const bars = Math.max(8, Math.floor((widthFor(buf.duration) + GAP) / (BAR + GAP)));
          return { dur: buf.duration, w: bars * (BAR + GAP) - GAP, info: analyze(buf, bars) };
        } catch (e) { lastErr = String((e && e.name) || e); return null; }
      });
      queue = p.catch(() => {});
      waves.set(src, p);
      if (waves.size > WAVES_MAX) waves.delete(waves.keys().next().value);
    }
    return waves.get(src);
  }

  function analyze(buf, bars) {
    const n = buf.length, ch = buf.numberOfChannels;
    const data = []; for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c));
    const out = [];
    let silent = 0, clipped = 0;
    for (let i = 0; i < bars; i++) {
      const a = Math.floor(i * n / bars), b = Math.max(a + 1, Math.floor((i + 1) * n / bars));
      let peak = 0, sum = 0, clip = 0;
      for (let c = 0; c < ch; c++) {
        const d = data[c];
        for (let j = a; j < b; j++) {
          const v = Math.abs(d[j]);
          if (v > peak) peak = v;
          if (v >= CLIP_LEVEL) clip++;
          if (c === 0) sum += v * v;
        }
      }
      const rms = Math.sqrt(sum / (b - a));
      const isSilent = rms < SILENT_RMS && peak < 0.06;
      const isClipped = clip >= CLIP_MIN;
      if (isSilent) silent++;
      if (isClipped) clipped++;
      out.push({ peak, silent: isSilent, clipped: isClipped });
    }
    return { bars: out, silentPct: Math.round(silent * 100 / bars), clippedBars: clipped };
  }

  function colors(el) {
    const cs = getComputedStyle(el);
    const g = (k, d) => cs.getPropertyValue(k).trim() || d;
    return { bar: g('--hg-wave-bar', '#c9c1f2'), on: g('--hg-wave-on', '#5b36cc'), clip: g('--hg-wave-clip', '#e5384f'), clipOn: g('--hg-wave-clip-on', '#e5384f'), silent: g('--hg-wave-silent', '#ddd8f2') };
  }

  function draw(inst) {
    const { canvas, wrap, audio, info, w } = inst;
    if (!canvas.isConnected) { teardown(inst); return false; }
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== w * dpr) { canvas.width = w * dpr; canvas.height = H * dpr; }
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, H);
    const col = inst.colors || (inst.colors = colors(wrap));
    const dur = audio.duration || inst.dur;
    const prog = dur ? Math.min(1, audio.currentTime / dur) : 0;
    const total = info.bars.length;
    const age = inst.born ? performance.now() - inst.born : Infinity;
    const growing = age < GROW_MS + GROW_STAGGER;
    if (!growing) inst.born = 0;
    info.bars.forEach((b, i) => {
      const x = i * (BAR + GAP);
      const played = (i + 0.5) / total <= prog;
      let h, c;
      if (b.silent) { h = 2; c = played ? col.on : col.silent; }
      else {
        h = Math.max(4, Math.min(H, Math.pow(b.peak, 0.7) * H));
        c = b.clipped ? (played ? col.clipOn : col.clip) : (played ? col.on : col.bar);
      }
      if (growing) {
        const t = Math.max(0, Math.min(1, (age - GROW_STAGGER * i / total) / GROW_MS));
        h = Math.max(2, h * (1 - Math.pow(1 - t, 3)));
      }
      g.fillStyle = c;
      const y = (H - h) / 2, r = Math.min(BAR / 2, h / 2);
      g.beginPath();
      g.roundRect ? g.roundRect(x, y, BAR, h, r) : g.rect(x, y, BAR, h);
      g.fill();
    });
    return growing;
  }

  function loop(inst) {
    if (inst.raf) return;
    const step = () => {
      const growing = draw(inst);
      inst.raf = instances.has(inst) && (growing || !inst.audio.paused) ? requestAnimationFrame(step) : 0;
    };
    inst.raf = requestAnimationFrame(step);
  }

  // desfaz tudo o que enhance() montou (o balão saiu da tela ou a Huggy reaproveitou o player para outro áudio)
  function teardown(inst) {
    instances.delete(inst);
    inst.off.abort();
    inst.wrap.remove();
    inst.fitted.forEach((n) => n.classList.remove('hg-wave-fit'));
    inst.range.classList.remove('hg-wave-range');
    inst.range.style.width = inst.range.style.marginLeft = '';
    delete inst.range.dataset.hgWave;
  }

  const srcOf = (audio) => (audio && (audio.src || audio.currentSrc)) || '';

  function findAudio(range) {
    let p = range.parentElement;
    for (let i = 0; i < 8 && p; i++, p = p.parentElement) {
      const list = p.querySelectorAll('audio');
      if (list.length === 1) return list[0];
      if (list.length > 1) return null;
    }
    return null;
  }

  async function enhance(range) {
    if (range.dataset.hgWave) return;
    range.dataset.hgWave = 'pending';
    const audio = findAudio(range);
    const src = srcOf(audio);
    if (!src) {
      // a Huggy monta o <audio> e define o src (blob:) depois de desenhar o player: tenta de novo quando chegar
      delete range.dataset.hgWave;
      if (audio) ['loadedmetadata', 'loadeddata', 'canplay'].forEach((e) => audio.addEventListener(e, () => schedule(), { once: true }));
      return;
    }
    const known = waves.has(src);   // já desenhada antes (ex.: voltou para a conversa): aparece pronta, sem animar
    const wave = await waveOf(src);
    if (!range.isConnected) { delete range.dataset.hgWave; return; }
    if (srcOf(audio) !== src) { delete range.dataset.hgWave; schedule(); return; }   // trocou de áudio durante o download
    if (!wave) {
      waves.delete(src);
      const tries = (range.__hgTries = (range.__hgTries || 0) + 1);
      if (tries < 3) { delete range.dataset.hgWave; setTimeout(schedule, 1500 * tries); }
      else { range.dataset.hgWave = 'skip'; range.dataset.hgWaveErr = lastErr; }
      return;
    }

    const { info, w: wBars } = wave;

    const wrap = document.createElement('div');
    wrap.className = 'hg-wave';
    wrap.style.width = wBars + 'px';
    wrap.title = 'Silêncio: ' + info.silentPct + '% do áudio · ' +
      (info.clippedBars ? 'Trechos estourados: ' + info.clippedBars + ' (em vermelho)' : 'sem trechos estourados');
    const canvas = document.createElement('canvas');
    canvas.style.width = wBars + 'px';
    canvas.style.height = H + 'px';
    wrap.appendChild(canvas);
    range.parentNode.insertBefore(wrap, range);

    // o slider original continua no lugar (arrastar/clicar para ir a um ponto), só fica invisível por cima da onda
    range.classList.add('hg-wave-range');
    range.style.width = wBars + 'px';
    range.style.marginLeft = -wBars + 'px';
    range.dataset.hgWave = 'on';

    // o balão da Huggy tem largura fixa (282px) no player; troca por "largura do conteúdo" em toda a
    // cadeia até a linha da mensagem, para o balão encolher/crescer junto com a onda
    const bubble = range.closest('[class~="Jrexs9"]');
    const fitted = [];
    let p = range.parentElement;
    for (let i = 0; i < 10 && p; i++, p = p.parentElement) {
      if (!p.classList.contains('hg-wave-fit')) { p.classList.add('hg-wave-fit'); fitted.push(p); }
      if (bubble ? p === bubble.parentElement : i >= 6) break;
    }

    const off = new AbortController(), on = { signal: off.signal };
    const inst = { canvas, wrap, audio, range, src, fitted, off, info, w: wBars, dur: wave.dur, raf: 0, colors: null, born: known || calm() ? 0 : performance.now() };
    instances.add(inst);
    const redraw = () => draw(inst);
    audio.addEventListener('play', () => loop(inst), on);
    ['pause', 'ended', 'seeked', 'timeupdate', 'loadedmetadata'].forEach((e) => audio.addEventListener(e, redraw, on));
    range.addEventListener('input', redraw, on);
    draw(inst);
    if (inst.born || !audio.paused) loop(inst);
  }

  function scan() {
    instances.forEach((i) => {
      const now = srcOf(i.audio);
      if (!i.canvas.isConnected || !i.audio.isConnected || (now && now !== i.src)) teardown(i);
    });
    document.querySelectorAll('#chatPanel input[type="range"]:not([data-hg-wave])').forEach(enhance);
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); });
  };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  schedule();

  // trocou o tema: relê as cores e redesenha
  new MutationObserver(() => instances.forEach((i) => { i.colors = null; draw(i); }))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-hg-theme'] });
})();
