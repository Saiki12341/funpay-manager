(() => {
  'use strict';
  const themes = {
    city: {
      name: 'Ночной Токио',
      label: 'Город · неон',
      bg: '#101724',
      panel: '#1b293b',
      text: '#edf3ff',
      accent: '#9bbdff',
    },
    fantasy: {
      name: 'Лесное королевство',
      label: 'Фэнтези · пиксель',
      bg: '#10241f',
      panel: '#1c342c',
      text: '#e9f8ef',
      accent: '#9ce0b4',
    },
    winter: {
      name: 'Северное сияние',
      label: 'Зима · лес',
      bg: '#101d30',
      panel: '#1b3044',
      text: '#edf7ff',
      accent: '#8ee2e1',
    },
    space: {
      name: 'Туманность',
      label: 'Космос · индиго',
      bg: '#17152c',
      panel: '#282444',
      text: '#f4efff',
      accent: '#c3afff',
    },
    cyberpunk: {
      name: 'Неоновый мегаполис',
      label: 'Киберпанк · неон',
      bg: '#201321',
      panel: '#352339',
      text: '#fff0f8',
      accent: '#f4a3d8',
    },
    holiday: {
      name: 'Новогодняя ночь',
      label: 'Праздник · снег',
      bg: '#14232d',
      panel: '#20363d',
      text: '#fff5e8',
      accent: '#ffd18c',
    },
    amoled: {
      name: 'AMOLED',
      label: 'Минимализм',
      bg: '#08090b',
      panel: '#17191e',
      text: '#f2f4f7',
      accent: '#aebeff',
    },
  };
  const paths = {
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    user: 'M20 21v-2a7 7 0 0 0-14 0v2 M13 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10',
    image: 'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M16 9h.01',
    sliders: 'M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 4v6 M7 14v6',
    tools: 'M14 6l4-4 4 4-4 4 M15 9L5 19a2 2 0 0 1-3-3L12 6',
    note: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
    chat: 'M4 4h16v12H9l-5 4z M8 9h8 M8 12h5',
    settings:
      'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M9 3l1-1h4l1 3 3 1 3 2-1 3v3l1 3-3 2-3 1-1 2h-4l-1-3-3-1-3-2 1-3V9L3 6l3-2 3-1z',
    history: 'M3 12a9 9 0 1 0 3-7 M3 3v6h6 M12 7v5l4 3',
    search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14 M15 15l6 6',
    check: 'M4 12l5 5L20 6',
    close: 'M6 6l12 12 M18 6L6 18',
    mark: 'M3 16L9 5l4 7 3-5 5 9-5 3-4-6-4 7z',
  };

  Object.assign(paths, {
    star: 'M12 2.8l2.8 5.9 6.5.9-4.7 4.6 1.1 6.5-5.7-3-5.7 3 1.1-6.5-4.7-4.6 6.5-.9z',
    arrow: 'M5 12h14m-6-6 6 6-6 6',
    plus: 'M12 5v14M5 12h14',
    basket: 'M3 5h2l2 11h12l2-8H6 M9 20h.1 M18 20h.1',
    shield: 'M12 3l8 3v6q-1 6-8 9-7-3-8-9V6zM8 12l3 3 5-6',
    chart: 'M4 4v16h16M8 16v-4m5 4V7m5 9v-6',
    copy: 'M9 9h12v12H9z M5 16H3V3h13v2',
    edit: 'M4 20l1-5L17 3l4 4L9 19z M14 6l4 4',
    trash: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
    pin: 'M6 3h12v18l-6-4-6 4z',
    info: 'M12 11v5m0-9v.3 M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
    mark: 'M3 18 8 6l4 7 4-7 5 12 M12 5v.2',
  });
  const pages = [
    ['home', 'grid', 'Обзор', 'главная меню'],
    ['favorites', 'star', 'Избранное', 'игры каталог лоты категории закладки'],
    ['templates', 'chat', 'Быстрые ответы', 'текст шаблоны сообщения вставить переписка'],
    ['notes', 'note', 'Заметки', 'записи блокнот'],
    ['themes', 'image', 'Темы', 'кастомизация пресеты цвет фон оформление токио лес сияние amoled'],
    [
      'settings',
      'sliders',
      'Настройки',
      'горячие клавиши лотерея лутерея баланс статистика компактный режим эффекты анимация скорость экономия',
    ],
    ['data', 'shield', 'Мои данные', 'экспорт импорт копия восстановление диагностика сброс безопасность'],
    ['about', 'info', 'О проекте', 'история обновлений помощь поддержка разработчика'],
  ];
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const icon = (name, color) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.7');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    if (color) svg.style.color = color;
    const p = document.createElementNS(svg.namespaceURI, 'path');
    p.setAttribute('d', paths[name] || paths.grid);
    svg.append(p);
    return svg;
  };
  let logoClicks = 0,
    logoTimer;
  function celebrate() {
    logoClicks++;
    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => {
      logoClicks = 0;
    }, 1800);
    if (logoClicks < 5 || !shadow) return;
    logoClicks = 0;
    shadow.querySelector('.snow-burst')?.remove();
    const snow = el('div', null, 'snow-burst');
    snow.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 28; i++) {
      const flake = el('i', null, i % 3 ? '❄' : '✧');
      flake.style.setProperty('--x', Math.random() * 100 + '%');
      flake.style.setProperty('--delay', Math.random() * 0.8 + 's');
      flake.style.setProperty('--size', 11 + Math.random() * 12 + 'px');
      snow.append(flake);
    }
    shadow.append(snow);
    status('С Новым годом! Удачных продаж и добрых встреч! ❄');
    setTimeout(() => snow.remove(), 3200);
  }
  const C = FPMConfig,
    asset = (key) => chrome.runtime.getURL('assets/' + key + '.webp');
  let state = structuredClone(C.defaults),
    section = 'home',
    host,
    shadow,
    modal,
    main,
    search,
    link,
    loaded = false;
  let editor = null,
    guide = 0,
    trial = null,
    previous,
    toastTimer,
    previousFocus,
    backup = null,
    queued = false;
  let wallHost, wallLayer;
  let catalog = null,
    dirty = false,
    notesTimer,
    storageReady = false,
    writing = Promise.resolve(),
    remote = false;
  const faults = new Set();
  const onSales = /^\/(?:[a-z]{2}\/)?orders\/trade\/?$/.test(location.pathname);
  const language = location.pathname.match(/^\/[a-z]{2}(?=\/)/)?.[0] || '';
  const destinations = [
    ['chart', 'Продажи', language + '/orders/trade', 'История и статистика'],
    ['basket', 'Покупки', language + '/orders/', 'Мои заказы'],
    ['chat', 'Чаты', language + '/chat/', 'Переписка'],
    ['grid', 'Каталог', language + '/', 'Игры и услуги'],
  ];
  function issue(code) {
    faults.add(code);
  }
  function protect(code, fn) {
    try {
      return fn();
    } catch {
      issue(code);
      status('Не удалось открыть функцию. Повторите действие.');
    }
  }
  function status(message) {
    const n = shadow?.querySelector('[role=status]');
    if (!n) return;
    n.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      n.textContent = '';
    }, 3700);
  }
  function button(label, action, cls = 'secondary', ic) {
    const b = el('button', label, cls);
    b.type = 'button';
    if (ic) b.prepend(icon(ic));
    b.addEventListener('click', (e) => {
      if (!e.isTrusted) return;
      try {
        Promise.resolve(action(e)).catch(() => {
          issue('ACTION');
          status('Действие не выполнено. Проверьте настройки.');
        });
      } catch {
        issue('UI');
        status('Действие недоступно. Откройте раздел ещё раз.');
      }
    });
    return b;
  }
  function tool(label, ic, fn, active = false) {
    const b = button('', fn, 'tool' + (active ? ' selected' : ''), ic);
    b.title = label;
    b.setAttribute('aria-label', label);
    return b;
  }
  function anchor(label, path, cls = 'secondary', ic) {
    const a = el('a', label, cls);
    a.href = new URL(path, location.origin).href;
    if (ic) a.prepend(icon(ic));
    if ((onSales && path === destinations[0][2]) || (path === location.pathname && !location.search))
      a.onclick = (e) => {
        if (!(e.ctrlKey || e.metaKey || e.shiftKey)) {
          e.preventDefault();
          close();
          if (onSales) document.getElementById('fpm26-sales')?.scrollIntoView({ block: 'center' });
        }
      };
    return a;
  }
  const group = (...nodes) => {
    const n = el('div', null, 'actions');
    n.append(...nodes);
    return n;
  };
  const intro = (t) => el('p', t, 'intro');
  const block = (...nodes) => {
    const n = el('div', null, 'card');
    n.append(...nodes);
    return n;
  };
  function field(title, value = '', limit = 70, multi = false) {
    const n = el(multi ? 'textarea' : 'input');
    if (!multi) n.type = 'text';
    n.placeholder = title;
    n.setAttribute('aria-label', title);
    n.value = value;
    n.maxLength = limit;
    n.autocomplete = 'off';
    return n;
  }
  function row(panel, title, desc, control) {
    const r = el('label', null, 'setting'),
      copy = el('span');
    copy.append(el('strong', title), el('small', desc));
    r.append(copy, control);
    panel.append(r);
  }
  function empty(ic, title, desc) {
    const n = el('div', null, 'empty');
    n.append(icon(ic), el('strong', title), intro(desc));
    return n;
  }
  function toggle(key) {
    const n = el('input');
    n.type = 'checkbox';
    n.className = 'switch';
    n.checked = state[key];
    n.addEventListener('change', () => change({ [key]: n.checked }));
    return n;
  }
  function choice(key, items) {
    const n = el('select');
    for (const [value, name] of items) n.add(new Option(name, value));
    n.value = state[key];
    n.onchange = () => {
      change({ [key]: n.value });
      if (key === 'shortcut') render();
    };
    return n;
  }
  function range(key, source, fn) {
    const limits = { opacity: [65, 100], shade: [0, 85], effectSpeed: [25, 175], effectDensity: [10, 100] };
    const box = el('span', null, 'range'),
      v = el('output', source[key] + '%'),
      n = el('input');
    n.type = 'range';
    [n.min, n.max] = limits[key];
    n.value = source[key];
    n.oninput = () => {
      v.textContent = n.value + '%';
      fn(+n.value, false);
    };
    n.onchange = () => fn(+n.value, true);
    box.append(n, v);
    return box;
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      status('Скопировано в буфер обмена');
    } catch {
      status('Браузер запретил копирование. Выделите текст вручную.');
    }
  }
  function accent(s) {
    const hex = s.accent || themes[s.theme].accent,
      rgb = hex
        .slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16));
    return rgb[0] * 0.213 + rgb[1] * 0.715 + rgb[2] * 0.072 >= 155
      ? hex
      : '#' + rgb.map((v) => Math.round(155 + (v * 100) / 255).toString(16)).join('');
  }
  const wall = (s) => s.wall || (s.theme === 'amoled' ? '' : asset(s.theme));
  const picture = (src) => (src ? 'url(' + JSON.stringify(src) + ')' : 'none');
  function apply() {
    const root = document.documentElement;
    if (!root) return;
    const t = themes[state.theme],
      color = accent(state),
      bg = wall(state);
    for (const k of ['bg', 'panel', 'text', 'accent'])
      root.style.setProperty('--fm23-' + k, k === 'accent' ? color : t[k]);
    // Custom image bytes should not appear in a page-readable inline style.
    if (previous !== bg) {
      root.style.setProperty('--fm23-wall', state.wall ? 'none' : picture(bg));
      previous = bg;
    }
    if (state.enabled && state.wall) {
      if (!wallHost?.isConnected) {
        wallHost = el('div');
        wallHost.id = 'fpm-private-wall';
        wallHost.setAttribute('aria-hidden', 'true');
        wallLayer = el('div');
        wallLayer.style.cssText = 'width:100%;height:100%;background-position:center;background-size:cover';
        wallHost.attachShadow({ mode: 'closed' }).append(wallLayer);
        root.prepend(wallHost);
      }
      wallLayer.style.backgroundImage =
        'linear-gradient(rgb(4 8 18 / var(--fm23-shade)),rgb(4 8 18 / var(--fm23-shade))),' + picture(bg);
    } else if (wallHost) {
      wallHost.remove();
      wallLayer = wallHost = null;
    }
    if (modal) modal.style.setProperty('--fm23-wall', picture(bg));
    root.style.setProperty('--fm23-alpha', state.opacity / 100);
    root.style.setProperty('--fm23-shade', state.shade / 100);
    for (const [name, b] of [
      ['fm23-theme', state.enabled],
      ['fm23-compact', state.compact],
      ['fm23-hide-balance', state.hideBalance],
      ['fpm31-hide-art', state.hideGameArt],
      ['fpm31-hide-social', state.hideSocial],
    ])
      root.classList.toggle(name, b);
    if (root.classList.contains('fm25-stats-enabled') !== state.salesStats) {
      root.classList.toggle('fm25-stats-enabled', state.salesStats);
      document.dispatchEvent(new Event('fm25-settings'));
    }
    host?.classList.toggle('holiday', state.theme === 'holiday');
    protect('EFFECTS', () =>
      FPMLiveEffects.update({
        enabled: state.enabled && state.liveEffects && !host,
        theme: state.wall ? 'custom' : state.theme,
        wall: bg,
        shade: state.shade / 100,
        density: state.effectDensity,
        speed: state.effectSpeed,
        eco: state.effectEco,
        force: state.forceEffects,
        accent: color,
      }),
    );
    protect('PROMO', () => FPMLottery.update(state.lotteryMode));
  }
  const visual = new Set([
    'opacity',
    'theme',
    'shade',
    'accent',
    'wall',
    'enabled',
    'effectDensity',
    'effectSpeed',
    'forceEffects',
    'liveEffects',
    'effectEco',
    'lotteryMode',
    'hideGameArt',
    'hideSocial',
    'chatReplies',
    'hideBalance',
    'compact',
    'salesStats',
  ]);
  const pending = new Map();
  function write(patch) {
    if (!storageReady) {
      status('Хранилище недоступно. Изменения действуют до перезагрузки.');
      return Promise.resolve(false);
    }
    const payload = {};
    for (const [key, value] of Object.entries(patch)) {
      if (!C.valid(key, value)) {
        status('Недопустимое значение. Проверьте данные.');
        return Promise.resolve(false);
      }
      payload[C.prefix + key] = value;
    }
    for (const k in patch) pending.set(k, (pending.get(k) || 0) + 1);
    const commit = async () => {
      try {
        await chrome.storage.local.set(payload);
        return true;
      } catch {
        issue('WRITE');
        status('Не удалось сохранить. Экспортируйте копию и проверьте место в браузере.');
        return false;
      } finally {
        for (const k in patch) pending.set(k, pending.get(k) - 1);
      }
    };
    writing = writing.then(commit, commit);
    return writing;
  }
  function change(patch) {
    if (!Object.entries(patch).every(([k, v]) => C.valid(k, v))) {
      status('Превышен лимит или ошибка в данных');
      return Promise.resolve(false);
    }
    Object.assign(state, patch);
    if (Object.keys(patch).some((k) => visual.has(k))) apply();
    return write(patch);
  }
  function flush() {
    clearTimeout(notesTimer);
    if (!dirty) return writing;
    dirty = false;
    const value = state.notes;
    return write({ notes: value }).then((ok) => {
      const label = shadow?.querySelector('.saved');
      if (label && state.notes === value)
        label.textContent = ok ? 'Сохранено в браузере' : 'Не сохранено. Сделайте копию.';
      if (!ok && state.notes === value) dirty = true;
      return ok;
    });
  }
  function sync(changes, area) {
    if (area !== 'local') return;
    let refresh = false,
      modified = false;
    for (const [id, record] of Object.entries(changes)) {
      if (!id.startsWith(C.prefix)) continue;
      const k = id.slice(C.prefix.length),
        v = record.newValue;
      if (pending.get(k) || !C.valid(k, v) || (k === 'notes' && dirty)) continue;
      if (v === state[k] || (typeof v === 'object' && JSON.stringify(v) === JSON.stringify(state[k])))
        continue;
      state[k] = v;
      modified = true;
      refresh ||= visual.has(k);
    }
    if (refresh) apply();
    if (modified && host) {
      if (editor || trial || section === 'notes' || guide || search?.value) {
        remote ||= !!(
          (editor && changes[C.prefix + 'replies']) ||
          (section === 'notes' && changes[C.prefix + 'notes'])
        );
        status('Есть изменения из другой вкладки. Откройте раздел заново.');
      } else render();
    }
  }
  function mountLink() {
    if (link?.isConnected) return;
    const nav = document.querySelector('#navbar .navbar-right,.navbar .navbar-right,.navbar-right');
    if (!nav) return;
    link = el('a');
    link.id = 'fm23-link';
    link.href = '#fpm-manager';
    link.title = 'FunPay Manager';
    link.setAttribute('aria-label', link.title);
    link.append(icon('mark'), el('span', 'Manager'));
    link.onclick = (e) => {
      if (!e.isTrusted || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open();
    };
    const item = el('li');
    item.append(link);
    nav.insertBefore(item, nav.firstChild);
  }
  function close() {
    flush();
    clearTimeout(toastTimer);
    modal?.close();
    host?.remove();
    host = shadow = modal = main = search = null;
    editor = trial = catalog = null;
    guide = 0;
    remote = false;
    document.documentElement.classList.remove('fm23-open');
    link?.removeAttribute('aria-current');
    if (location.hash === '#fpm-manager')
      history.replaceState(history.state, '', location.pathname + location.search);
    apply();
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  }
  function open(target = 'home') {
    if (!loaded || !document.body) {
      queued = true;
      return;
    }
    if (host?.isConnected) {
      if (!guide && !editor && modal.open) go(target);
      return;
    }
    previousFocus = document.activeElement;
    host = el('section');
    host.id = 'fm23-workspace';
    host.hidden = true;
    shadow = host.attachShadow({ mode: 'closed' });
    const local = host,
      css = el('link');
    css.rel = 'stylesheet';
    css.href = chrome.runtime.getURL('workspace.css');
    modal = el('dialog');
    modal.setAttribute('aria-label', 'FunPay Manager');
    modal.oncancel = (e) => {
      e.preventDefault();
      if (search?.value) {
        search.value = '';
        render();
      } else close();
    };
    const wrap = el('div', null, 'window'),
      header = el('header'),
      brand = el('div', null, 'brand');
    brand.append(
      tool('Логотип Manager', 'mark', celebrate),
      el('strong', 'FunPay Manager'),
      el('small', '3.2.1', 'badge'),
    );
    search = field('Поиск функций, игр и ответов', '', 100);
    search.type = 'search';
    const finder = el('label', null, 'finder');
    finder.append(icon('search'), search, el('kbd', '/'));
    search.addEventListener('input', () => {
      if (search.value.trim()) results();
      else render();
    });
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault();
        main.querySelector('a,button')?.focus();
      }
    });
    const exit = tool('Вернуться на FunPay', 'close', close);
    header.append(brand, finder, exit);
    const layout = el('div', null, 'layout'),
      side = el('aside'),
      nav = el('nav');
    for (const [key, ic, title] of pages) {
      const b = button(title, () => go(key), 'nav', ic);
      b.dataset.page = key;
      nav.append(b);
    }
    side.append(nav, el('div', 'Независимое расширение', 'foot'));
    main = el('main');
    main.tabIndex = -1;
    layout.append(side, main);
    wrap.append(header, layout);
    const msg = el('div', null, 'status');
    msg.setAttribute('role', 'status');
    modal.append(wrap, msg);
    function fail() {
      if (host !== local) return;
      issue('STYLE');
      close();
      const warn = el('button', 'Manager не загрузился. Обновите вкладку ×');
      warn.type = 'button';
      warn.style.cssText =
        'position:fixed;top:15px;right:15px;z-index:2147483647;color:white;background:#192b42;border:0;padding:16px;border-radius:10px';
      warn.onclick = () => warn.remove();
      document.body.append(warn);
      setTimeout(() => warn.remove(), 7000);
    }
    css.onerror = fail;
    css.onload = () => {
      if (host !== local) return;
      try {
        local.hidden = false;
        modal.showModal();
        document.documentElement.classList.add('fm23-open');
        link?.setAttribute('aria-current', 'page');
        apply();
        render();
        main.focus();
        if (!storageReady) status('Доступ к настройкам закрыт. Изменения не сохранятся.');
      } catch {
        fail();
      }
    };
    guide = state.intro ? 0 : 1;
    section = target;
    shadow.append(css, modal);
    document.body.append(local);
  }
  function go(key) {
    flush();
    editor = trial = null;
    remote = false;
    section = key;
    search.value = '';
    render();
    main.focus({ preventScroll: true });
    const b = shadow.querySelector('[aria-current=page]');
    if (b && innerWidth <= 740) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function render() {
    if (!main) return;
    try {
      modal.classList.toggle('welcome', !!guide);
      main.replaceChildren();
      main.scrollTop = 0;
      if (guide) {
        welcome();
        return;
      }
      for (const n of shadow.querySelectorAll('[data-page]')) {
        if (n.dataset.page === section) n.setAttribute('aria-current', 'page');
        else n.removeAttribute('aria-current');
      }
      if (search.value.trim()) {
        results();
        return;
      }
      const title = el('div', null, 'title');
      title.append(el('h1', pages.find((p) => p[0] === section)[2]));
      const shortcut = state.shortcut ? 'Alt + ' + state.shortcut.at(-1) : '';
      if (section === 'home' && shortcut) title.append(el('kbd', shortcut));
      main.append(title);
      ({ home, favorites, templates, notes, themes: appearance, settings, data, about })[section]();
    } catch {
      issue('RENDER');
      main.replaceChildren(
        empty('info', 'Раздел временно недоступен', 'Попробуйте открыть его ещё раз.'),
        button('Повторить', () => go(section)),
        button('На главную', () => go('home')),
      );
    }
  }
  function profile() {
    const a = document.querySelector('.navbar a[href*="/users/"],#navbar a[href*="/users/"]');
    if (!a) return '';
    try {
      const u = new URL(a.href);
      if (u.origin === location.origin && /^\/(?:[a-z]{2}\/)?users\/\d+\/?$/.test(u.pathname))
        return u.pathname;
    } catch {}
    return '';
  }
  function home() {
    const grid = el('div', null, 'quick');
    for (const [ic, name, path, tip] of destinations) {
      const a = anchor('', path, 'tile');
      a.append(icon(ic), el('strong', name), el('small', tip), icon('arrow'));
      grid.append(a);
    }
    main.append(grid);
    const order = location.pathname.match(/^\/(?:[a-z]{2}\/)?orders\/([A-Z0-9]{5,20})\/?$/i)?.[1];
    if (order && !onSales)
      main.append(
        block(
          el('h2', 'Заказ #' + order),
          group(
            button('Копировать номер', () => copy('#' + order), 'secondary', 'copy'),
            button('Копировать ссылку', () => copy(location.origin + location.pathname), 'secondary', 'copy'),
          ),
        ),
      );
    const cols = el('div', null, 'cols');
    const pinned = block(button('Избранное', () => go('favorites'), 'heading', 'star'));
    const replies = block(button('Быстрые ответы', () => go('templates'), 'heading', 'chat'));
    if (state.favorites.length)
      for (const f of state.favorites.slice(0, 4)) pinned.append(favoriteRow(f, false));
    else
      pinned.append(
        intro('Закрепите категории, к которым часто возвращаетесь.'),
        button('Выбрать категории', () => go('favorites'), 'text', 'plus'),
      );
    if (state.replies.length) for (const r of state.replies.slice(0, 4)) replies.append(replyRow(r, false));
    else
      replies.append(
        intro('Сохраните свой первый ответ для чата. Отправка всегда вручную.'),
        button('Создать ответ', () => editReply(), 'text', 'plus'),
      );
    cols.append(pinned, replies);
    main.append(cols);
    const info = block(el('h2', 'Быстрые настройки'));
    row(info, 'Скрыть баланс', 'Спрятать сумму в верхнем меню FunPay', toggle('hideBalance'));
    row(info, 'Компактные списки', 'Сократить отступы в заказах и чатах', toggle('compact'));
    main.append(info);
    if (profile()) main.append(anchor('Мой профиль FunPay', profile(), 'text', 'user'));
  }
  function index() {
    if (catalog) return catalog;
    const found = new Map();
    for (const game of document.querySelectorAll('.promo-game-list .promo-game-item')) {
      const title = game.querySelector('.game-title')?.textContent.trim();
      if (!title) continue;
      const alias = C.initials(title);
      for (const a of game.querySelectorAll('.list-inline a[href],.game-title a[href]')) {
        const path = C.catalogPath(a.href);
        if (!path) continue;
        const category = a.textContent.trim();
        const name = (title + (category && category !== title ? ' · ' + category : ''))
          .replace(/\s+/g, ' ')
          .slice(0, 130);
        found.set(path, { name, path, text: C.searchText(name + ' ' + alias) });
      }
    }
    catalog = Array.from(found.values());
    return catalog;
  }
  function favoriteRow({ name, path }, editable = true) {
    const n = el('div', null, 'item'),
      a = anchor(name, path, 'item-name', 'pin');
    a.title = name;
    n.append(a);
    const existing = state.favorites.some((f) => f.path === path);
    if (editable)
      n.append(
        tool(
          existing ? 'Убрать из избранного' : 'В избранное',
          'star',
          () => {
            if (!existing && state.favorites.length >= 80) {
              status('Можно закрепить до 80 категорий');
              return;
            }
            const favorites = existing
              ? state.favorites.filter((i) => i.path !== path)
              : [{ name, path }, ...state.favorites];
            change({ favorites });
            render();
            status(existing ? 'Категория удалена' : 'Добавлено в избранное');
          },
          existing,
        ),
      );
    return n;
  }
  function favorites() {
    const path = C.catalogPath(location.href);
    if (path) {
      const name = field(
        'Название категории',
        (document.querySelector('#content h1,.page-header h1')?.textContent || document.title)
          .trim()
          .slice(0, 130),
        130,
      );
      const saved = state.favorites.find((f) => f.path === path);
      if (saved) name.value = saved.name;
      main.append(
        block(
          el('h2', 'Текущая категория'),
          group(
            name,
            button(
              saved ? 'Переименовать' : 'Закрепить',
              () => {
                if (!name.value.trim()) {
                  status('Укажите название');
                  return;
                }
                if (!saved && state.favorites.length >= 80) {
                  status('Можно закрепить до 80 категорий');
                  return;
                }
                change({
                  favorites: [
                    { path, name: name.value.trim() },
                    ...state.favorites.filter((i) => i.path !== path),
                  ],
                });
                render();
              },
              'primary',
              'pin',
            ),
          ),
        ),
      );
    }
    const onCatalog = !!document.querySelector('.promo-game-list .promo-game-item');
    main.append(
      intro(
        onCatalog
          ? 'Начните вводить игру или её сокращение в поиске сверху. Нажмите звезду рядом с категорией.'
          : 'Откройте нужную категорию и закрепите её здесь. На главной FunPay доступен поиск по каталогу.',
      ),
    );
    if (!onCatalog) main.append(anchor('Открыть каталог', language + '/', 'secondary', 'grid'));
    const list = block(el('h2', 'Сохранённые категории · ' + state.favorites.length));
    if (!state.favorites.length)
      list.append(empty('star', 'Пока нет избранного', 'Сохранённые категории появятся и в обзоре.'));
    for (const f of state.favorites) list.append(favoriteRow(f));
    main.append(list);
    if (onCatalog) {
      main.append(button('Найти игру на странице', () => search.focus(), 'secondary', 'search'));
    }
  }
  function results() {
    const q = C.searchText(search.value);
    if (!q) {
      render();
      return;
    }
    const tokens = q.split(/\s+/);
    const match = (text) => tokens.every((w) => text.includes(w));
    main.replaceChildren(el('h1', 'Поиск'));
    main.scrollTop = 0;
    let count = 0;
    function append(title, nodes) {
      if (!nodes.length) return;
      count += nodes.length;
      main.append(block(el('h2', title), ...nodes));
    }
    append('Разделы', [
      ...pages
        .filter((p) => match(C.searchText(p.slice(2).join(' '))))
        .map(([key, ic, name]) => button(name, () => go(key), 'result', ic)),
      ...destinations
        .filter((p) => match(C.searchText(p[1] + ' ' + p[3])))
        .map(([ic, name, url]) => anchor(name, url, 'result', ic)),
    ]);
    const pinned = state.favorites.filter((f) =>
      match(C.searchText(f.name + ' ' + C.initials(f.name.split(' · ')[0]))),
    );
    append(
      'Избранное',
      pinned.map((f) => favoriteRow(f)),
    );
    append(
      'Быстрые ответы',
      state.replies
        .filter((r) => match(C.searchText(r.title + ' ' + r.body)))
        .slice(0, 8)
        .map((r) => replyRow(r, false)),
    );
    const seen = new Set(pinned.map((f) => f.path));
    const hits = index().filter((f) => !seen.has(f.path) && match(f.text));
    append(
      hits.length > 30 ? 'Категории · первые 30 из ' + hits.length : 'Категории',
      hits.slice(0, 30).map((f) => favoriteRow(f)),
    );
    if (!count)
      main.append(
        empty(
          'search',
          'Совпадений нет',
          catalog.length
            ? 'Попробуйте одно слово или сокращение игры.'
            : 'Поиск по играм работает на главной FunPay.',
        ),
      );
    if (!catalog.length) main.append(anchor('Открыть каталог FunPay', language + '/', 'secondary', 'grid'));
  }
  function currentChat() {
    const areas = [
      ...document.querySelectorAll('.chat-form-input textarea,.chat-form textarea[name="content"]'),
    ].filter((a) => a.getClientRects().length && !a.disabled && !a.readOnly);
    return areas.length === 1 ? areas[0] : null;
  }
  function insert(r) {
    const area = currentChat();
    if (!area) {
      status('Откройте один чат или скопируйте ответ');
      return;
    }
    if (area.maxLength >= 0 && area.value.length + r.body.length > area.maxLength) {
      status('Текст длиннее лимита чата');
      return;
    }
    area.setRangeText(r.body, area.selectionEnd, area.selectionEnd, 'end');
    area.dispatchEvent(new Event('input', { bubbles: true }));
    close();
    area.focus();
  }
  function replyRow(r, editable) {
    const n = el('div', null, 'item'),
      body = el('div', null, 'item-name');
    body.append(el('strong', r.title), el('small', r.body));
    body.title = r.body;
    n.append(
      body,
      tool('Копировать ответ', 'copy', () => copy(r.body)),
    );
    if (currentChat()) n.append(button('Вставить', () => insert(r), 'text'));
    if (editable) n.append(tool('Изменить ответ', 'edit', () => editReply(r)));
    return n;
  }
  function editReply(reply = null) {
    const idx = state.replies.indexOf(reply);
    go('templates');
    editor = { idx };
    render();
    main.querySelector('input')?.focus();
  }
  function templates() {
    if (editor) {
      const { idx } = editor,
        old = state.replies[idx],
        title = field('Название', old?.title),
        body = field('Текст ответа', old?.body, 100000, true);
      const save = button(
        'Сохранить',
        async () => {
          if (remote) {
            status('Ответы могли измениться. Скопируйте текст и откройте раздел заново.');
            return;
          }
          if (!title.value.trim() || !body.value.trim()) {
            status('Заполните название и текст');
            return;
          }
          const next = state.replies.slice(),
            entry = { title: title.value.trim(), body: body.value };
          if (old) next[idx] = entry;
          else next.unshift(entry);
          if (!C.valid('replies', next)) {
            status('Лимит — 80 ответов и 300 000 знаков суммарно');
            return;
          }
          save.disabled = true;
          if (await write({ replies: next })) {
            state.replies = next;
            if (main && section === 'templates') {
              go('templates');
              status('Ответ сохранён');
            }
          }
          save.disabled = false;
        },
        'primary',
        'check',
      );
      const actions = group(
        save,
        button('Отмена', () => go('templates')),
        button('Копировать', () => copy(body.value), 'text', 'copy'),
      );
      if (old)
        actions.append(
          button(
            'Удалить',
            () => {
              if (!remote && confirm('Удалить этот ответ?')) {
                change({ replies: state.replies.filter((_, i) => i !== idx) });
                go('templates');
              }
            },
            'danger',
            'trash',
          ),
        );
      const card = block(el('h2', old ? 'Редактирование' : 'Новый ответ'), title, body, actions);
      card.classList.add('editor');
      main.append(card, intro('Не добавляйте пароли и контакты. Проверяйте сообщение перед отправкой.'));
      return;
    }
    main.append(
      intro(
        'Скопируйте ответ или откройте Manager в чате, чтобы вставить текст в черновик. Отправка остаётся за вами.',
      ),
      button('Новый ответ', () => editReply(), 'primary', 'plus'),
    );
    const list = block();
    for (const r of state.replies) list.append(replyRow(r, true));
    if (!state.replies.length)
      list.append(
        empty(
          'chat',
          'С чего начать',
          'Сохраните инструкции по получению товара или ответы на частые вопросы.',
        ),
      );
    main.append(list);
  }
  function notes() {
    const n = field('Ваши заметки…', state.notes, 200000, true);
    n.className = 'notes';
    const label = el('span', 'Локальная запись', 'saved');
    n.oninput = () => {
      if (remote) {
        label.textContent = 'Проверьте изменения в другой вкладке. Скопируйте текст перед выходом.';
        return;
      }
      state.notes = n.value;
      dirty = true;
      label.textContent = 'Сохраняем…';
      clearTimeout(notesTimer);
      notesTimer = setTimeout(flush, 250);
    };
    main.append(
      intro('Общий блокнот для этого профиля браузера. Не храните здесь ключи и пароли.'),
      block(
        n,
        group(
          label,
          button('Копировать', () => copy(n.value), 'text', 'copy'),
        ),
      ),
    );
  }
  function gallery(selection, pick) {
    const grid = el('div', null, 'themes');
    for (const [key, t] of Object.entries(themes)) {
      const b = button('', () => pick(key), 'theme');
      const preview = el('span', null, 'sample');
      preview.style.backgroundColor = t.bg;
      if (key !== 'amoled') preview.style.backgroundImage = picture(asset(key));
      b.title = t.label;
      const active = selection === key;
      b.setAttribute('aria-pressed', String(active));
      if (active) preview.append(icon('check'));
      b.append(preview, el('strong', t.name));
      grid.append(b);
    }
    return grid;
  }
  async function inspectImage(src) {
    if (!src) return;
    if (!C.valid('wall', src)) throw Error();
    const img = new Image();
    img.src = src;
    await img.decode();
    if (!img.naturalWidth || img.naturalWidth * img.naturalHeight > 24000000) throw Error();
  }
  function appearance() {
    const fields = ['theme', 'wall', 'shade', 'opacity', 'accent'];
    trial ??= Object.fromEntries(fields.map((k) => [k, state[k]]));
    const s = trial;
    const preview = el('div', null, 'preview'),
      demo = el('div');
    demo.append(el('strong', 'Пример оформления'), el('span', 'Карточка товара'), el('b', 'Подробнее'));
    preview.append(demo);
    function paint() {
      const t = themes[s.theme];
      preview.style.backgroundColor = t.bg;
      preview.style.backgroundImage =
        'linear-gradient(rgb(4 8 18 / ' +
        s.shade / 100 +
        '),rgb(4 8 18 / ' +
        s.shade / 100 +
        ')),' +
        picture(wall(s));
      demo.style.backgroundColor = 'color-mix(in srgb,' + t.panel + ' ' + s.opacity + '%, transparent)';
      demo.style.color = t.text;
      demo.lastChild.style.color = accent(s);
    }
    paint();
    const save = button(
      'Применить к сайту',
      async () => {
        if (await write({ ...s, enabled: true })) {
          Object.assign(state, s, { enabled: true });
          apply();
          if (section === 'themes' && main) {
            trial = null;
            render();
            status('Оформление применено');
          }
        }
      },
      'primary',
      'check',
    );
    const grid = gallery(s.wall ? '' : s.theme, (key) => {
      Object.assign(s, { theme: key, wall: '', accent: '' });
      render();
    });
    const file = el('input');
    file.type = 'file';
    file.accept = 'image/png,image/jpeg,image/webp';
    file.hidden = true;
    file.onchange = async () => {
      const f = file.files[0];
      if (!f) return;
      if (f.size > 3145728 || !['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
        status('Нужен PNG, JPG или WebP до 3 МБ');
        return;
      }
      try {
        const src = await new Promise((ok, fail) => {
          const r = new FileReader();
          r.onload = () => ok(r.result);
          r.onerror = fail;
          r.readAsDataURL(f);
        });
        await inspectImage(src);
        if (trial === s) {
          s.wall = src;
          render();
        }
      } catch {
        status('Файл повреждён или больше 24 мегапикселей');
      }
    };
    const custom = button('', () => file.click(), 'theme custom'),
      pic = el('span', null, 'sample');
    if (s.wall) pic.style.backgroundImage = picture(s.wall);
    pic.append(icon(s.wall ? 'check' : 'plus'));
    custom.setAttribute('aria-pressed', String(!!s.wall));
    custom.append(pic, el('strong', 'Свой фон'));
    grid.append(custom);
    const controls = block(el('h2', 'Изображение и цвет'));
    const color = el('input');
    color.type = 'color';
    color.value = s.accent || themes[s.theme].accent;
    color.oninput = () => {
      s.accent = color.value;
      paint();
    };
    for (const [key, title, desc] of [
      ['shade', 'Затемнение', 'Приглушить яркий фон'],
      ['opacity', 'Плотность панелей', 'Чем выше, тем меньше просвечивает фон'],
    ])
      row(
        controls,
        title,
        desc,
        range(key, s, (v) => {
          s[key] = v;
          paint();
        }),
      );
    row(controls, 'Акцент', 'Слишком тёмный цвет автоматически осветляется', color);
    controls.append(
      button(
        'Вернуть фон и цвет темы',
        () => {
          s.wall = s.accent = '';
          render();
        },
        'text',
      ),
    );
    const name = field('Название пресета', '', 50);
    const presets = block(
      el('h2', 'Мои пресеты'),
      intro('Сохраняются базовая тема, акцент, затемнение и плотность без загруженной картинки.'),
      group(
        name,
        button('Сохранить пресет', () => {
          if (!name.value.trim() || state.presets.length >= 20) {
            status('Нужно название. Максимум 20 пресетов.');
            return;
          }
          const { theme, accent, opacity, shade } = s;
          change({ presets: [{ name: name.value.trim(), theme, accent, opacity, shade }, ...state.presets] });
          render();
        }),
      ),
    );
    for (const p of state.presets) {
      const r = el('div', null, 'item');
      r.append(
        el('span', p.name, 'item-name'),
        button(
          'Посмотреть',
          () => {
            const { name, ...config } = p;
            Object.assign(s, config, { wall: '' });
            render();
          },
          'text',
        ),
        tool('Удалить пресет', 'trash', () => {
          change({ presets: state.presets.filter((i) => i !== p) });
          render();
        }),
      );
      presets.append(r);
    }
    main.append(
      intro('Выберите вариант для предпросмотра. Свой фон — PNG, JPG или WebP до 3 МБ.'),
      grid,
      file,
      preview,
      group(
        save,
        button('Отменить изменения', () => go('themes')),
      ),
      controls,
      presets,
    );
  }
  function welcome() {
    const wrap = el('div', null, 'guide');
    wrap.append(el('small', 'ЗНАКОМСТВО  /  ' + guide + ' ИЗ 3', 'kicker'));
    if (guide === 1) {
      wrap.append(
        el('h1', 'Ваши инструменты для FunPay'),
        intro(
          'Manager работает в браузере без отдельной регистрации. Открывайте его из меню FunPay или с панели расширений.',
        ),
      );
      for (const [ic, title, desc] of [
        ['star', 'Находите нужную игру', 'Закрепите категории, чтобы вернуться к ним в пару кликов.'],
        ['chat', 'Отвечайте быстрее', 'Вставляйте свои шаблоны в чат и проверяйте текст перед отправкой.'],
        [
          'chart',
          'Следите за продажами',
          'Manager читает таблицу заказов на странице продаж. Историю с FunPay загружаете вы.',
        ],
      ]) {
        const row = el('div', null, 'feature'),
          txt = el('div');
        txt.append(el('strong', title), el('small', desc));
        row.append(icon(ic), txt);
        wrap.append(row);
      }
    } else if (guide === 2) {
      wrap.append(
        el('h1', 'Выберите оформление'),
        intro('Выбор сохраняется сразу. Свой фон и предпросмотр доступны в разделе «Темы».'),
        gallery(state.enabled && !state.wall ? state.theme : '', (key) => {
          change({ theme: key, wall: '', accent: '', enabled: true });
          render();
        }),
      );
      row(wrap, 'Оформление Manager', 'Отключите, чтобы оставить стандартные цвета сайта', toggle('enabled'));
    } else {
      wrap.append(
        el('h1', 'Настройте под себя'),
        intro('Настройки хранятся локально. В дальнейшем их можно изменить или перенести через JSON.'),
      );
      row(wrap, 'Статистика продаж', 'Суммы, статусы и экспорт из таблицы FunPay', toggle('salesStats'));
      row(wrap, 'Скрыть баланс', 'Полезно при записи экрана', toggle('hideBalance'));
      row(wrap, 'Экономный режим', 'Меньше частиц и до 20 кадров в секунду', toggle('effectEco'));
      row(wrap, 'Лутерея на главной', 'Как показывать баннер', lottery());
    }
    const finish = () => {
      change({ intro: true });
      guide = 0;
      go(section);
    };
    const controls = group(
      button(
        guide === 3 ? 'Начать работу' : 'Далее',
        () => {
          if (guide === 3) finish();
          else {
            guide++;
            render();
          }
        },
        'primary',
        'arrow',
      ),
    );
    if (guide > 1)
      controls.append(
        button('Назад', () => {
          guide--;
          render();
        }),
      );
    if (guide !== 3) controls.append(button('Пропустить', finish, 'text'));
    wrap.append(controls);
    main.append(wrap);
  }
  function lottery() {
    return choice('lotteryMode', [
      ['hidden', 'Скрыть'],
      ['compact', 'Компактно'],
      ['original', 'Как на сайте'],
    ]);
  }
  function settings() {
    const site = block(el('h2', 'FunPay'));
    row(site, 'Оформление сайта', 'Цвета и фон выбранной темы', toggle('enabled'));
    row(site, 'Лутерея на главной', 'Баннер и ссылка на розыгрыш', lottery());
    row(site, 'Скрывать персонажей игр', 'Убирает декоративные баннеры справа на страницах категорий', toggle('hideGameArt'));
    row(site, 'Скрывать Telegram и VK', 'Убирает круглые ссылки FunPay на главной', toggle('hideSocial'));
    row(site, 'Быстрые ответы в чате', 'Кнопка выбора шаблона рядом с полем сообщения', toggle('chatReplies'));
    row(site, 'Компактные списки', 'Меняет отступы в заказах и чатах', toggle('compact'));
    row(site, 'Скрывать баланс', 'Только сумма в верхнем меню', toggle('hideBalance'));
    row(
      site,
      'Статистика продаж',
      'Анализ открытой таблицы. Полная история загружается по кнопке.',
      toggle('salesStats'),
    );
    row(
      site,
      'Открыть Manager',
      'В полях ввода сочетание не перехватывается',
      choice('shortcut', [
        ['KeyM', 'Alt + M'],
        ['KeyJ', 'Alt + J'],
        ['KeyK', 'Alt + K'],
        ['', 'Отключить'],
      ]),
    );
    const fx = block(el('h2', 'Живой фон'));
    row(fx, 'Анимация', 'Эффекты приостанавливаются, пока эта панель открыта', toggle('liveEffects'));
    row(
      fx,
      'Принудительно включить',
      'Разрешить эффекты при уменьшенном движении в системе',
      toggle('forceEffects'),
    );
    row(fx, 'Экономный режим', 'До 20 кадров/с и меньше частиц', toggle('effectEco'));
    for (const [key, title, tip] of [
      ['effectDensity', 'Интенсивность', 'Число частиц на экране'],
      ['effectSpeed', 'Скорость', '100% — обычная скорость'],
    ])
      row(
        fx,
        title,
        tip,
        range(key, state, (v, done) => {
          if (done) change({ [key]: v });
        }),
      );
    main.append(
      site,
      fx,
      group(
        button(
          'Пройти знакомство',
          () => {
            guide = 1;
            render();
          },
          'secondary',
          'history',
        ),
        button(
          'Сбросить оформление',
          () => {
            if (confirm('Восстановить исходное оформление и параметры отображения?')) {
              change(
                Object.fromEntries(
                  [...visual].filter((k) => k !== 'salesStats').map((k) => [k, C.defaults[k]]),
                ),
              );
              render();
            }
          },
          'text',
        ),
      ),
    );
  }
  function download() {
    const blob = new Blob([C.encode(state)], { type: 'application/json' });
    const a = el('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'FunPay_Manager_3_' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  async function replace(next, message) {
    if (!confirm(message)) return;
    await flush();
    const before = structuredClone(state);
    next.intro = true;
    if (await write(next)) {
      state = next;
      backup = before;
      dirty = false;
      apply();
      if (host) {
        go('data');
        status('Настройки сохранены. Отмена доступна в этой вкладке.');
      }
    }
  }
  function data() {
    const file = el('input');
    file.type = 'file';
    file.accept = '.json,application/json';
    file.hidden = true;
    file.onchange = async () => {
      const f = file.files[0];
      if (!f) return;
      file.value = '';
      if (f.size > 8 * 1024 * 1024) {
        status('Копия больше 8 МБ');
        return;
      }
      try {
        const value = C.decode(await f.text());
        await inspectImage(value.wall);
        if (main && section === 'data')
          await replace(
            value,
            'Заменить настройки, избранное, ответы и заметки данными из файла? Ответов в копии — ' +
              value.replies.length +
              '.',
          );
      } catch {
        status('Копия повреждена или имеет другой формат. Ничего не изменено.');
      }
    };
    const buttons = group(
      button('Скачать копию', download, 'primary'),
      button('Импорт JSON', () => file.click()),
      file,
    );
    if (backup)
      buttons.append(
        button(
          'Вернуть предыдущие данные',
          () => replace(backup, 'Вернуть данные до последней замены?'),
          'text',
          'history',
        ),
      );
    const diagnostics = el(
      'p',
      faults.size
        ? 'Коды в этой вкладке — ' + [...faults].join(', ')
        : 'В этой вкладке ошибок Manager не зафиксировано.',
      'intro',
    );
    main.append(
      block(
        el('h2', 'Резервная копия'),
        intro(
          'JSON содержит заметки, ответы, избранное, настройки и ваш фон. Файл не зашифрован. Храните его у себя.',
        ),
        buttons,
        intro('После импорта и полного сброса предыдущий набор можно вернуть до перезагрузки страницы.'),
      ),
      block(
        el('h2', 'Конфиденциальность'),
        intro(
          'Данные остаются в профиле браузера и общие для всех аккаунтов FunPay в нём. Заказы анализируются в памяти вкладки. Запросы истории идут только на FunPay после нажатия кнопки. Аналитики использования и фоновых отправок нет.',
        ),
        intro(
          'Сброс очищает активные настройки 3.0. Старые записи 2.x сохраняются для отката. Удаление расширения очищает его локальное хранилище.',
        ),
      ),
      block(
        el('h2', 'Локальная диагностика'),
        diagnostics,
        intro('В журнале только коды ошибок. Он очищается при перезагрузке и никуда не отправляется.'),
        group(
          button('Повторить проверку', async () => {
            const r = await chrome.storage.local.get(C.prefix + 'intro');
            status(r ? 'Хранилище доступно' : 'Нет доступа');
          }),
          button(
            'Сбросить всё',
            () =>
              replace(
                structuredClone(C.defaults),
                'Очистить ваши ответы, заметки, избранное и настройки 3.0? Сначала скачайте резервную копию.',
              ),
            'danger',
          ),
        ),
      ),
    );
  }
  function about() {
    const help = block(
      el('h2', 'Поддержать разработчика'),
      intro(
        'Расскажите, на какой странице возникла проблема и какие шаги её вызывают. Не включайте личные данные в описание или скриншоты.',
      ),
      button(
        'Копировать форму отзыва',
        () =>
          copy(
            'FunPay Manager 3.2.1\nРаздел сайта — \nЧто я сделал — \nОжидал — \nПолучил — \nКод ошибки (если есть) — ',
          ),
        'secondary',
        'copy',
      ),
    );
    for (const [label, url] of [
      ['Сайт проекта', FPMProject.home],
      ['Поддержка', FPMProject.support],
    ]) {
      if (!url) continue;
      const u = new URL(url);
      if (u.protocol !== 'https:' || u.username || u.password) continue;
      const link = anchor(label, u.href);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      help.append(link);
    }
    const log = block(el('h2', 'История обновлений'));
    for (const line of [
      '3.2.1 · Исправлено обозначение версии.','3.2 · Полупрозрачные карточки каталога.','3.1 · Чат с быстрыми ответами, оформление и скрытие игровых баннеров.','3.0 RC · Новый поиск, избранное, ответы для чата, фильтры продаж, предпросмотр и копии настроек.',
      '2.14 · Настройки каталога и баннера.',
      '2.13 · Режимы лутереи и принудительное движение.',
      '2.12 · Живой фон и экономия ресурсов.',
      '2.9 · Графики и рейтинги.',
      '2.7 · Периоды и CSV.',
      '2.5.1 · Галерея и новогодняя тема.',
    ])
      log.append(intro(line));
    main.append(
      intro('FunPay Manager 3.2.1 — независимое расширение. Проект не связан с администрацией FunPay.'),
      help,
      log,
    );
  }
  function start() {
    loaded = true;
    apply();
    mountLink();
    if (/^\/(?:[a-z]{2}\/)?(?:pages\/rules|trade\/info)\/?$/i.test(location.pathname))
      document.querySelector('#content')?.classList.add('fpm-rules');
    if (location.hash === '#fpm-manager' || queued) open();
    let timer;
    const observer = new MutationObserver(() => {
      if (link?.isConnected && (!host || host.isConnected)) return;
      if (timer) return;
      timer = setTimeout(() => {
        timer = null;
        if (host && !host.isConnected) close();
        mountLink();
        watch();
      }, 120);
    });
    function watch() {
      observer.disconnect();
      observer.observe(document.body, { childList: true });
      const header = document.querySelector('#header,.navbar,#navbar');
      if (header) {
        observer.observe(header, { childList: true, subtree: true });
        if (header.parentElement) observer.observe(header.parentElement, { childList: true });
      }
    }
    watch();
    window.addEventListener('pagehide', () => {
      backup = null;
      observer.disconnect();
      clearTimeout(timer);
      timer = null;
      flush();
    });
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        watch();
        mountLink();
        readState().then(() => {
          apply();
          render();
        });
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flush();
    });
    chrome.storage.onChanged.addListener(sync);
    window.addEventListener('fpm31-open-replies', () => {
      if (!host) open('templates');
      else if (!guide) go('templates');
    });
    window.addEventListener('hashchange', () => {
      if (location.hash === '#fpm-manager') open();
    });
    window.addEventListener('keydown', (e) => {
      if (!e.isTrusted || e.defaultPrevented || e.repeat || e.isComposing) return;
      if (
        host &&
        !guide &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey &&
        e.code === 'Slash' &&
        !shadow.activeElement?.matches('input,textarea,select')
      ) {
        e.preventDefault();
        search.focus();
        search.select();
        return;
      }
      if (
        host ||
        !state.shortcut ||
        !e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.code !== state.shortcut
      )
        return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable],[role=textbox]')) return;
      e.preventDefault();
      open();
    });
  }
  async function readState() {
    try {
      const keys = ['v23', 'v21', 'settings', ...Object.keys(C.defaults).map((k) => C.prefix + k)];
      const result = C.hydrate(await chrome.storage.local.get(keys));
      state = result.state;
      storageReady = true;
      if (result.repaired) issue('REPAIR');
    } catch {
      storageReady = false;
      issue('READ');
    }
  }
  chrome.runtime.onMessage.addListener((msg, sender, respond) => {
    if (msg?.type === 'fm23-open' && sender.id === chrome.runtime.id) {
      open();
      respond({ ok: true });
    }
  });
  readState().then(() => {
    apply();
    if (document.readyState === 'loading')
      document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
  });
})();
