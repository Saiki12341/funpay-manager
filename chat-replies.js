// A local draft picker. It never submits the FunPay form.
(() => {
  'use strict';
  let replies = [], enabled = true, picker = null, field = null, observer, timer, cleanup;
  const prefix = 'fpm30.';
  const make = (tag, text) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return node;
  };
  const css = `
    :host{display:inline-block;position:relative;vertical-align:middle;font:14px/1.45 system-ui,sans-serif;color-scheme:dark;z-index:5}
    *{box-sizing:border-box}
    button,input{font:inherit;color:inherit}
    button{cursor:pointer;border:0}
    button:focus-visible,input:focus-visible{outline:2px solid var(--fm23-accent,#a6c4ff);outline-offset:2px}
    .trigger{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;background:transparent;color:var(--fm23-text,#eaf2ff)}
    .trigger:hover,.trigger[aria-expanded=true]{background:var(--fm23-panel,#25374c);color:var(--fm23-accent,#a6c4ff)}
    svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
    .popup{position:fixed;inset:auto;margin:0;width:min(310px,75vw);max-height:min(360px,55vh);overflow:auto;
      border:1px solid #ffffff26;border-radius:14px;background:var(--fm23-bg,#172437);color:var(--fm23-text,#eaf2ff);
      box-shadow:0 12px 38px #0005;padding:12px;overscroll-behavior:contain}
    [hidden]{display:none!important}
    h3{font-size:15px;margin:0 0 9px;font-weight:650}
    input{width:100%;border:1px solid #ffffff30;border-radius:8px;padding:8px 10px;background:#0002;margin-bottom:8px}
    .list{display:grid;gap:4px}
    .entry{text-align:left;background:transparent;border-radius:8px;padding:8px;color:inherit;overflow-wrap:anywhere}
    .entry:hover{background:var(--fm23-panel,#25374c)}
    strong,small{display:block}
    small{opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .manage{display:block;background:transparent;color:var(--fm23-accent,#a6c4ff);padding:8px 0 0;text-align:left}
    .empty{opacity:.75;padding:8px 0}
  `;
  function remove() { cleanup?.(); cleanup = null; picker?.remove(); picker = field = null; }
  function mount() {
    if (!enabled) { remove(); return; }
    if (picker?.isConnected && field?.isConnected) return;
    remove();
    const areas = [...document.querySelectorAll('.chat-form-input textarea,.chat-form textarea[name="content"]')]
      .filter(n => n.getClientRects().length && !n.disabled && !n.readOnly);
    if (areas.length !== 1) return;
    field = areas[0];
    const form = field.closest('.chat-form');
    const attach = form?.querySelector('.chat-form-attach');
    const send = form?.querySelector('.chat-form-btn');
    if (!form || (!attach && !send)) { field = null; return; }
    picker = make('span');
    picker.className = 'fpm-reply-picker';
    const root = picker.attachShadow({mode:'closed'});
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    root.adoptedStyleSheets = [sheet];
    const trigger = make('button');
    trigger.type = 'button'; trigger.className = 'trigger';
    trigger.title = 'Быстрые ответы'; trigger.setAttribute('aria-label','Быстрые ответы');
    trigger.setAttribute('aria-expanded','false');
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('aria-hidden','true');
    const path = document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d','M4 4h16v12H9l-5 4z M8 8h8 M8 12h5'); svg.append(path); trigger.append(svg);
    const popup = make('div'); popup.className = 'popup'; popup.hidden = true; popup.setAttribute('popover','manual');
    popup.setAttribute('role','dialog'); popup.setAttribute('aria-label','Быстрые ответы');
    const title = make('h3','Быстрые ответы');
    const search = make('input'); search.type = 'search'; search.placeholder = 'Найти ответ';
    search.setAttribute('aria-label','Найти ответ');
    const list = make('div'); list.className = 'list';
    const manage = make('button','Настроить в Manager'); manage.type = 'button'; manage.className = 'manage';
    function hide(focus = false) {
      if (popup.matches(':popover-open')) popup.hidePopover();
      popup.hidden = true; trigger.setAttribute('aria-expanded','false');
      if (focus) trigger.focus();
    }
    function render() {
      list.replaceChildren();
      const query = search.value.trim().toLocaleLowerCase('ru');
      const matches = replies.filter(r => (r.title+' '+r.body).toLocaleLowerCase('ru').includes(query));
      for (const r of matches) {
        const b = make('button'); b.type = 'button'; b.className = 'entry';
        b.append(make('strong',r.title),make('small',r.body));
        b.onclick = e => {
          e.stopPropagation();
          if (!e.isTrusted || !field?.isConnected) return;
          const start = field.selectionStart, end = field.selectionEnd;
          if (field.maxLength >= 0 && field.value.length - (end-start) + r.body.length > field.maxLength) {
            list.prepend(make('p','Ответ превышает лимит поля.')); return;
          }
          field.setRangeText(r.body,start,end,'end');
          field.dispatchEvent(new Event('input',{bubbles:true}));
          hide(); field.focus();
        };
        list.append(b);
      }
      if (!matches.length) { const empty = make('div',query?'Ничего не найдено':'Создайте ответ в Manager'); empty.className='empty'; list.append(empty); }
    }
    // Keep picker interactions away from site shortcuts and form submission.
    root.addEventListener('click', e => e.stopPropagation());
    root.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); hide(true); }
      if (e.key === 'Enter' && e.target === search) e.preventDefault();
    });
    trigger.onclick = e => {
      if (!e.isTrusted) return;
      if (!popup.hidden) { hide(); return; }
      search.value=''; render(); popup.hidden=false;
      popup.showPopover();
      const rect = trigger.getBoundingClientRect(), box = popup.getBoundingClientRect();
      const left = Math.max(8, Math.min(innerWidth-box.width-8, rect.right-box.width));
      const above = rect.top-box.height-8;
      const top = above >= 8 ? above : Math.max(8,Math.min(innerHeight-box.height-8,rect.bottom+8));
      popup.style.left=left+'px'; popup.style.top=top+'px';
      trigger.setAttribute('aria-expanded','true'); search.focus();
    };
    search.oninput = render;
    manage.onclick = e => {
      if (!e.isTrusted) return;
      hide();
      window.dispatchEvent(new CustomEvent('fpm31-open-replies'));
    };
    popup.append(title,search,list,manage); root.append(trigger,popup);
    const target = attach || send;
    target.parentElement.insertBefore(picker,target);
    document.addEventListener('pointerdown', outside, true);
    cleanup = () => document.removeEventListener('pointerdown', outside, true);
    function outside(e) {
      if (!picker || !picker.isConnected) { document.removeEventListener('pointerdown',outside,true); return; }
      if (!e.composedPath().includes(picker)) hide();
    }
  }
  function queue() { clearTimeout(timer); timer = setTimeout(mount,100); }
  function accept(data) {
    replies = FPMConfig.valid('replies',data[prefix+'replies']) ? data[prefix+'replies'] : [];
    enabled = data[prefix+'chatReplies'] !== false;
    remove(); mount();
  }
  chrome.storage.local.get([prefix+'replies',prefix+'chatReplies','v23','v21','settings']).then(data => {
    if (!data[prefix+'replies']) data[prefix+'replies'] = FPMConfig.hydrate(data).state.replies;
    accept(data);
  }).catch(() => {});
  chrome.storage.onChanged.addListener((changes,area) => {
    if (area !== 'local') return;
    if (changes[prefix+'replies']) {
      const v = changes[prefix+'replies'].newValue;
      if (FPMConfig.valid('replies',v)) replies=v;
    }
    if (changes[prefix+'chatReplies']) { enabled=changes[prefix+'chatReplies'].newValue !== false; remove(); mount(); }
    if (changes[prefix+'replies']) { remove(); mount(); }
  });
  function watch() {
    mount();
    observer ??= new MutationObserver(records => {
      if (picker?.isConnected && field?.isConnected) return;
      if (records.some(r => [...r.addedNodes,...r.removedNodes].some(n =>
        n.nodeType === 1 && (n.matches('.chat-form,.chat-form-input,textarea') || n.querySelector('.chat-form,.chat-form-input,textarea'))))) queue();
    });
    observer.observe(document.body,{childList:true,subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',watch,{once:true});
  else watch();
  window.addEventListener('pagehide',() => { observer?.disconnect(); clearTimeout(timer); remove(); });
  window.addEventListener('pageshow',e => { if(e.persisted) watch(); });
})();
