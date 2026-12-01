const navigation = [
  ['chat', '聊一聊', 'chat'], ['mood', '心情记录', 'leaf'], ['care', '关怀与安全', 'shield'], ['me', '我的', 'user'],
];
const moodChoices = ['还不错', '一般', '有点累'];
const account = () => read().studentProfile?.name || '林同学';
const timestamp = () => new Date().toISOString();

function studentLogin() {
  const recover = location.hash === '#recover';
  const register = location.hash === '#register';
  app.innerHTML = `<div class="auth">
    <div class="auth-cover">${brand('学生端')}<h1>给自己留一点空间。</h1><p>聊聊近况，记录心情，需要时找到关怀与支持。</p></div>
    <main id="main" class="auth-form" tabindex="-1">
      <h2>${recover ? '找回密码' : register ? '注册学生账号' : '学生登录'}</h2>
      <p>${recover ? '填写注册手机号，查看密码找回流程。' : '本地预览请使用占位信息。'}</p>
      <form class="stack form" data-form="${recover ? 'recover' : register ? 'register' : 'login'}">
        ${field('account', '手机号', '', { type: 'tel', autocomplete: 'username' })}
        ${register ? field('name', '姓名') + field('college', '学院') : ''}
        ${recover ? '' : field('password', '密码', '', { type: 'password', autocomplete: register ? 'new-password' : 'current-password' })}
        <button class="button primary" type="submit">${recover ? '继续' : register ? '注册并登录' : '登录'}</button>
      </form>
      <div class="action-row">${recover || register ? '<a class="section-link" href="#chat">返回登录</a>' : '<a class="section-link" href="#recover">忘记密码？</a><a class="section-link" href="#register">注册学生账号</a>'}</div>
    </main>
  </div>`;
}

function composer() {
  return `<form class="composer" data-form="chat">
    <label class="field"><span class="sr-only">想说的话</span><input name="message" required maxlength="600" placeholder="今天有什么想说的？" autocomplete="off"></label>
    <button class="button primary" type="submit">${icon('send')} 发送</button>
  </form>`;
}

function moodCard() {
  const current = (read().moods || []).find(item => item.day === new Date().toDateString());
  const buttons = moodChoices.map((mood, index) => `<button class="button secondary" type="button" data-action="mood:${index}" aria-pressed="${current?.mood === mood}">${mood}</button>`).join('');
  return card('今天感觉怎么样？', `<p>${current ? `今天已记录「${current.mood}」。` : '选一个最接近此刻的感受。'} </p><div class="action-row">${buttons}</div>`, 'warm');
}

function chatPage() {
  const messages = read().messages || [];
  const dialogue = messages.length ? `<div class="card chat-card"><h2>对话记录</h2>
    <p class="muted">本地对话，AI 服务接入后可回复。</p>
    <div class="chat-log" aria-label="对话记录">${messages.map(message => `<p class="message mine">${escapeHtml(message)}</p>`).join('')}</div>
    ${composer()}</div>` : `<section class="hero">
      <span class="feature-icon">${icon('chat', 23)}</span>
      <h2>想说什么，<br>都可以慢慢来。</h2>
      <p>在这里写写此刻的感受。分享给辅导员前，由你亲自确认。</p>
      ${composer()}
      <div class="action-row">${button('说说最近的压力', 'prompt:最近我觉得有些压力，因为')}${button('记下一个瞬间', 'prompt:今天让我印象最深的是')}</div>
    </section>`;
  return heading(`${escapeHtml(account())}，你好`, '今天也可以按自己的节奏来。')
    + `<div class="home-grid">${dialogue}<div class="stack">${moodCard()}
      ${card('关怀与安全', '<p>联系辅导员、查看求助进度或使用安全工具。</p><a class="section-link" href="#care">' + icon('shield') + '打开关怀与安全' + icon('arrow') + '</a>')}
      </div></div>`;
}

function moodPage() {
  const entries = read().moods || [];
  const recent = entries.filter(item => Date.now() - new Date(item.when).getTime() < 7 * 86400000);
  return heading('心情记录', '用自己的词回看一周的感受。')
    + `<div class="home-grid"><div class="stack">${moodCard()}
      ${card('近七天', recent.length ? `<ul class="list">${recent.map(item => `<li class="row"><b>${item.mood}</b><time>${dateText(item.when, { month: 'long', day: 'numeric' })}</time></li>`).join('')}</ul>` : empty('最近还没有心情记录。'))}
      </div><div class="stack">
      ${card('我的近况', '<p>花一点时间回顾休息、压力和支持。</p>' + button('填写近况问卷', 'survey') + '<p>' + (read().survey ? '上次填写于 ' + dateText(read().survey.when) : '你可以在设置中开启问卷提醒。') + '</p>')}
      ${card('放松一下', '<p>留一分钟舒展身体，给自己一点休息时间。</p>' + button('打开一分钟休息', 'rest'), 'soft')}
      </div></div>`;
}

function carePage() {
  const state = read();
  const orders = (state.orders || []).filter(order => order.origin === 'student');
  return heading('关怀与安全', '按需要分享近况、查看跟进或使用安全工具。')
    + `<div class="home-grid"><div class="stack">
      ${card('求助进度', '<p>只有经你确认分享的内容才会出现在教师端。两端需在同一浏览器地址打开。</p>'
        + (orders.length ? `<ul class="list">${orders.map(order => `<li class="row"><div><b>${escapeHtml(order.title)}</b><p>${dateText(order.when)}</p></div><div class="row-action">${statusBadge(order.status)}${button('查看进度', 'progress:' + order.id)}</div></li>`).join('')}</ul>` : empty('暂无求助记录。'))
        + button('联系辅导员', 'share', 'primary', 'chat'))}
      ${card('报平安', `<p>${state.checkin ? '上次记录于 ' + dateText(state.checkin) : '需要时主动记录自己的平安状态。'}</p>${button('记录平安', 'checkin', 'secondary', 'check')}`)}
      </div><div class="stack">
      ${card('安全工具', `<div class="stack">${button('紧急求助', 'sos', 'danger', 'bell')}${button('位置与历史轨迹', 'location', 'secondary', 'pin')}${button('安全区域', 'geofence', 'secondary', 'shield')}${button('设备与安全提醒', 'safety', 'secondary', 'bell')}</div>`)}
      </div></div>`;
}

function mePage() {
  const state = read();
  return heading('我的', '管理个人资料、联系人和提醒。')
    + `<div class="grid">
      ${card('个人档案', `<div class="account"><span class="avatar">${escapeHtml(account()[0])}</span><b>${escapeHtml(account())}</b></div>${state.studentProfile?.college ? '<p>' + escapeHtml(state.studentProfile.college) + '</p>' : ''}<div class="action-row">${button('编辑个人资料', 'profile')}${button('退出登录', 'logout')}</div>`)}
      ${card('紧急联系人', `<div class="stack">${(state.contacts || []).length ? `<ul class="list">${state.contacts.map((contact, index) => `<li class="row"><div><b>${escapeHtml(contact.name)}</b><p>${escapeHtml(contact.phone)}</p></div>${button('编辑', 'contact:' + index)}</li>`).join('')}</ul>` : empty('还没有添加紧急联系人。')}${button('添加联系人', 'contact:new')}</div>`)}
      ${card('提醒设置', `<label class="checkline"><input id="survey-reminder" type="checkbox" ${state.reminder ? 'checked' : ''}>开启近况问卷提醒</label>
        <label class="checkline"><input id="quiet-reminder" type="checkbox" ${state.quietReminder ? 'checked' : ''}>开启夜间平安提醒</label>
        <p class="muted">提醒偏好保存在此浏览器。</p>`)}
    </div>`;
}

const pages = { chat: chatPage, mood: moodPage, care: carePage, me: mePage };
function renderStudent() {
  if (!session()) {
    studentLogin();
    return;
  }
  const hash = location.hash.slice(1);
  const active = Object.hasOwn(pages, hash) ? hash : 'chat';
  layout({ context: '学生端', active, desktop: navigation, account: account(), content: pages[active]() });
  const log = document.querySelector('.chat-log');
  if (log) log.scrollTop = log.scrollHeight;
}

function studentAction(key) {
  const state = read();
  const [action, arg] = key.split(':');
  switch (action) {
    case 'mood': {
      const day = new Date().toDateString();
      update(data => { data.moods = [{ day, mood: moodChoices[Number(arg)], when: timestamp() }, ...(data.moods || []).filter(item => item.day !== day)]; });
      renderStudent();
      document.querySelector(`[data-action="mood:${arg}"]`)?.focus();
      notify('心情已记录');
      break;
    }
    case 'prompt': {
      const input = document.querySelector('[name="message"]');
      input.value = arg;
      input.focus();
      break;
    }
    case 'share':
      formDialog('联系辅导员', 'share', '<p>确认后，所填内容会出现在教师端的关怀工单中。</p>'
        + textArea('message', '你愿意分享的内容')
        + '<label class="checkline"><input type="checkbox" required>我同意向辅导员分享以上内容</label>', '提交关怀请求');
      break;
    case 'progress': {
      const order = state.orders?.find(item => item.id === arg);
      if (order) openDialog('求助进度', `<div class="stack"><p>${statusBadge(order.status)}</p><p>${escapeHtml(order.message)}</p>
        <ul class="list">${order.history.map(event => `<li class="row"><div><b>${escapeHtml(event.status)}</b><p>${escapeHtml(event.summary || '')}</p></div><time>${dateText(event.when)}</time></li>`).join('')}</ul></div>`);
      break;
    }
    case 'checkin':
      openDialog('报平安', '<p>在此浏览器记录本次报平安。发送通知需要连接正式服务。</p>' + button('确认记录', 'save-checkin', 'primary'));
      break;
    case 'save-checkin':
      update(data => { data.checkin = timestamp(); });
      dialog.close();
      renderStudent();
      notify('已记录平安');
      break;
    case 'sos':
      openDialog('紧急求助', '<p>此页面无法发送紧急通知。需要立即帮助时，请使用手机拨打当地紧急电话，或联系你信任的人。</p>'
        + `<ul class="list">${(state.contacts || []).map(contact => `<li class="row"><b>${escapeHtml(contact.name)}</b><a href="tel:${escapeHtml(contact.phone.replace(/[^0-9+]/g, ''))}">${escapeHtml(contact.phone)}</a></li>`).join('')}</ul>`
        + '<a class="section-link" href="#me" data-action="close">管理紧急联系人</a>');
      break;
    case 'location':
      openDialog('位置与历史轨迹', '<p>仅在你点选时请求位置。获得的位置记录保存在此浏览器。</p>'
        + '<ul class="list" id="locations"></ul>' + button('获取当前位置', 'locate', 'secondary', 'pin')
        + '<p id="location-status" role="status"></p>');
      renderLocations();
      break;
    case 'locate':
      getLocation();
      break;
    case 'geofence':
      formDialog('安全区域', 'geofence', '<p>设定常用安全地点和半径。到达提醒需要连接手机应用。</p>'
        + field('area', '安全区域名称', state.area || '')
        + '<label class="field">安全半径（米）<input name="radius" type="number" min="50" max="5000" step="10" value="' + (state.radius || 200) + '" required></label>', '保存安全区域');
      break;
    case 'safety':
      openDialog('设备与安全提醒', '<div class="stack"><p>设备联动、跌倒及失联提醒需要在手机应用内启用。</p><p>夜间平安提醒可在「我的」中设置。</p><a class="section-link" href="#me" data-action="close">打开提醒设置</a></div>');
      break;
    case 'survey':
      formDialog('近况问卷', 'survey',
        field('rest', '这周休息得怎么样？', state.survey?.rest)
        + field('stress', '最近有什么让你感到压力？', state.survey?.stress, { required: false })
        + field('support', '什么支持对你有帮助？', state.survey?.support, { required: false }), '保存近况');
      break;
    case 'rest':
      openDialog('一分钟休息', '<p>把视线从屏幕移开，放松肩膀。你可以按自己的节奏结束。</p><p id="rest-timer" aria-live="off">01:00</p>' + button('开始计时', 'start-rest', 'primary'));
      break;
    case 'start-rest':
      startRest();
      break;
    case 'profile':
      formDialog('编辑个人资料', 'profile', field('name', '昵称', state.studentProfile?.name || account())
        + field('mobile', '手机号码', state.studentProfile?.mobile, { type: 'tel', required: false })
        + field('college', '学院', state.studentProfile?.college, { required: false }), '保存资料');
      break;
    case 'contact': {
      const contact = state.contacts?.[Number(arg)];
      formDialog(contact ? '编辑紧急联系人' : '添加紧急联系人', 'contact:' + arg,
        field('name', '姓名', contact?.name) + field('phone', '联系电话', contact?.phone, { type: 'tel' })
        + (contact ? button('移除联系人', 'remove-contact:' + arg, 'danger') : ''), '保存联系人');
      break;
    }
    case 'remove-contact':
      update(data => { data.contacts.splice(Number(arg), 1); });
      dialog.close();
      renderStudent();
      notify('联系人已移除');
      break;
  }
}

function renderLocations() {
  const container = document.querySelector('#locations');
  if (!container) return;
  const locations = read().locations || [];
  container.innerHTML = locations.map(place => `<li class="row"><div><b>${place.latitude.toFixed(4)}, ${place.longitude.toFixed(4)}</b><p>${dateText(place.when)}</p></div></li>`).join('');
}

function getLocation() {
  const status = document.querySelector('#location-status');
  if (!navigator.geolocation) {
    status.textContent = '此浏览器无法获取位置。';
    return;
  }
  status.textContent = '正在请求定位权限…';
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    update(data => { data.locations = [{ latitude: coords.latitude, longitude: coords.longitude, when: timestamp() }, ...(data.locations || [])].slice(0, 20); });
    status.textContent = '当前位置已记录。';
    renderLocations();
  }, () => { status.textContent = '暂时无法获取位置。请检查浏览器的定位权限。'; }, { timeout: 8000 });
}

function startRest() {
  const display = document.querySelector('#rest-timer');
  const control = document.querySelector('[data-action="start-rest"]');
  const until = Date.now() + 60000;
  control.disabled = true;
  const timer = setInterval(() => {
    const seconds = Math.max(0, Math.ceil((until - Date.now()) / 1000));
    if (seconds === 0 || !dialog.open || !display.isConnected) clearInterval(timer);
    display.textContent = seconds ? `00:${String(seconds).padStart(2, '0')}` : '休息结束。';
    if (seconds === 0) control.disabled = false;
  }, 200);
}

function studentSubmit(key, values, form) {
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
    case 'register':
      update(data => { data.studentProfile = { name: values.name.trim(), mobile: values.account.trim(), college: values.college.trim() }; });
      session('student');
      go('chat', renderStudent);
      return;
    case 'login':
      session('student');
      go('chat', renderStudent);
      return;
    case 'recover':
      openDialog('找回密码', '<p>密码找回需要校园认证服务。请通过学校提供的渠道重置密码。</p>' + button('知道了', 'close'));
      return;
    case 'chat':
      update(data => { data.messages = [...(data.messages || []), values.message.trim()].slice(-60); });
      renderStudent();
      document.querySelector('[name="message"]')?.focus();
      notify('已保存。AI 服务接入后可回复。');
      return;
    case 'share':
      update(data => {
        const order = { id: crypto.randomUUID(), origin: 'student', name: account(), title: '学生主动关怀请求', message: values.message.trim(),
          status: '待处理', when: timestamp(), history: [{ status: '待处理', when: timestamp() }] };
        data.orders = [order, ...(data.orders || [])];
      });
      break;
    case 'survey':
      update(data => { data.survey = { ...values, when: timestamp() }; });
      break;
    case 'profile':
      update(data => { data.studentProfile = values; });
      break;
    case 'contact':
      update(data => {
        data.contacts ||= [];
        if (arg === 'new') data.contacts.push(values);
        else data.contacts[Number(arg)] = values;
      });
      break;
    case 'geofence':
      update(data => { data.area = values.area; data.radius = Number(values.radius); });
      break;
    default:
      return;
  }
  dialog.close();
  renderStudent();
  notify(action === 'share' ? '关怀请求已提交到本地教师端' : '已保存');
}

document.addEventListener('change', ({ target }) => {
  if (target.id === 'survey-reminder' || target.id === 'quiet-reminder') {
    const key = target.id === 'survey-reminder' ? 'reminder' : 'quietReminder';
    update(data => { data[key] = target.checked; });
    notify('提醒偏好已保存');
  }
});
registerHandlers({ render: renderStudent, action: studentAction, submit: studentSubmit });
renderStudent();
