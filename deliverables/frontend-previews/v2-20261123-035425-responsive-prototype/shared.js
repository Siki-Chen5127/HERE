const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const role = document.body.dataset.app;
const storageKey = 'here-preview-v2';
let fallback;
const icons = {
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-8.7 8.2 9.2 9.2 0 0 1-3.5-.7L3 21l1.9-5.2a7.9 7.9 0 0 1-1.5-4.3 8.8 8.8 0 0 1 17.6 0Z"/><path d="M8 12h8"/>',
  leaf: '<path d="M20.7 3.3c.5 5.6-1.7 12-7.6 13.4a6 6 0 0 1-7.4-6C6.2 5.1 13 3.1 20.7 3.3ZM3.5 21c3-6 6.2-8.8 12.1-12.3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m2-17a3 3 0 0 1 0 6m4 11v-2a5 5 0 0 0-3-4.6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  send: '<path d="m3 11 18-8-8 18-2.5-7.5L3 11Zm8 2 5-5"/>',
  shield: '<path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9m4 12a2 2 0 0 0 4 0"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M12 5v16m0-16C8 2 4 3 2 4v15c4-2 7-1 10 2 3-3 6-4 10-2V4c-2-1-6-2-10 1Z"/>',
  ticket: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 9h8m-8 4h8m-8 4h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

function icon(name, size = 19) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, mark => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[mark]);
}

function read() {
  if (fallback) return fallback;
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    fallback = {};
    return fallback;
  }
}

function update(change) {
  const state = read();
  change(state);
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    fallback = state;
  }
  return state;
}

function session(value) {
  const key = `${storageKey}:${role}`;
  if (value === undefined) return sessionStorage.getItem(key);
  if (value === null) sessionStorage.removeItem(key);
  else sessionStorage.setItem(key, value);
  return value;
}

function brand(context) {
  return `<div class="brand"><span class="brand-mark">${icon('leaf', 23)}</span><span><b>HERE</b><small>${context}</small></span></div>`;
}

function link(id, label, glyph, active) {
  return `<a href="#${id}" class="nav-link" ${active === id ? 'aria-current="page"' : ''}>${icon(glyph)}<span>${label}</span></a>`;
}

function layout({ context, active, desktop, mobile = desktop, account, content }) {
  app.innerHTML = `<div class="shell">
    <aside class="sidebar">${brand(context)}<nav aria-label="主导航">${desktop.map(item => link(...item, active)).join('')}</nav>
      <div class="sidebar-foot"><div class="account"><span class="avatar">${escapeHtml(account.charAt(0))}</span><b>${escapeHtml(account)}</b></div><button class="plain" data-action="logout">退出登录</button></div>
    </aside>
    <header class="mobile-header">${brand(context)}<span class="avatar" aria-label="${escapeHtml(account)}">${escapeHtml(account.charAt(0))}</span></header>
    <main id="main" tabindex="-1">${content}</main>
    <nav class="bottom-nav" aria-label="移动端主导航">${mobile.map(item => link(...item, active)).join('')}</nav>
  </div>`;
}

function heading(title, description = '', action = '') {
  return `<header class="page-head"><div><h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</div>${action}</header>`;
}

function button(text, action, style = 'secondary', glyph = '') {
  return `<button type="button" class="button ${style}" data-action="${action}">${glyph ? icon(glyph) : ''}${text}</button>`;
}

function card(title, body, className = '') {
  return `<section class="card ${className}"><h2>${title}</h2>${body}</section>`;
}

function empty(text) {
  return `<p class="empty">${text}</p>`;
}

function field(name, label, value = '', { type = 'text', required = true, autocomplete = '' } = {}) {
  return `<label class="field">${label}<input type="${type}" name="${name}" value="${escapeHtml(value)}" ${required ? 'required' : ''} ${autocomplete ? `autocomplete="${autocomplete}"` : ''}></label>`;
}

function textArea(name, label, value = '', required = true) {
  return `<label class="field">${label}<textarea name="${name}" rows="3" maxlength="1200" ${required ? 'required' : ''}>${escapeHtml(value)}</textarea></label>`;
}

function openDialog(title, body) {
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button class="icon-button" type="button" data-action="close" aria-label="关闭">${icon('close')}</button></div>${body}`;
  if (!dialog.open) dialog.showModal();
}

function formDialog(title, key, fields, submit) {
  openDialog(title, `<form class="stack form" data-form="${key}">${fields}<button class="button primary" type="submit">${submit}</button></form>`);
}

let toastTimer;
function notify(message) {
  const toast = document.querySelector('.toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3700);
}

function registerHandlers({ render, action, submit }) {
  document.addEventListener('click', event => {
    if (event.target.closest('.skip')) {
      event.preventDefault();
      document.querySelector('#main')?.focus();
      return;
    }
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const key = target.dataset.action;
    if (key === 'close') {
      dialog.close();
      return;
    }
    if (key === 'logout') {
      openDialog('退出登录', `<p>退出后将返回登录页。</p>${button('退出登录', 'confirm-logout', 'primary')}`);
      return;
    }
    if (key === 'confirm-logout') {
      session(null);
      dialog.close();
      render();
      return;
    }
    action(key, target);
  });
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!form.dataset.form) return;
    event.preventDefault();
    submit(form.dataset.form, Object.fromEntries(new FormData(form)), form);
  });
  window.addEventListener('hashchange', () => {
    render();
    document.querySelector('#main')?.focus();
    window.scrollTo(0, 0);
  });
  window.addEventListener('storage', event => {
    if (event.key !== storageKey || dialog.open || document.activeElement?.matches('input, textarea, select')) return;
    render();
  });
}

function go(page, render) {
  if (location.hash === `#${page}`) {
    render();
    return;
  }
  location.hash = page;
}

function dateText(when, options = { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) {
  return new Intl.DateTimeFormat('zh-CN', options).format(new Date(when));
}

function statusBadge(status) {
  const color = { '待处理': 'yellow', '跟进中': 'green', '已完成': 'neutral' }[status] || 'neutral';
  return `<span class="badge ${color}">${escapeHtml(status)}</span>`;
}
