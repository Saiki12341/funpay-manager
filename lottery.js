// Never hide a container shared with the catalog, menu or social links.
globalThis.FPMLottery = (() => {
  'use strict';
  const target = '.promo-cd > .cd-container, .content-promo > .cd-container';
  let mode = 'original',
    observer,
    timer,
    changes = [];
  function link(node) {
    if (!node) return false;
    try {
      const u = new URL(node.href);
      return (
        u.origin === location.origin &&
        !u.username &&
        !u.password &&
        /^\/(?:[a-z]{2}\/)?promo\/(?:lootery|lottery)\/?$/i.test(u.pathname)
      );
    } catch {
      return false;
    }
  }
  function clear() {
    for (const [n, cls] of changes) cls ? n.classList.remove(cls) : n.remove();
    changes = [];
  }
  function hide(n) {
    n.classList.add('fpm-lottery-hidden');
    changes.push([n, 'fpm-lottery-hidden']);
  }
  function scan() {
    clear();
    if (mode === 'original' || !/^\/(?:[a-z]{2}\/?|)$/.test(location.pathname)) return;
    for (const box of document.querySelectorAll(target)) {
      const banner = box.querySelector(':scope > .cd');
      const primary = banner?.querySelector(':scope > a[href]');
      const satellite = box.querySelector(':scope > a.cd-satellite');
      if (
        !link(primary) ||
        banner.querySelector('.promo-game-item,form,button,nav,.social-statistic-list') ||
        banner.querySelectorAll('a').length !== 1
      )
        continue;
      hide(banner);
      if (link(satellite)) hide(satellite);
      box.classList.add('fpm-promo-side');
      changes.push([box, 'fpm-promo-side']);
      if (mode === 'compact') {
        const a = document.createElement('a');
        a.className = 'fpm-lottery-card';
        a.href = location.origin + new URL(primary.href).pathname;
        a.textContent = 'Лутерея FunPay';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        box.prepend(a);
        changes.push([a, null]);
      }
    }
  }
  function setup() {
    clearTimeout(timer);
    observer?.disconnect();
    scan();
    if (mode === 'original' || !/^\/(?:[a-z]{2}\/?|)$/.test(location.pathname)) return;
    const root = document.querySelector('.promo-cd') || document.querySelector('#content');
    if (!root) return;
    observer ??= new MutationObserver((records) => {
      if (
        !records.some((r) =>
          [...r.addedNodes, ...r.removedNodes].some(
            (n) =>
              n.nodeType === 1 &&
              (n.matches('.cd,.cd-container,.cd-satellite,.cd > a') || n.querySelector('.cd-container,.cd')),
          ),
        )
      )
        return;
      clearTimeout(timer);
      timer = setTimeout(setup, 90);
    });
    observer.observe(root, { subtree: true, childList: true });
  }
  function update(next) {
    if (next === mode) return;
    mode = next;
    if (document.readyState !== 'loading') setup();
  }
  document.addEventListener('DOMContentLoaded', setup, { once: true });
  window.addEventListener('pagehide', () => {
    observer?.disconnect();
    clearTimeout(timer);
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) setup();
  });
  return { update };
})();
