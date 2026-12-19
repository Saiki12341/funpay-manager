(() => {
  'use strict';
  const L = FPM26,
    H = FPMHistory;
  if (!H.route.test(location.pathname)) return;
  const icons = {
    wallet: 'M20 8H5a2 2 0 0 1 0-4h12v4 M3 6v12a2 2 0 0 0 2 2h15V8 M21 12h-5a2 2 0 0 0 0 4h5z',
    box: 'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
    tag: 'M3 4v8l9 9 9-9-9-9H4z M8 8h.1',
    check: 'M22 12a10 10 0 1 1-5-8.66 M8 11l4 4 9-10',
    clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
    back: 'M9 4L3 10l6 6 M3 10h12a6 6 0 0 1 0 12h-4',
    people:
      'M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 6a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M16 3a3.5 3.5 0 0 1 0 7 M17 13a5 5 0 0 1 5 5v2',
    cup: 'M6 3h12v5a6 6 0 0 1-12 0z M6 5H2q0 6 5 6 M18 5h4q0 6-5 6 M12 14v6 M8 21h8',
    gem: 'M2 9l5-6h10l5 6-10 12z M2 9h20 M12 3L8 9l4 12 4-12z',
    star: 'M12 2l3 7 7 .6-5 5 1.5 7L12 18l-6.5 3.6 1.5-7-5-5L9 9z',
    layers: 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
    refresh: 'M21 3v6h-6 M3 21v-6h6 M3 9a9 9 0 0 1 17-2l1 2 M21 15a9 9 0 0 1-17 2l-1-2',
    copy: 'M9 9h12v12H9z M5 15H3V3h12v2',
    download: 'M12 2v13 M7 10l5 5 5-5 M3 15v6h18v-6',
    collapse: 'M6 15l6-6 6 6',
    expand: 'M6 9l6 6 6-6',
    stop: 'M6 6l12 12 M6 18L18 6',
    cards: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    graph: 'M3 3v18h18 M6 15l5-6 4 3 6-8',
    pie: 'M10 3a9 9 0 1 0 11 11H10z M14 2v8h8a9 9 0 0 0-8-8z',
    top: 'M3 20V10h6v10 M9 20V4h6v16 M15 20v-7h6v7z M2 20h20',
    list: 'M3 5h18v14H3z M3 10h18 M3 14.5h18 M9 10v9',
  };
  const el = (tag, cls = '', text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  function svg(tag, attrs) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, val] of Object.entries(attrs)) n.setAttribute(key, val);
    return n;
  }
  function icon(name) {
    const n = svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', class: 'symbol' });
    n.append(svg('path', { d: icons[name] }));
    return n;
  }
  function button(label, ic, handler, cls = '') {
    const b = el('button', cls);
    b.type = 'button';
    if (ic) b.append(icon(ic));
    if (label) b.append(el('span', '', label));
    b.onclick = (e) => {
      if (e.isTrusted) handler(e);
    };
    return b;
  }
  function select(options, label, fn) {
    const s = el('select');
    s.setAttribute('aria-label', label);
    for (const [value, text] of options) s.add(new Option(text, value));
    s.onchange = () => fn(s.value);
    return s;
  }
  const cash = (v, c) => (v / 100).toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' ' + L.symbols[c];
  const join = (obj, fn) =>
    Object.entries(obj)
      .map(([code, v]) => cash(fn(v), code))
      .join(' · ') || '—';
  const sum = (obj) => join(obj, (v) => v.sum);
  const tabList = [
    ['cards', 'Карточки'],
    ['graph', 'Графики'],
    ['pie', 'Диаграммы'],
    ['top', 'ТОП-списки'],
    ['list', 'Все данные'],
  ];
  const filtered = [...new URLSearchParams(location.search)].some(([k, v]) => v && !/^utm_/.test(k));
  let host, root, source, bar, main, info, refresh, copy, download, periodInput, fold, tabs, notice;
  let query = '',
    kind = '',
    code = '',
    queryTimer,
    filters,
    search,
    kindSelect,
    codeSelect,
    reset,
    partial = false,
    failedStyle = false;
  let renderedAt = 0,
    missingTimer,
    unavailable;
  const periods = new Map();
  let tab = 'cards',
    period = 0,
    collapsed = false,
    all = [],
    rows = [],
    pages = 0,
    skipped = 0,
    issue = '',
    completed = false,
    task = null,
    expiryTimer,
    noticeTimer,
    page = 0,
    metric = 'revenue';
  function tell(message) {
    notice.textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      notice.textContent = '';
    }, 3500);
  }
  async function exportOrders() {
    const snapshot = rows,
      filename = 'FunPay_' + L.iso(new Date()) + (completed ? '' : '_partial') + '.csv';
    const target = host,
      parts = [];
    try {
      download.disabled = true;
      for (let i = 0; i < snapshot.length; i += 2000) {
        if (!host || host !== target) return;
        const chunk = L.csv(snapshot.slice(i, i + 2000));
        parts.push(i ? chunk.slice(chunk.indexOf('\r\n')) : chunk);
        if (i + 2000 < snapshot.length) {
          tell('Готовим CSV · ' + (i + 2000) + ' из ' + snapshot.length);
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
      const url = URL.createObjectURL(new Blob(parts, { type: 'text/csv;charset=utf-8' }));
      const link = el('a');
      link.href = url;
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      tell('CSV подготовлен · ' + snapshot.length + ' заказов');
    } catch {
      if (host === target) tell('Не удалось создать файл. Сузьте выборку.');
    } finally {
      if (host === target) download.disabled = !!task || !rows.length;
    }
  }
  async function copyPending() {
    const ids = rows.filter((r) => r.kind === 'pending').map((r) => '#' + r.id);
    try {
      await navigator.clipboard.writeText(ids.join('\n'));
      tell('Скопировано заказов — ' + ids.length);
    } catch {
      tell('Браузер не разрешил копирование');
    }
  }
  function mount(t) {
    source = t;
    host = el('section');
    host.id = 'fpm26-sales';
    host.hidden = true;
    root = host.attachShadow({ mode: 'closed' });
    failedStyle = false;
    const css = el('link');
    css.rel = 'stylesheet';
    css.href = chrome.runtime.getURL('sales.css');
    const target = host;
    css.onload = () => {
      if (host === target) target.hidden = false;
    };
    css.onerror = () => {
      if (host !== target) return;
      failedStyle = true;
      target.hidden = false;
      root.replaceChildren('Manager не смог загрузить стили. Обновите страницу.');
    };
    const shell = el('div', 'shell');
    bar = el('div', 'bar');
    const heading = el('div', 'heading');
    heading.append(el('div', 'eyebrow', 'FUNPAY MANAGER'), el('h2', '', 'Статистика продаж'));
    refresh = button('Обновить', 'refresh', () => (task ? task.abort() : run()), 'primary');
    copy = button('Копировать ожидающие', 'copy', copyPending);
    download = button('Экспорт', 'download', exportOrders);
    download.title = 'Скачать CSV за выбранный период';
    periodInput = select(
      [
        [0, 'Всё время'],
        [1, 'Сегодня'],
        [7, '7 дней'],
        [30, '30 дней'],
        [90, '90 дней'],
      ],
      'Период',
      (v) => {
        period = +v;
        page = 0;
        render();
      },
    );
    periodInput.value = String(period);
    fold = button(
      '',
      null,
      () => {
        collapsed = !collapsed;
        render();
      },
      'fold',
    );
    bar.append(heading, copy, download, periodInput, refresh, fold);
    const strip = el('div', 'strip');
    tabs = el('div', 'tabs');
    for (const [key, name] of tabList) {
      const b = button(
        name,
        key,
        () => {
          if (tab === key) return;
          tab = key;
          page = 0;
          render();
          main.classList.remove('view-enter');
          void main.offsetWidth;
          main.classList.add('view-enter');
        },
        'tab',
      );
      b.dataset.key = key;
      tabs.append(b);
    }
    info = el('div', 'info');
    info.setAttribute('role', 'status');
    strip.append(tabs, info);
    main = el('div', 'main');
    notice = el('div', 'notice');
    notice.setAttribute('role', 'status');
    filters = el('div', 'filters');
    search = el('input');
    search.type = 'search';
    search.maxLength = 120;
    search.placeholder = 'Номер, покупатель, товар…';
    search.setAttribute('aria-label', 'Поиск по заказам');
    search.value = query;
    search.oninput = () => {
      clearTimeout(queryTimer);
      page = 0;
      query = search.value;
      download.disabled = copy.disabled = true;
      queryTimer = setTimeout(render, 150);
    };
    kindSelect = select(
      [
        ['', 'Все статусы'],
        ['closed', 'Закрытые'],
        ['pending', 'В ожидании'],
        ['refund', 'Возвраты'],
        ['other', 'Прочие'],
      ],
      'Статус',
      (v) => {
        kind = v;
        page = 0;
        render();
      },
    );
    kindSelect.value = kind;
    codeSelect = select([['', 'Все валюты'], ...Object.keys(L.symbols).map((c) => [c, c])], 'Валюта', (v) => {
      code = v;
      page = 0;
      render();
    });
    codeSelect.value = code;
    reset = button('Сбросить', null, () => {
      query = kind = code = search.value = kindSelect.value = codeSelect.value = '';
      period = page = 0;
      periodInput.value = '0';
      render();
    });
    filters.append(search, kindSelect, codeSelect, reset);
    shell.append(bar, filters, strip, notice, main);
    root.append(css, shell);
    t.before(host);
  }
  function render() {
    if (!host || failedStyle) return;
    const cacheKey = L.iso(new Date()) + '-' + period;
    if (!periods.has(cacheKey)) periods.set(cacheKey, L.filter(all, period));
    rows = L.select(periods.get(cacheKey), kind, code, query);
    reset.disabled = !(period || query || code || kind);
    const busy = !!task;
    fold.replaceChildren(icon(collapsed ? 'expand' : 'collapse'));
    fold.title = collapsed ? 'Развернуть' : 'Свернуть';
    fold.setAttribute('aria-label', fold.title);
    fold.setAttribute('aria-expanded', String(!collapsed));
    bar.parentElement.classList.toggle('collapsed', collapsed);
    refresh.replaceChildren(
      icon(busy ? 'stop' : 'refresh'),
      el('span', '', busy ? 'Отменить' : partial ? 'Загрузить историю' : 'Обновить'),
    );
    refresh.title = busy ? 'Отменить загрузку' : 'Заново загрузить продажи с FunPay';
    copy.disabled = busy || !rows.some((r) => r.kind === 'pending');
    copy.title = copy.disabled ? 'Нет ожидающих заказов' : 'Скопировать номера ожидающих заказов';
    download.disabled = busy || !rows.length;
    const notes = [];
    if (partial && !busy && !issue)
      notes.push('Учтены только строки на странице. «Загрузить историю» запросит остальные продажи у FunPay');
    if (filtered) notes.push('Фильтры FunPay');
    if (skipped) notes.push('Пропущено строк — ' + skipped);
    const undated = all.filter((r) => !r.day).length;
    if (undated) notes.push('Без даты' + (period ? ' исключено' : '') + ' — ' + undated);
    if (issue) notes.push(issue);
    const d = L.summary(rows);
    if (d.other) notes.push('Другие статусы — ' + d.other);
    if (d.missing) notes.push('Без суммы — ' + d.missing);
    const status = busy
      ? 'Загрузка · стр. ' + Math.max(1, pages)
      : completed
        ? 'Загружено'
        : partial && !issue
          ? 'На странице'
          : all.length
            ? 'Частичные данные'
            : 'Нет данных';
    info.className = 'info ' + (busy ? 'busy' : completed ? 'ok' : 'warn');
    info.textContent =
      status + ' · ' + all.length + (period || code || kind || query ? ' · выбрано ' + rows.length : '');
    for (const b of tabs.children) b.setAttribute('aria-pressed', String(b.dataset.key === tab));
    main.replaceChildren();
    if (collapsed) return;
    if (notes.length) main.append(el('div', 'hint', notes.join('  ·  ')));
    if (!rows.length) {
      main.append(
        el(
          'div',
          'empty',
          busy
            ? 'Загружаем продажи…'
            : issue && !all.length
              ? 'Проверьте доступ и нажмите «Обновить»'
              : 'Заказов по этим условиям нет',
        ),
      );
      return;
    }
    if (tab === 'cards') cards(d);
    if (tab === 'top') tops(d);
    if (tab === 'pie') pie(d);
    if (tab === 'graph') graph(d);
    if (tab === 'list') list();
  }
  function cards(d) {
    const grid = el('div', 'grid'),
      hero = el('div', 'hero'),
      metrics = el('div', 'metrics');
    const stats = [
      ['wallet', 'Выручка', sum(d.revenue), '#72e8be', 'Сумма закрытых заказов по каждой валюте'],
      ['box', 'Заказов в выборке', rows.length, '#a6b9ff', 'Все уникальные номера заказов'],
      [
        'tag',
        'Средний чек',
        join(d.revenue, (v) => v.sum / v.n),
        '#d4adff',
        'Среднее по закрытым заказам с известной суммой',
      ],
      ['check', 'Закрыто', d.closed, '#79e0b0'],
      ['clock', 'В ожидании', d.pending, '#ffcf78'],
      ['back', 'Возвраты', d.refund, '#ff94a4', null, d.refund ? sum(d.returns) : ''],
      ['people', 'Уникальные покупатели', d.unique.size, '#8ddbf9', 'Уникальные имена во всех статусах'],
    ];
    for (const [ic, label, value, tint, tip, detail] of stats) {
      const card = el('div', 'metric ' + ic);
      card.style.setProperty('--tone', tint);
      const tile = el('i');
      tile.append(icon(ic));
      const body = el('div');
      body.append(el('small', '', label), el('strong', '', value));
      if (detail) body.append(el('span', 'sum', detail));
      if (tip) card.title = tip;
      card.append(tile, body);
      if (ic === 'wallet') {
        const code = Object.keys(d.revenue)[0];
        const points = code ? series(code) : [];
        const chart = el('div', 'hero-chart');
        if (points.length >= 2 && Object.keys(d.revenue).length === 1) {
          chart.append(spark(points), el('div', 'chart-range', points[0][0] + ' — ' + points.at(-1)[0]));
        } else
          chart.append(
            el(
              'div',
              'chart-range',
              Object.keys(d.revenue).length > 1
                ? 'Динамика по валютам — во вкладке «Графики»'
                : 'Недостаточно точек для динамики',
            ),
          );
        card.append(el('div', 'hero-note', 'Только закрытые заказы'), chart);
        hero.append(card);
      } else metrics.append(card);
    }
    const details = el('div', 'records');
    for (const [ic, label, value, color] of [
      ['cup', 'Самый активный покупатель', L.rank(d.buyers)[0]?.[0], '#ffce78'],
      ['gem', 'Самая дорогая продажа', join(d.highest, (v) => v), '#b1a7ff'],
      ['star', 'Популярный товар', L.rank(d.products)[0]?.[0], '#ffa899'],
      ['layers', 'Популярная категория', L.rank(d.categories)[0]?.[0], '#79dce0'],
    ]) {
      const r = el('div', 'record');
      r.style.setProperty('--tone', color);
      const val = el('b', '', value || '—');
      val.title = value || '';
      r.append(icon(ic), el('span', '', label), val);
      details.append(r);
    }
    grid.append(hero, metrics);
    main.append(grid, el('h3', 'section-title', 'Лидеры продаж'), details);
  }
  function series(code) {
    return L.series(rows, code, !period || period > 30);
  }
  function spark(data) {
    const s = svg('svg', {
      class: 'spark',
      viewBox: '0 0 130 45',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
    });
    const max = Math.max(1, ...data.map((a) => a[1]));
    const pts = data
      .map((p, i) => 2 + (126 * i) / (data.length - 1) + ',' + (42 - (38 * p[1]) / max))
      .join(' ');
    s.append(
      svg('polygon', { points: '2,45 ' + pts + ' 128,45', fill: 'currentColor', opacity: '.1' }),
      svg('polyline', {
        points: pts,
        fill: 'none',
        stroke: 'currentColor',
        'stroke-linejoin': 'round',
        'stroke-width': 2,
      }),
    );
    return s;
  }
  function graph(d) {
    const head = el('div', 'charthead');
    const opts = [
      ...Object.keys(d.revenue).map((c) => [c, 'Выручка в ' + L.symbols[c]]),
      ['count', 'Закрытые заказы'],
    ];
    if (!opts.some(([c]) => c === metric)) metric = opts[0][0];
    const mode = select(opts, 'Показатель графика', (v) => {
      metric = v;
      render();
    });
    mode.value = metric;
    head.append(el('b', '', !period || period > 30 ? 'Месяцы с продажами' : 'Дни с продажами'), mode);
    const data = series(metric);
    main.append(head);
    if (!data.length) {
      main.append(el('div', 'empty', 'Нет закрытых заказов с датой'));
      return;
    }
    const graph = el('div', 'graph'),
      max = Math.max(1, ...data.map((a) => a[1]));
    for (const [day, v] of data) {
      const col = el('div', 'col'),
        bar = el('i');
      bar.style.height = (135 * v) / max + 'px';
      col.append(
        el('small', '', metric === 'count' ? v : cash(v, metric)),
        bar,
        el(
          'span',
          '',
          day.slice(5).split('-').reverse().join('.') + (day.length === 7 ? '.' + day.slice(2, 4) : ''),
        ),
      );
      col.title = day;
      graph.append(col);
    }
    main.append(graph);
    graph.scrollLeft = graph.scrollWidth;
  }
  function pie(d) {
    const wrap = el('div', 'distribution');
    for (const [name, items] of [
      [
        'Заказы по статусу',
        [
          ['Закрыто', d.closed],
          ['В ожидании', d.pending],
          ['Возвраты', d.refund],
          ['Прочие', d.other],
        ],
      ],
      ['Категории закрытых заказов', L.rank(d.categories)],
    ]) {
      const card = el('div', 'block');
      card.append(el('b', '', name));
      const parts = items.slice(0, 4);
      if (items.length > 4) parts.push(['Остальные', items.slice(4).reduce((n, x) => n + x[1], 0)]);
      const total = parts.reduce((n, x) => n + x[1], 0);
      const box = el('div', 'donutbox'),
        ring = el('div', 'ring'),
        legend = el('div', 'legend');
      let start = 0;
      const stops = [];
      parts.forEach(([label, value], i) => {
        const color = ['#6ddbb3', '#ffcd80', '#ff91a1', '#a79afa', '#86c5ff'][i];
        const end = total ? start + (100 * value) / total : 0;
        stops.push(color + ' ' + start + '% ' + end + '%');
        start = end;
        const line = el('div', 'legendrow');
        line.style.setProperty('--tone', color);
        const key = el('span', '', label);
        key.title = label;
        line.append(key, el('b', '', value));
        legend.append(line);
      });
      if (total) {
        ring.style.background = 'conic-gradient(' + stops.join(',') + ')';
        ring.append(el('b', '', total));
        box.append(ring, legend);
      } else box.append(el('span', '', 'Нет данных'));
      card.append(box);
      wrap.append(card);
    }
    main.append(wrap);
  }
  function tops(d) {
    const grid = el('div', 'rankings');
    for (const [label, map] of [
      ['Покупатели', d.buyers],
      ['Товары', d.products],
      ['Категории', d.categories],
    ]) {
      const card = el('div', 'block');
      card.append(el('b', '', label));
      const ranked = L.rank(map).slice(0, 8);
      for (const [index, [name, n]] of ranked.entries()) {
        const r = el('div', 'rank');
        r.style.setProperty('--share', (100 * n) / ranked[0][1] + '%');
        r.append(
          el('i', 'rank-number', String(index + 1).padStart(2, '0')),
          el('span', '', name),
          el('b', '', n),
        );
        r.title = name;
        card.append(r);
      }
      if (!ranked.length) card.append(el('div', 'empty', 'Нет данных'));
      grid.append(card);
    }
    main.append(el('div', 'sub', 'По числу закрытых заказов'), grid);
  }
  function list() {
    const size = 20,
      end = Math.ceil(rows.length / size);
    page = Math.max(0, Math.min(page, end - 1));
    const box = el('div', 'scroll'),
      table = el('table');
    const head = table.createTHead().insertRow();
    for (const v of ['Дата', 'Заказ', 'Товар', 'Категория', 'Покупатель', 'Статус', 'Сумма'])
      head.append(el('th', '', v));
    const body = table.createTBody();
    for (const r of rows.slice(page * size, page * size + size)) {
      const tr = body.insertRow();
      for (const v of [
        r.day || r.dateLabel,
        '#' + r.id,
        r.product,
        r.category,
        r.buyer,
        r.status,
        r.price ? cash(r.price.cents, r.price.code) : '—',
      ])
        tr.insertCell().textContent = v || '—';
      const id = tr.cells[1];
      id.replaceChildren(
        button('#' + r.id, 'copy', async () => {
          try {
            await navigator.clipboard.writeText('#' + r.id);
            tell('Скопирован номер #' + r.id);
          } catch {
            tell('Копирование запрещено браузером');
          }
        }),
      );
    }
    box.append(table);
    main.append(box);
    if (end > 1) {
      const controls = el('div', 'pages'),
        prev = button('Назад', null, () => {
          page--;
          render();
        }),
        next = button('Далее', null, () => {
          page++;
          render();
        });
      prev.disabled = !page;
      next.disabled = page + 1 === end;
      controls.append(prev, el('span', '', page + 1 + ' / ' + end), next);
      main.append(controls);
    }
  }
  function expire() {
    clearTimeout(expiryTimer);

    expiryTimer = setTimeout(() => {
      periods.clear();
      issue = 'Снимок старше 5 минут. Обновите данные';
      render();
    }, 300000);
  }
  function local() {
    if (task || !source) return;
    periods.clear();
    all = [];
    pages = skipped = page = 0;
    completed = partial = false;
    issue = '';
    clearTimeout(expiryTimer);
    try {
      const first = H.read(document, source);
      const unique = new Map();
      for (const row of first.rows) if (!unique.has(row.id)) unique.set(row.id, row);
      all = Array.from(unique.values());
      skipped = first.skipped;
      issue = first.problem;
      pages = 1;
      partial = !!first.cursor;
      completed = !partial && !skipped && !issue;
      if (completed) expire();
    } catch (e) {
      issue = e.message;
    }
    render();
  }
  async function run() {
    if (task || failedStyle) return;
    const req = (task = new AbortController());
    completed = partial = false;
    issue = '';
    clearTimeout(expiryTimer);
    pages = 0;
    page = 0;
    renderedAt = 0;
    render();
    let latest;
    function snapshot() {
      if (!latest) return;
      periods.clear();
      all = Array.from(latest.orders.values());
      pages = latest.pages;
      skipped = latest.skipped;
    }
    try {
      await H.sync(null, req.signal, (state) => {
        if (task !== req) return;
        latest = state;
        if (!renderedAt || Date.now() - renderedAt >= 1800) {
          snapshot();
          render();
          renderedAt = Date.now();
        } else info.textContent = 'Загрузка · стр. ' + state.pages + ' · ' + state.orders.size;
      });
      if (task !== req) return;
      snapshot();
      completed = !skipped;
    } catch (e) {
      if (task !== req) return;
      snapshot();
      issue =
        (req.signal.aborted ? 'Загрузка остановлена' : e.message) +
        (pages === 0 && all.length ? ' · Показан предыдущий результат' : '');
      if (/сесси|вход|доступ/i.test(issue)) {
        periods.clear();
        all = [];
        issue = e.message;
      }
    } finally {
      if (task === req) {
        task = null;
        if (completed) expire();
        render();
      }
    }
  }
  function remove() {
    clearTimeout(missingTimer);
    unavailable?.remove();
    unavailable = null;
    periods.clear();
    task?.abort();
    task = null;
    clearTimeout(expiryTimer);
    clearTimeout(queryTimer);
    clearTimeout(timer);
    clearTimeout(noticeTimer);
    host?.remove();
    host =
      root =
      main =
      bar =
      tabs =
      info =
      notice =
      copy =
      download =
      refresh =
      fold =
      periodInput =
      filters =
      search =
      kindSelect =
      codeSelect =
      reset =
      source =
        null;
    rows = [];
    all = [];
    pages = skipped = 0;
    query = code = kind = '';
  }
  let observer, timer;
  function explain() {
    if (
      unavailable?.isConnected ||
      source ||
      !document.documentElement.classList.contains('fm25-stats-enabled')
    )
      return;
    const region = document.querySelector('#content .orders-filter,#content .tc,#content');
    if (!region || document.querySelector('.content-account-login')) return;
    unavailable = el('div');
    unavailable.id = 'fpm-stats-unavailable';
    unavailable.setAttribute('role', 'status');
    unavailable.textContent =
      'Manager не нашёл таблицу продаж. Проверьте вход и фильтры сайта. Если заказы видны, обновите вкладку.';
    if (region.id === 'content') region.prepend(unavailable);
    else region.before(unavailable);
  }
  function check() {
    if (!document.documentElement.classList.contains('fm25-stats-enabled')) {
      observer?.disconnect();
      observer = null;
      remove();
      return;
    }
    if (host?.isConnected && source?.isConnected) return;
    const t = H.table(document);
    if (t && (!host?.isConnected || source !== t)) {
      remove();
      mount(t);
      local();
    } else if (!t) {
      if (host) remove();
      clearTimeout(missingTimer);
      missingTimer = setTimeout(explain, 1800);
    }
    if (!observer) {
      observer = new MutationObserver((events) => {
        if (
          (!source?.isConnected || !host?.isConnected) &&
          events.every((e) => [...e.addedNodes].every((n) => n === unavailable) && !e.removedNodes.length)
        )
          return;
        if (
          !source?.isConnected ||
          !host?.isConnected ||
          events.some(
            (e) =>
              source.contains(e.target) &&
              [...e.addedNodes, ...e.removedNodes].some(
                (n) =>
                  n.nodeType === 1 &&
                  (n.matches('.tc-item,tr,.dyn-table-body') || n.querySelector('.tc-item,tr')),
              ),
          )
        ) {
          clearTimeout(timer);
          timer = setTimeout(() => {
            if (host?.isConnected && source?.isConnected) {
              if (task) {
                task.abort();
                task = null;
              }
              local();
            } else check();
          }, 350);
        }
      });
      observer.observe(document.querySelector('#content') || document.body, {
        childList: true,
        subtree: true,
      });
    }
  }
  document.addEventListener('fm25-settings', check);
  window.addEventListener('pagehide', () => {
    observer?.disconnect();
    observer = null;
    remove();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) check();
  });
  check();
})();
