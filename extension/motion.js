(() => {
  'use strict';

  // Entrada suave da mensagem NOVA no chat aberto. Abrir uma conversa ou carregar o histórico não anima nada:
  // só entra quem chegou sozinho, na ponta de baixo, com a conversa já estável.
  // Classe de build da Huggy (pode mudar num deploy deles): Jrexs9 = balão. Se mudar, só deixa de animar.
  const BUBBLE = '[class~="Jrexs9"]';
  const SETTLE_MS = 900;     // tempo até a conversa ser considerada estável depois de abrir
  const calm = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  let panel = null, path = '', readyAt = 0;
  let last = null;           // balão mais baixo na última checagem

  // a lista pode estar em ordem normal ou invertida (column-reverse): vale o que está mais embaixo na tela
  function lowest(list) {
    if (!list.length) return null;
    const a = list[0], b = list[list.length - 1];
    return a.getBoundingClientRect().top > b.getBoundingClientRect().top ? a : b;
  }

  function check(added) {
    const now = performance.now();
    const p = document.getElementById('chatPanel');
    if (!p) { panel = last = null; return; }
    const list = p.querySelectorAll(BUBBLE);
    const low = lowest(list);
    const switched = p !== panel || location.pathname !== path || (last && !last.isConnected);
    panel = p; path = location.pathname;
    if (switched || added.size > 2) { readyAt = now + SETTLE_MS; last = low; return; }
    const isNew = low && low !== last && added.has(low);
    const settled = last && now >= readyAt;
    last = low;
    if (!isNew || !settled || calm.matches || document.hidden) return;
    low.animate(
      [{ opacity: 0, transform: 'translateY(10px) scale(.98)' }, { opacity: 1, transform: 'none' }],
      { duration: 220, easing: 'cubic-bezier(.2, .8, .2, 1)' },
    );
  }

  let pending = new Set(), queued = false;
  new MutationObserver((records) => {
    let touched = false;
    for (const r of records) {
      if (!r.addedNodes.length && !r.removedNodes.length) continue;
      touched = true;
      for (const n of r.addedNodes) {
        if (n.nodeType !== 1) continue;
        if (n.matches(BUBBLE)) pending.add(n);
        else if (n.firstElementChild) n.querySelectorAll(BUBBLE).forEach((b) => pending.add(b));
      }
    }
    // sem balão novo e com a conversa igual não há o que medir
    if (!touched || queued || (!pending.size && last && last.isConnected)) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; const a = pending; pending = new Set(); check(a); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  // conversa que já estava na tela quando o script começou: sem isto, a primeira mensagem nova não animava
  check(new Set());
})();
