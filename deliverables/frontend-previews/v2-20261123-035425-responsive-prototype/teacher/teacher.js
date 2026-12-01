const roles = {
  counselor: '辅导员', psychologist: '心理咨询师', director: '心理中心负责人', admin: '系统管理员',
};
const accountNames = { counselor: '周老师', psychologist: '顾老师', director: '许老师', admin: '管理员' };
const nav = {
  overview: ['overview', '工作概览', 'grid'], students: ['students', '我的学生', 'users'],
  cases: ['cases', '我的个案', 'users'], orders: ['orders', '关怀工单', 'ticket'], archives: ['archives', '跟进档案', 'clock'],
  submissions: ['submissions', '资料管理', 'book'], reviews: ['reviews', '审核中心', 'shield'],
  knowledge: ['knowledge', '工作知识库', 'book'], staff: ['staff', '工作人员', 'users'],
  audit: ['audit', '审计记录', 'clock'], profile: ['profile', '我的', 'user'], more: ['more', '更多', 'more'],
};
const paths = {
  counselor: ['overview', 'orders', 'students', 'archives', 'submissions', 'knowledge', 'profile'],
  psychologist: ['overview', 'orders', 'cases', 'archives', 'submissions', 'knowledge', 'profile'],
  director: ['overview', 'reviews', 'knowledge', 'profile'],
  admin: ['overview', 'reviews', 'staff', 'knowledge', 'audit', 'profile'],
};
const studentRoster = [
  { name: '沈同学', group: '信息学院', note: '希望了解校内可预约的支持资源。' },
  { name: '许同学', group: '外国语学院', note: '已完成首次联系。' },
  { name: '唐同学', group: '设计学院', note: '近期没有待跟进事项。' },
];
const seedTime = Date.now() - 86400000;
const starterOrders = [
  { id: 'C102', origin: 'staff', name: '沈同学', title: '了解校园支持资源', message: '学生在沟通中表示希望了解校内支持资源。', status: '待处理', when: seedTime,
    history: [{ status: '待处理', when: seedTime }] },
  { id: 'C101', origin: 'staff', name: '许同学', title: '确认后续联系时间', message: '与学生确认方便联系的时段。', status: '跟进中', when: seedTime - 3600000,
    history: [{ status: '待处理', when: seedTime - 3600000 }, { status: '跟进中', when: seedTime, summary: '已约定下一次联系。' }] },
];
const starterResources = [
  { id: 'R101', title: '首次联系记录指引', summary: '先确认学生是否方便沟通，记录约定的后续联系时间。', state: '已发布', author: '中心办公室' },
  { id: 'R102', title: '校内支持资源转介流程', summary: '在得到学生同意后，记录所转介的服务及跟进安排。', state: '待审核', author: '周老师' },
];
const orderStatuses = ['待处理', '跟进中', '已完成'];
const now = () => new Date().toISOString();
const currentRole = () => session();
const staffName = () => read().profiles?.[currentRole()]?.name || accountNames[currentRole()];
const orders = () => {
  const all = read().orders || starterOrders;
  return currentRole() === 'psychologist' ? all.filter(item => item.referred) : all;
};
const resources = () => read().resources || starterResources;
let filter = '全部';
let query = '';

if (!read().orders) update(data => { data.orders = starterOrders; });

function teacherLogin() {
  const mode = location.hash.slice(1);
  const isRegister = mode === 'register';
  const isRecover = mode === 'recover';
  const title = isRegister ? '申请工作人员账号' : isRecover ? '找回密码' : '工作人员登录';
  app.innerHTML = `<div class="auth">
    <div class="auth-cover">${brand('教师端')}<h1>接住关怀，<br>跟进有序。</h1><p>管理学生授权分享的求助、跟进记录和学校工作资料。</p></div>
    <main id="main" class="auth-form" tabindex="-1">
      <h2>${title}</h2><p>${mode === 'register' ? '申请记录保存在本地审核中心。' : isRecover ? '填写工作邮箱，查看密码找回流程。' : '选择预览身份并填写占位账号及密码。'}</p>
      <form class="stack form" data-form="${isRegister || isRecover ? mode : 'login'}">
        ${isRegister ? field('name', '姓名') : ''}
        ${field('email', '工作邮箱', '', { type: 'email', autocomplete: 'username' })}
        ${isRecover || isRegister ? '' : field('password', '密码', '', { type: 'password', autocomplete: 'current-password' })}
        ${isRecover ? '' : `<label class="field">${isRegister ? '申请岗位' : '预览身份'}<select name="role">${Object.entries(roles).map(([id, label]) => `<option value="${id}">${label}</option>`).join('')}</select></label>`}
        <button type="submit" class="button primary">${isRegister ? '提交申请' : isRecover ? '继续' : '登录'}</button>
      </form>
      <div class="action-row">${isRecover || isRegister ? '<a class="section-link" href="#overview">返回登录</a>' : '<a class="section-link" href="#recover">忘记密码？</a><a class="section-link" href="#register">申请工作人员账号</a>'}</div>
    </main>
  </div>`;
}

function orderRow(order) {
  return `<li class="row"><div><h3>${escapeHtml(order.title)}</h3><p>${escapeHtml(order.name)} · ${dateText(order.when)}</p></div><div class="row-action">${statusBadge(order.status)}${button('查看工单', 'order:' + order.id)}</div></li>`;
}

function orderList(items, emptyText) {
  return items.length ? `<ul class="list">${items.map(orderRow).join('')}</ul>` : empty(emptyText);
}

function sectionLink(id, label, glyph) {
  return `<a class="section-link" href="#${id}">${icon(glyph)}${label}${icon('arrow')}</a>`;
}

function overviewPage() {
  const worker = ['counselor', 'psychologist'].includes(currentRole());
  if (!worker) {
    const requests = read().applications || [];
    const reviews = resources().filter(item => item.state === '待审核');
    return heading('工作概览', '查看学校工作事项与待审核资料。')
      + `<div class="grid">
        ${card('待办事项', `<p>${reviews.length} 条资料待审核${currentRole() === 'admin' ? '，' + requests.filter(item => item.state === '待审核').length + ' 条账号申请待审核' : ''}。</p>${sectionLink('reviews', '打开审核中心', 'shield')}`, 'warm')}
        ${card('工作知识库', `<p>查看校内流程与支持资源。</p>${sectionLink('knowledge', '打开知识库', 'book')}`, 'soft')}
      </div>`;
  }
  const all = orders();
  const pending = all.filter(item => item.status !== '已完成');
  return heading('工作概览', '查看待办与最近的学生关怀事项。', button('新建关怀工单', 'new-order', 'primary', 'ticket'))
    + `<div class="stats-grid">${orderStatuses.map((status, index) => `<section class="card ${index < 2 ? ['warm', 'soft'][index] : ''}"><strong class="metric">${all.filter(item => item.status === status).length}</strong><span class="metric-label">${status}</span></section>`).join('')}</div>
      <div class="home-grid">
        ${card('待跟进事项', orderList(pending.slice(0, 5), '当前没有待跟进事项。') + sectionLink('orders', '查看全部工单', 'ticket'))}
        <div class="stack">
          ${card('日常工作', sectionLink(currentRole() === 'psychologist' ? 'cases' : 'students', currentRole() === 'psychologist' ? '查看个案' : '查看学生', 'users')
            + sectionLink('archives', '查看跟进档案', 'clock') + sectionLink('knowledge', '查看工作知识库', 'book'))}
          ${card('学生授权分享', '<p>学生主动提交的文字会进入关怀工单，可通过学生端同步查看公开的跟进进度。</p>', 'soft')}
        </div>
      </div>`;
}

function ordersPage() {
  const tabs = ['全部', ...orderStatuses];
  const items = orders().filter(item => filter === '全部' || item.status === filter);
  return heading(currentRole() === 'psychologist' ? '转介工单' : '关怀工单', '按进度查看、记录跟进或转介。', button('新建关怀工单', 'new-order', 'primary', 'ticket'))
    + card('工单列表', `<div class="filters" aria-label="按进度筛选">${tabs.map((status, index) => `<button type="button" class="button secondary" data-action="filter:${index}" aria-pressed="${filter === status}">${status}</button>`).join('')}</div>`
      + orderList(items, '这个状态下暂时没有工单。'));
}

function peoplePage() {
  const isCase = currentRole() === 'psychologist';
  const people = isCase ? [...new Map(orders().map(item => [item.name, { name: item.name, group: '已转介', note: item.title }])).values()] : studentRoster;
  const visible = people.filter(person => (person.name + ' ' + person.group).includes(query));
  return heading(isCase ? '我的个案' : '我的学生', isCase ? '查看已转介给咨询师的个案。' : '按姓名或院系查找学生。')
    + card(isCase ? '个案列表' : '学生列表', `<form class="composer" data-form="search">${field('query', '姓名或院系', query, { required: false })}<button class="button primary" type="submit">查找</button></form>`
      + (visible.length ? `<ul class="list">${visible.map(person => `<li class="row"><div><h3>${escapeHtml(person.name)}</h3><p>${escapeHtml(person.group)} · ${escapeHtml(person.note)}</p></div>${button('查看记录', 'person:' + people.indexOf(person))}</li>`).join('')}</ul>` : empty('暂时没有符合条件的记录。')));
}

function archivesPage() {
  return heading('跟进档案', '查看已完成的关怀工单及处置记录。') + card('归档记录', orderList(orders().filter(order => order.status === '已完成'), '尚无已完成的工单。'));
}

function resourcePage(mode) {
  const options = {
    submissions: ['资料管理', '提交资料并跟踪审核进度。', resources().filter(item => item.author === staffName()), button('提交资料', 'new-resource', 'primary', 'book')],
    knowledge: ['工作知识库', '查看校内工作资料与支持流程。', resources().filter(item => item.state === '已发布' || (currentRole() === 'admin' && item.author === staffName())), currentRole() === 'admin' ? button('新增资料', 'new-resource', 'primary', 'book') : ''],
    reviews: ['审核中心', '查看待审核的资料与账号。', resources().filter(item => item.state === '待审核'), ''],
  };
  const [title, subtitle, items, command] = options[mode];
  const rows = items.map(item => `<li class="row"><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.author)} · ${escapeHtml(item.state)}</p></div>${button('查看资料', 'resource:' + item.id)}</li>`).join('');
  return heading(title, subtitle, command) + card(mode === 'reviews' ? '待审核资料' : '资料列表', rows ? '<ul class="list">' + rows + '</ul>' : empty('暂无资料。'))
    + (mode === 'reviews' && currentRole() === 'admin' ? applicationsCard() : '');
}

function applicationsCard() {
  const items = read().applications || [];
  const rows = items.map(item => `<li class="row"><div><h3>${escapeHtml(item.name)}</h3><p>${roles[item.role]} · ${escapeHtml(item.email)} · ${escapeHtml(item.state)}</p></div>
    ${item.state === '待审核' ? button('审核申请', 'application:' + item.id) : ''}</li>`).join('');
  return card('账号申请', rows ? '<ul class="list">' + rows + '</ul>' : empty('暂无账号申请。'));
}

function staffPage() {
  const people = read().staff || [];
  return heading('工作人员', '查看已通过审核的人员与账号状态。')
    + card('工作人员列表', people.length ? `<ul class="list">${people.map(item => `<li class="row"><div><h3>${escapeHtml(item.name)}</h3><p>${roles[item.role]} · ${item.disabled ? '已停用' : '已启用'}</p></div>${button(item.disabled ? '启用' : '停用', 'staff:' + item.id)}</li>`).join('')}</ul>` : empty('暂无已通过审核的新账号。'));
}

function auditPage() {
  const events = read().audit || [];
  return heading('审计记录', '查看此浏览器中的工作台操作。')
    + card('最近操作', events.length ? `<ul class="list">${events.map(event => `<li class="row"><div><b>${escapeHtml(event.text)}</b><p>${escapeHtml(event.by)}</p></div><time>${dateText(event.when)}</time></li>`).join('')}</ul>` : empty('暂无操作记录。'));
}

function profilePage() {
  const profile = read().profiles?.[currentRole()] || {};
  return heading('我的', '管理个人资料和登录设置。')
    + `<div class="grid">${card('个人资料', `<form class="stack form" data-form="profile">
      ${field('name', '姓名', staffName())}${field('department', '院系或单位', profile.department, { required: false })}
      ${field('phone', '工作电话', profile.phone, { type: 'tel', required: false })}
      <button type="submit" class="button primary">保存资料</button></form>`)}
      ${card('账户设置', `<div class="action-row">${button('修改密码', 'password')}${button('退出登录', 'logout')}</div>`)}
    </div>`;
}

function morePage() {
  return heading('更多', '打开其他工作页面。') + card('工作入口',
    paths[currentRole()].slice(3).map(id => sectionLink(...nav[id])).join(''));
}

const pages = { overview: overviewPage, orders: ordersPage, students: peoplePage, cases: peoplePage, archives: archivesPage,
  submissions: () => resourcePage('submissions'), reviews: () => resourcePage('reviews'), knowledge: () => resourcePage('knowledge'),
  profile: profilePage, more: morePage, staff: staffPage, audit: auditPage };

function renderTeacher() {
  const current = currentRole();
  if (!paths[current]) {
    teacherLogin();
    return;
  }
  const ids = paths[current];
  const page = location.hash.slice(1);
  const active = ids.includes(page) || page === 'more' ? page : 'overview';
  const mobile = ids.length > 4 ? [...ids.slice(0, 3), 'more'] : ids;
  layout({ context: roles[current] + '工作台', active, desktop: ids.map(id => nav[id]),
    mobile: mobile.map(id => nav[id]), account: staffName(), content: pages[active]() });
  if (ids.includes(active) && !mobile.includes(active)) document.querySelector('.bottom-nav a[href="#more"]')?.setAttribute('aria-current', 'page');
}

function orderDialog(order) {
  const statuses = orderStatuses.map(status => `<option ${status === order.status ? 'selected' : ''}>${status}</option>`).join('');
  const notes = order.history.map(event => `<li class="row"><div><h3>${escapeHtml(event.status)}</h3><p>${escapeHtml(event.summary || '状态已更新')}</p>
    ${event.internal ? `<p><b>内部记录</b> ${escapeHtml(event.internal)}</p>` : ''}</div><time>${dateText(event.when)}</time></li>`).join('');
  formDialog('工单详情', 'order:' + order.id,
    `<div class="stack"><h3>${escapeHtml(order.title)}</h3><p>${escapeHtml(order.name)} · ${statusBadge(order.status)}</p><p>${escapeHtml(order.message)}</p>
      <ul class="list">${notes}</ul></div><label class="field">处理进度<select name="status">${statuses}</select></label>`
      + textArea('summary', '学生可见的进度说明', '', false)
      + textArea('internal', '仅教师端可见的内部记录', '', false)
      + (currentRole() === 'counselor' ? `<label class="checkline"><input type="checkbox" name="refer" ${order.referred ? 'checked disabled' : ''}>转介给心理咨询师</label>` : ''), '保存进度');
}

function resourceForm(item) {
  formDialog(item ? '编辑工作资料' : '新增工作资料', 'save-resource:' + (item?.id || 'new'),
    field('title', '资料名称', item?.title)
    + field('category', '资料分类', item?.category)
    + textArea('summary', '资料说明', item?.summary)
    + '<label class="field">附件（可选，最大 256 KB）<input name="attachment" type="file" accept=".pdf,.doc,.docx,.txt"></label>'
    + '<p class="muted" id="resource-error" role="alert"></p>', '保存草稿');
}

function teacherAction(key) {
  const [action, arg] = key.split(':');
  switch (action) {
    case 'filter':
      filter = ['全部', ...orderStatuses][Number(arg)];
      renderTeacher();
      document.querySelector(`[data-action="filter:${arg}"]`)?.focus();
      break;
    case 'order': {
      const order = orders().find(item => item.id === arg);
      if (order) orderDialog(order);
      break;
    }
    case 'new-order':
      formDialog('新建关怀工单', 'new-order', field('name', '学生姓名') + field('title', '工单标题') + textArea('message', '联系事由'), '创建工单');
      break;
    case 'person': {
      const isCase = currentRole() === 'psychologist';
      const person = isCase ? [...new Set(orders().map(item => item.name))][Number(arg)] : studentRoster[Number(arg)]?.name;
      if (person) openDialog('关怀记录', `<p><b>${escapeHtml(person)}</b></p>` + orderList(orders().filter(item => item.name === person), '暂无关联的工单。'));
      break;
    }
    case 'new-resource':
      resourceForm();
      break;
    case 'edit-resource': {
      const item = resources().find(entry => entry.id === arg);
      if (item) resourceForm(item);
      break;
    }
    case 'resource': {
      const resource = resources().find(item => item.id === arg);
      if (resource) {
        const reviewer = ['director', 'admin'].includes(currentRole());
        const draft = ['草稿', '已退回'].includes(resource.state) && resource.author === staffName();
        openDialog('工作资料', `<div class="stack"><h3>${escapeHtml(resource.title)}</h3><p>${escapeHtml(resource.summary)}</p><p class="muted">${escapeHtml(resource.state)}</p>
          ${resource.category ? '<p>分类：' + escapeHtml(resource.category) + '</p>' : ''}
          ${resource.attachment ? button('下载附件', 'download-resource:' + arg) : ''}
          ${draft ? '<div class="action-row">' + button('编辑资料', 'edit-resource:' + arg) + button('提交审核', 'submit-resource:' + arg, 'primary') + '</div>' : ''}
          ${reviewer && resource.state === '待审核' ? '<div class="action-row">' + button('通过并发布', 'publish:' + arg, 'primary') + button('退回修改', 'reject:' + arg) + '</div>' : ''}</div>`);
      }
      break;
    }
    case 'download-resource': {
      const attachment = resources().find(item => item.id === arg)?.attachment;
      if (!attachment) break;
      const link = document.createElement('a');
      link.href = attachment.data;
      link.download = attachment.name;
      link.click();
      break;
    }
    case 'submit-resource':
    case 'publish':
    case 'reject':
      update(data => {
        const next = { 'submit-resource': '待审核', publish: '已发布', reject: '已退回' }[action];
        data.resources = resources().map(item => item.id === arg ? { ...item, state: next } : item);
        audit(data, '更新工作资料状态为' + next);
      });
      finish();
      break;
    case 'application': {
      const item = read().applications?.find(entry => entry.id === arg);
      if (item) openDialog('审核账号申请', `<p>${escapeHtml(item.name)} · ${roles[item.role]} · ${escapeHtml(item.email)}</p><div class="action-row">${button('通过申请', 'approve:' + arg, 'primary')}${button('退回申请', 'deny:' + arg)}</div>`);
      break;
    }
    case 'approve':
    case 'deny':
      update(data => {
        const item = data.applications.find(entry => entry.id === arg);
        item.state = action === 'approve' ? '已通过' : '已退回';
        if (action === 'approve') data.staff = [item, ...(data.staff || [])];
        audit(data, action === 'approve' ? '通过账号申请' : '退回账号申请');
      });
      finish();
      break;
    case 'staff':
      update(data => {
        const item = data.staff.find(entry => entry.id === arg);
        item.disabled = !item.disabled;
        audit(data, item.disabled ? '停用工作人员账号' : '启用工作人员账号');
      });
      finish();
      break;
    case 'password':
      openDialog('修改密码', '<p>修改密码需连接校园认证服务。请通过学校提供的渠道管理账号。</p>' + button('知道了', 'close'));
      break;
  }
}

function audit(data, text) {
  data.audit = [{ text, when: now(), by: staffName() }, ...(data.audit || [])].slice(0, 60);
}

function finish(message = '已保存') {
  if (dialog.open) dialog.close();
  renderTeacher();
  notify(message);
}

async function saveResource(id, values, form) {
  const error = form.querySelector('#resource-error');
  const button = form.querySelector('[type="submit"]');
  const file = values.attachment;
  error.textContent = '';
  if (file.size > 256 * 1024) {
    error.textContent = '附件过大，请选择不超过 256 KB 的文件。';
    return;
  }
  button.disabled = true;
  try {
    let attachment;
    if (file.size) {
      const buffer = new Uint8Array(await file.arrayBuffer());
      let binary = '';
      for (const byte of buffer) binary += String.fromCharCode(byte);
      attachment = { name: file.name, data: 'data:application/octet-stream;base64,' + btoa(binary) };
    }
    const state = read();
    const all = state.resources || starterResources;
    const previous = all.find(item => item.id === id);
    const resource = { ...previous, id: previous?.id || crypto.randomUUID(), title: values.title.trim(),
      summary: values.summary.trim(), category: values.category.trim(), author: staffName(), state: '草稿',
      attachment: attachment || previous?.attachment };
    state.resources = [resource, ...all.filter(item => item.id !== resource.id)];
    audit(state, '保存工作资料草稿');
    localStorage.setItem(storageKey, JSON.stringify(state));
    finish('草稿已保存');
  } catch {
    error.textContent = '浏览器无法保存资料。请减少附件大小或清理预览数据后重试。';
  } finally {
    button.disabled = false;
  }
}

function teacherSubmit(key, values, form) {
  const [action, arg] = key.split(':');
  for (const [name, value] of Object.entries(values)) {
    const input = form.elements.namedItem(name);
    if (input?.required && typeof value === 'string' && !value.trim()) {
      input.setCustomValidity('请输入有效内容。');
      input.reportValidity();
      input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
      return;
    }
  }
  switch (action) {
    case 'login':
      session(values.role);
      filter = '全部';
      query = '';
      go('overview', renderTeacher);
      return;
    case 'recover':
      openDialog('找回密码', '<p>密码找回需要校园认证服务。请通过学校提供的渠道重置密码。</p>' + button('知道了', 'close'));
      return;
    case 'register':
      update(data => { data.applications = [{ ...values, id: crypto.randomUUID(), state: '待审核' }, ...(data.applications || [])]; });
      go('overview', renderTeacher);
      notify('申请已提交到本地审核中心');
      return;
    case 'search':
      query = values.query.trim();
      renderTeacher();
      document.querySelector('[name="query"]')?.focus();
      return;
    case 'new-order':
      update(data => {
        const order = { id: crypto.randomUUID(), origin: 'staff', name: values.name.trim(), title: values.title.trim(), message: values.message.trim(),
          referred: currentRole() === 'psychologist', status: '待处理', when: now(), history: [{ status: '待处理', when: now() }] };
        data.orders = [order, ...(data.orders || starterOrders)];
        audit(data, '创建关怀工单');
      });
      break;
    case 'order':
      update(data => {
        const order = (data.orders ||= starterOrders).find(item => item.id === arg);
        order.status = values.status;
        if (values.refer) order.referred = true;
        order.history.push({ status: values.status, summary: values.summary.trim(), internal: values.internal.trim(), when: now() });
        audit(data, '更新关怀工单进度');
      });
      break;
    case 'save-resource':
      void saveResource(arg, values, form);
      return;
    case 'profile':
      update(data => {
        data.profiles ||= {};
        data.profiles[currentRole()] = { ...values, name: values.name.trim() };
      });
      break;
    default:
      return;
  }
  finish();
}

registerHandlers({ render: renderTeacher, action: teacherAction, submit: teacherSubmit });
renderTeacher();
