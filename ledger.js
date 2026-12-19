// Pure sales calculations. Amounts are kept in hundredths of a currency unit.
const FPM26 = (() => {
  'use strict';
  const currencies = {
    '₽': 'RUB',
    РУБ: 'RUB',
    RUB: 'RUB',
    $: 'USD',
    USD: 'USD',
    '€': 'EUR',
    EUR: 'EUR',
    '₴': 'UAH',
    ГРН: 'UAH',
    UAH: 'UAH',
    BYN: 'BYN',
    '₸': 'KZT',
    KZT: 'KZT',
  };
  const symbols = { RUB: '₽', USD: '$', EUR: '€', UAH: '₴', KZT: '₸', BYN: 'BYN' };
  const months = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(
    ' ',
  );
  const clean = (value) =>
    String(value ?? '')
      .replace(/\s+/gu, ' ')
      .trim();
  function price(value) {
    const s = clean(value).toUpperCase().replace(/\s/g, '');
    const unit = s.match(/₽|РУБ\.?|RUB|\$|USD|€|EUR|₴|ГРН\.?|UAH|BYN|₸|KZT/);
    if (!unit) return null;
    const n = s.replace(unit[0], '');
    if (!/^(?:\d+|\d{1,3}(?:[.,]\d{3})+)(?:[.,]\d{1,2})?$/.test(n)) return null;
    const dec = n.match(/[.,](\d{1,2})$/);
    const cents =
      Number((dec ? n.slice(0, -dec[0].length) : n).replace(/[.,]/g, '')) * 100 +
      Number((dec?.[1] || '').padEnd(2, '0'));
    return Number.isSafeInteger(cents) ? { cents, code: currencies[unit[0].replace('.', '')] } : null;
  }
  function kind(label) {
    const s = clean(label).toLowerCase().replace(/ё/g, 'е');
    if (/возврат|возвращ|refund/.test(s)) return 'refund';
    if (
      /не[ -]?(?:закрыт|оплачен|выполнен|завершен)|unpaid|unclosed|incomplete|not (?:closed|completed|paid)|спор|dispute|отмен|cancel/.test(
        s,
      )
    )
      return 'other';
    if (/ожида|оплачен|не подтвержден|pending|paid|awaiting/.test(s)) return 'pending';
    if (/^(?:закрыт|выполнен|завершен|подтвержден|completed\b|closed\b)/.test(s)) return 'closed';
    return 'other';
  }
  const pad = (v) => String(v).padStart(2, '0');
  const iso = (d) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-');
  const offset = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  function date(value, now = new Date()) {
    const names =
      'january february march april may june july august september october november december'.split(' ');
    const s = clean(value)
      .toLowerCase()
      .replace(/([a-z]{3,9})\.?\s+(\d{1,2})(?:,?\s+(20\d{2}))?(?!\d)/, (word, name, d, y) =>
        names.some((v) => v.startsWith(name)) ? d + ' ' + name + (y ? ' ' + y : '') : word,
      );
    if (/^(сегодня|today)/.test(s)) return iso(now);
    if (/^(вчера|yesterday)/.test(s)) return iso(offset(now, -1));
    const a = s.match(/(20\d\d)-(\d\d)-(\d\d)/),
      b = s.match(/(\d{1,2})[./](\d{1,2})[./](20\d\d)/);
    const c = s.match(/(\d{1,2})\s+([а-яёa-z]+)\.?,?(?:\s+(20\d\d))?/);
    let y, m, d;
    if (a) [, y, m, d] = a;
    else if (b) [, d, m, y] = b;
    else if (c) {
      d = c[1];
      m = months.findIndex((v) => v === c[2] || (c[2].length >= 3 && v.startsWith(c[2]))) + 1;
      if (!m && c[2].length >= 3) m = names.findIndex((v) => v.startsWith(c[2])) + 1;
      if (!m) return null;
      y = c[3] || now.getFullYear();
      if (!c[3] && new Date(y, m - 1, d) > now) y--;
    } else return null;
    const dt = new Date(+y, m - 1, +d);
    return dt.getMonth() === m - 1 && dt.getDate() === +d ? iso(dt) : null;
  }
  function filter(rows, period, now = new Date()) {
    if (!period) return rows;
    const from = iso(offset(now, 1 - period)),
      to = iso(now);
    return rows.filter((r) => r.day && r.day >= from && r.day <= to);
  }
  const rank = (counts) => [...counts].sort((a, b) => b[1] - a[1]);
  function summary(rows) {
    const result = {
      closed: 0,
      pending: 0,
      refund: 0,
      other: 0,
      missing: 0,
      unique: new Set(),
      buyers: new Map(),
      products: new Map(),
      categories: new Map(),
      revenue: {},
      returns: {},
      highest: {},
    };
    const bump = (map, key) => {
      if (key) map.set(key, (map.get(key) || 0) + 1);
    };
    for (const r of rows) {
      result[r.kind]++;
      if (r.buyer) result.unique.add(r.buyer.toLowerCase());
      if (r.kind !== 'closed' && r.kind !== 'refund') continue;
      if (r.price) {
        const { code, cents } = r.price;
        const group = r.kind === 'closed' ? result.revenue : result.returns;
        const entry = (group[code] ??= { sum: 0, n: 0 });
        entry.sum += cents;
        entry.n++;
        if (r.kind === 'closed') result.highest[code] = Math.max(result.highest[code] || 0, cents);
      } else result.missing++;
      if (r.kind === 'closed') {
        bump(result.buyers, r.buyer);
        bump(result.products, r.product);
        bump(result.categories, r.category);
      }
    }
    return result;
  }
  // A repeated cursor or an unchanged set of IDs is not proof of completeness.
  async function load(first, getNext, signal, report) {
    const seen = new Set(),
      orders = new Map();
    let current = first,
      pages = 0,
      skipped = 0;
    for (;;) {
      signal.throwIfAborted();
      const before = orders.size;
      for (const row of current.rows) if (!orders.has(row.id)) orders.set(row.id, row);
      skipped += current.skipped || 0;
      pages++;
      report({ orders, pages, skipped });
      if (current.problem) throw new Error(current.problem);
      if (pages > 1 && orders.size === before && (current.cursor || current.rows.length))
        throw new Error('Сайт не вернул новых заказов');
      if (!current.cursor) return;
      if (pages >= 150) throw new Error('Достигнут лимит в 150 страниц');
      if (seen.has(current.cursor)) throw new Error('FunPay повторил страницу');
      seen.add(current.cursor);
      current = await getNext(current.cursor);
    }
  }
  const csvCell = (v) => {
    let s = String(v ?? '');
    if (/^[\s\u0000-\u001f\u200b-\u200f]*[=+@\-＝＋－＠]|^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  function csv(rows) {
    return (
      '\uFEFF' +
      [
        ['Заказ', 'Дата', 'Покупатель', 'Описание', 'Категория', 'Статус', 'Сумма', 'Валюта'],
        ...rows.map((r) => [
          '#' + r.id,
          r.day || r.dateLabel,
          r.buyer,
          r.product,
          r.category,
          r.status,
          r.price ? (r.price.cents / 100).toFixed(2).replace('.', ',') : '',
          r.price?.code,
        ]),
      ]
        .map((row) => row.map(csvCell).join(';'))
        .join('\r\n')
    );
  }
  function select(rows, kind, code, query) {
    const text = clean(query).toLowerCase().replace(/^#/, '');
    if (!code && !kind && !text) return rows;
    return rows.filter(
      (r) =>
        (!code || r.price?.code === code) &&
        (!kind || r.kind === kind) &&
        (!text ||
          [r.id, r.buyer, r.product, r.category].some((v) => v && String(v).toLowerCase().includes(text))),
    );
  }
  function series(rows, code, monthly) {
    const points = new Map();
    for (const r of rows) {
      if (!r.day || r.kind !== 'closed' || (code !== 'count' && r.price?.code !== code)) continue;
      const day = r.day.slice(0, monthly ? 7 : 10);
      points.set(day, (points.get(day) || 0) + (code === 'count' ? 1 : r.price.cents));
    }
    return [...points].sort(([a], [b]) => a.localeCompare(b));
  }
  return { clean, price, kind, date, iso, filter, select, series, summary, rank, load, csv, symbols };
})();
if (typeof module !== 'undefined') module.exports = FPM26;
