(() => {
  'use strict';

  // Tema: 'light' (padrão) ou 'dark'. Aplicado como atributo no <html> o mais cedo possível
  // (run_at: document_start) para não piscar.
  //  - localStorage: leitura imediata, mas vale só para o endereço atual;
  //  - chrome.storage: leva a escolha do login (legacy.huggy.app) para o painel (www.huggy.app) e para as outras abas.
  const KEY = 'hg-theme';
  const SHARED = 'hgTheme';
  const valid = (v) => v === 'dark' || v === 'light';
  // Na tela de login (legacy.huggy.app) ainda não há preferência salva: segue o tema do sistema operacional.
  // No painel o padrão continua sendo o claro.
  const systemTheme = () => (location.hostname === 'legacy.huggy.app' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const readLocal = () => {
    try { const v = localStorage.getItem(KEY); return valid(v) ? v : null; } catch (_) { return null; }
  };
  const writeLocal = (v) => { try { localStorage.setItem(KEY, v); } catch (_) {} };
  // depois que a extensão é atualizada, as abas antigas perdem o acesso ao chrome.storage: segue só com o localStorage
  const writeShared = (v) => { try { chrome.storage.local.set({ [SHARED]: v }).catch(() => {}); } catch (_) {} };

  let theme = readLocal() || systemTheme();
  let touched = false;       // a pessoa já clicou nesta aba: a leitura inicial do chrome.storage não pode desfazer

  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function sync(btn) {
    btn.setAttribute('aria-checked', String(theme === 'dark'));
    btn.title = theme === 'dark' ? 'Modo escuro ativado (clique para o modo claro)' : 'Modo claro ativado (clique para o modo escuro)';
  }
  function apply() {
    document.documentElement.setAttribute('data-hg-theme', theme);
    document.querySelectorAll('.hg-theme-switch').forEach(sync);
  }
  apply();

  // O tema novo se abre em círculo a partir do interruptor (visual em motion.css)
  function reveal(btn) {
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || document.hidden || typeof document.startViewTransition !== 'function') { apply(); return; }
    const r = btn.getBoundingClientRect(), root = document.documentElement;
    root.style.setProperty('--hg-reveal-x', Math.round(r.left + r.width / 2) + 'px');
    root.style.setProperty('--hg-reveal-y', Math.round(r.top + r.height / 2) + 'px');
    root.classList.add('hg-theme-reveal');
    const done = () => root.classList.remove('hg-theme-reveal');
    try {
      const t = document.startViewTransition(apply);
      t.ready.catch(() => {});
      t.finished.then(done, done);
    } catch (_) { done(); apply(); }
  }

  function build() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hg-theme-switch';
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-label', 'Modo escuro');
    btn.innerHTML = `<span class="hg-ts-ico hg-ts-sun">${SUN}</span><span class="hg-ts-ico hg-ts-moon">${MOON}</span><span class="hg-ts-thumb"></span>`;
    btn.addEventListener('click', () => {
      touched = true;
      theme = theme === 'dark' ? 'light' : 'dark';
      writeLocal(theme);
      writeShared(theme);
      reveal(btn);
    });
    sync(btn);
    return btn;
  }
  // usado pelo login.js (mesmo ambiente isolado da extensão)
  window.hgThemeSwitch = build;

  // O menu lateral é re-renderizado pelo app: reinsere o switch se ele sumir
  function ensure() {
    if (document.querySelector('.hg-theme-switch')) return;
    const area = document.querySelector('aside [class*="_bot_"] [class*="_icons_area_"]');
    if (!area) return;
    const line = area.querySelector('[class*="_line_bottom_"]');
    area.insertBefore(build(), line ? line.nextSibling : area.firstChild);
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; ensure(); });
  };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  schedule();

  // mudança vinda de outra aba ou de outro endereço da Huggy
  function receive(v) {
    if (!valid(v) || v === theme) return;
    theme = v;
    writeLocal(v);
    apply();
  }
  window.addEventListener('storage', (e) => { if (e.key === KEY) receive(e.newValue); });
  try {
    chrome.storage.onChanged.addListener((c, area) => { if (area === 'local' && c[SHARED]) receive(c[SHARED].newValue); });
    chrome.storage.local.get(SHARED).then((s) => {
      if (touched) return;
      if (valid(s[SHARED])) { writeLocal(s[SHARED]); receive(s[SHARED]); }
      else if (readLocal()) writeShared(theme);   // primeira vez nesta versão: aproveita a escolha que já existia
    }, () => {});
  } catch (_) {}
})();
