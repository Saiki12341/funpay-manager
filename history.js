// Read only the sales list. Never request an order detail or submit an order action.
const FPMHistory = (() => {
  'use strict';
  const L = FPM26;
  const route = /^\/(?:[a-z]{2}\/)?orders\/trade\/?$/;
  const tableSelector = '.orders-table, .tc.tc-finance, .tc-selling, .tc, table';
  const txt = (el) => L.clean(el?.textContent);
  function table(root) {
    return [...root.querySelectorAll(tableSelector)].find((el) => {
      const h = txt(el.querySelector('.tc-header,thead'));
      return (
        (/покупатель|buyer/i.test(h) && /сумма|amount|price/i.test(h)) ||
        el.querySelector('.tc-item .tc-order, .tc-item[href*="/orders/"]') ||
        el.matches('.orders-table,.tc-finance.dyn-table')
      );
    });
  }
  function readRow(row) {
    const cells = [...row.children].filter((c) => c.matches('div,td'));
    const pick = (sel, idx) => row.querySelector(sel) || cells[idx];
    const path =
      row.getAttribute('href') ||
      row.getAttribute('data-href') ||
      row.querySelector('a[href*="/orders/"]')?.getAttribute('href') ||
      '';
    const id =
      path.match(/\/orders\/([A-Z0-9]{5,20})\/?(?:$|[?#])/i)?.[1] ||
      txt(pick('.tc-order', 1)).match(/^#?([A-Z0-9]{5,20})(?:\s|$)/i)?.[1];
    if (!id || id.toLowerCase() === 'trade') return null;
    const time = pick('.tc-date-time,time', 0);
    const dateLabel = txt(time);
    const day =
      L.date(time?.getAttribute('datetime')) || L.date(time?.getAttribute('title')) || L.date(dateLabel);
    const buyerBox = pick('.tc-user', 3);
    const buyer = txt(
      buyerBox?.querySelector('.media-user-name span[data-href]') ||
        buyerBox?.querySelector('.media-user-name,.username,.user-link,a[href*="/users/"]') ||
        buyerBox,
    );
    const desc = pick('.tc-desc,.order-desc', 2);
    const sub = desc?.querySelector('.text-muted,.text-gray,.tc-desc-category,.small');
    const category = txt(sub);
    const title = desc?.querySelector('.tc-desc-text,.order-desc-text');
    let product = txt(title || desc);
    if (!title && category && product.endsWith(category)) product = product.slice(0, -category.length).trim();
    const status =
      txt(pick('.tc-status', 4)) ||
      (row.matches('.warning') ? 'Возврат' : row.matches('.info') ? 'Оплачен' : '');
    return {
      id: id.toUpperCase(),
      day,
      dateLabel,
      buyer,
      product,
      category,
      status,
      kind: L.kind(status),
      price: L.price(txt(pick('.tc-price,.tc-amount', 5))),
    };
  }
  function read(root, source, partial = false) {
    if (root.querySelector('.content-account-login,form[action*="/account/login"] input[type=password]'))
      throw Error('Сессия истекла. Войдите в FunPay');
    const area =
      source ||
      root.querySelector('.dyn-table-body') ||
      (partial && root.querySelector('.tc-item .tc-order,a.tc-item[href*="/orders/"]') ? root : null);
    if (!area) throw Error('Не удалось распознать таблицу FunPay');
    const nodes = [...area.querySelectorAll('.tc-item,tbody tr')].filter(
      (n) => !n.closest('.tc-header,thead') && !n.matches('.hidden,[hidden]'),
    );
    const rows = nodes.map(readRow).filter(Boolean);
    const form = [...root.querySelectorAll('form.dyn-table-form,form:has(input[name="continue"])')].find(
      (f) => {
        const action = f.getAttribute('action');
        if (!action) return true;
        try {
          return route.test(new URL(action, location.href).pathname);
        } catch {
          return false;
        }
      },
    );
    const control =
      form?.querySelector('input[name="continue"]') || root.querySelector('input[name="continue"]');
    const cursor = control?.value && control.value !== '0' ? control.value : '';
    const more = root.querySelector('.dyn-table-continue:not(.hidden):not([hidden]),a[rel="next"]');
    let problem = '';
    if (!rows.length && nodes.length) problem = 'Не распознаны номера заказов';
    else if (
      !cursor &&
      ((!control && (more || rows.length >= 100 || (partial && !rows.length))) ||
        (more && control && control.value !== '0' && !control.value && !partial))
    )
      problem = 'Не найдено подтверждение конца истории';
    return { rows, cursor, skipped: nodes.length - rows.length, problem, form };
  }
  function settings(form) {
    const url = new URL(form?.getAttribute('action') || location.pathname, location.href);
    url.hash = '';
    if (url.origin !== location.origin || !route.test(url.pathname) || url.username || url.password)
      throw Error('Неизвестный адрес списка продаж');
    const params = new URLSearchParams();
    const safe = /^(?:id|buyer|state|game|section|filter|sortCol|sortDir|f-[\w-]+)$/;
    for (const key of [...url.searchParams.keys()]) if (!safe.test(key)) url.searchParams.delete(key);
    for (const [k, v] of new URLSearchParams(location.search))
      if (safe.test(k)) {
        params.set(k, v);
        if (!url.searchParams.has(k)) url.searchParams.set(k, v);
      }
    if (form)
      for (const field of form.querySelectorAll('input[type=hidden][name]')) {
        if (!field.disabled && safe.test(field.name)) {
          params.set(field.name, field.value);
          url.searchParams.set(field.name, field.value);
        }
      }
    return { url, params };
  }
  let available = 0;
  function wait(ms, signal) {
    return new Promise((ok, fail) => {
      const abort = () => {
        clearTimeout(timer);
        fail(signal.reason);
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', abort);
        ok();
      }, ms);
      signal.addEventListener('abort', abort, { once: true });
    });
  }
  async function request(url, body, signal) {
    signal.throwIfAborted();
    if (available > Date.now() + 1300)
      throw Error('Лимит запросов. Подождите ' + Math.ceil((available - Date.now()) / 1000) + ' с');
    if (available > Date.now()) await wait(available - Date.now(), signal);
    signal.throwIfAborted();
    available = Date.now() + 1250;
    const timeout = AbortSignal.timeout(20000);
    let res, html;
    try {
      res = await fetch(url, {
        method: body ? 'POST' : 'GET',
        body,
        credentials: 'same-origin',
        mode: 'same-origin',
        cache: 'no-store',
        redirect: 'manual',
        headers: body ? { 'X-Requested-With': 'XMLHttpRequest' } : {},
        signal: AbortSignal.any([signal, timeout]),
      });
      if (res.ok) html = await res.text();
    } catch (e) {
      signal.throwIfAborted();
      throw Error(timeout.aborted ? 'FunPay не ответил за 20 секунд' : 'Ошибка сети. Проверьте подключение');
    }
    if (res.status === 429) {
      available = Date.now() + Math.max(60000, (Number(res.headers.get('Retry-After')) || 0) * 1000);
      throw Error('Лимит запросов. Повторите позже');
    }
    if (res.type === 'opaqueredirect' || [401, 403].includes(res.status) || /\/account\/login/.test(res.url))
      throw Error('Проверьте вход в FunPay и доступ к продажам');
    if (!res.ok) throw Error('Ошибка FunPay ' + res.status);
    if (!route.test(new URL(res.url).pathname)) throw Error('FunPay перенаправил запрос. Проверьте вход');
    // Inert template: response markup never becomes part of the live document.
    if (html.length > 8000000) throw Error('Слишком большая страница. Сузьте фильтры FunPay');
    const fragment = document.createElement('template');
    fragment.innerHTML = html;
    return read(fragment.content, table(fragment.content), !!body);
  }
  async function sync(first, signal, report) {
    if (!first)
      first = await request(settings(document.querySelector('form.dyn-table-form')).url, null, signal);
    const { url, params } = settings(first.form);
    await L.load(
      first,
      (cursor) => {
        const body = new URLSearchParams(params);
        body.set('continue', cursor);
        return request(url, body, signal);
      },
      signal,
      report,
    );
  }
  return { route, table, read, sync };
})();
