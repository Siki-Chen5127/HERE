const moodLabels = {
  good: "还不错",
  okay: "一般",
  tired: "有点累",
};

const moodScores = {
  good: 3,
  okay: 2,
  tired: 1,
};

const weekdayNames = ["日", "一", "二", "三", "四", "五", "六"];

const icons = {
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10Z"/><path d="M9 22v-6h6v6"/>',
  chart: '<path d="M4 20V11m6 9V4m6 16v-7m4 7H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1.8A5.2 5.2 0 0 1 9.2 14h5.6a5.2 5.2 0 0 1 5.2 5.2V21"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-8.7 8.2 9.2 9.2 0 0 1-3.5-.7L3 21l1.9-5.2a7.9 7.9 0 0 1-1.5-4.3 8.8 8.8 0 1 1 17.6 0Z"/><path d="M8 12h8"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  shield: '<path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
  arrowRight: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9m4 12a2 2 0 0 0 4 0"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  sparkle: '<path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3Zm7 10 .8 2.2L22 16l-2.2.8L19 19l-.8-2.2L16 16l2.2-.8L19 13Z"/>',
  moon: '<path d="M20.4 14.2A8.5 8.5 0 0 1 9.8 3.6 8.5 8.5 0 1 0 20.4 14.2Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  send: '<path d="m3 11 18-8-8 18-2.5-7.5L3 11Zm8 2 5-5"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5Zm0 15A2.5 2.5 0 0 1 6.5 17H20"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m2-17a3 3 0 0 1 0 6m4 11v-2a5 5 0 0 0-3-4.6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.7"/><path d="M20 4v7h-7"/>',
  share: '<path d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5h14v-5"/>',
  alert: '<path d="M12 9v4m0 4h.01M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m-9 0 1 15h8l1-15M10 11v6m4-6v6"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  leaf: '<path d="M20.5 3.5c.5 5.5-1.8 11.9-7.5 13.2a6 6 0 0 1-7.3-6C6.1 5.2 12.8 3.3 20.5 3.5Z"/><path d="M3.5 21c3-6 6.2-8.8 12-12.2"/>',
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sparkle}</svg>`;
}

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatTime(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function homeDateLabel() {
  const date = new Date();
  return `${formatShortDate(date)} · 周${weekdayNames[date.getDay()]}`;
}

function macDateLabel() {
  const date = new Date();
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function buildWeek() {
  const values = [1, 2, 3, 1, 2, 3, 2];
  return values.map((value, index) => {
    const date = new Date();
    date.setDate(date.getDate() - 6 + index);
    return {
      label: index === 6 ? "今天" : weekdayNames[date.getDay()],
      value,
      date,
      today: index === 6,
    };
  });
}

const demoNow = new Date();
let campusLookupToken = 0;

const state = {
  view: "home",
  previousView: "home",
  supportTab: "request",
  mood: "okay",
  week: buildWeek(),
  location: {
    status: "requesting",
    title: "正在确认你的位置",
    detail: "浏览器会立即请求定位权限。",
    statusText: "正在请求定位…",
    coords: null,
    mapCoords: null,
    accuracy: null,
  },
  messages: [
    {
      role: "assistant",
      content: "你好，我是 HERE。今天不必把一切都整理好，我们可以从一件小事开始。",
    },
    {
      role: "user",
      content: "最近作业堆在一起，晚上总睡不好。",
    },
    {
      role: "assistant",
      content: "听起来你这周一直绷着。我们先把最担心的一件事说清楚，再看看今晚能做的最小一步。",
    },
  ],
  typing: false,
  chatDraft: "",
  supportMessage: "",
  supportConsent: false,
  supportRequests: [
    {
      id: "HERE-26001",
      title: "最近课业安排较满，希望了解校园心理支持服务。",
      status: "跟进中",
      date: "11月27日",
      currentStep: 3,
      steps: [
        { label: "申请已发起", detail: "11月27日 20:14", state: "done" },
        { label: "已分配辅导员", detail: "11月27日 20:29", state: "done" },
        { label: "教师已接收", detail: "11月28日 09:18", state: "done" },
        { label: "跟进处理", detail: "下一次沟通：今天 16:30", state: "current" },
        { label: "处理完成", detail: "待完成", state: "future" },
      ],
    },
    {
      id: "HERE-25980",
      title: "想了解学校的学习支持资源。",
      status: "已完成",
      date: "11月22日",
      currentStep: 4,
      steps: [
        { label: "申请已发起", detail: "11月21日 18:40", state: "done" },
        { label: "已分配辅导员", detail: "11月21日 18:52", state: "done" },
        { label: "教师已接收", detail: "11月22日 09:06", state: "done" },
        { label: "跟进处理", detail: "11月22日 14:20", state: "done" },
        { label: "处理完成", detail: "已发送学习资源清单", state: "done" },
      ],
    },
  ],
  survey: {
    rest: "这几天睡得有点晚，白天靠咖啡撑着。",
    stress: "课程展示和小组作业挤在一起。",
    support: "想和辅导员确认任务优先级，也想约一次心理咨询。",
    reminder: true,
  },
  consultation: {
    psychologist: "陈老师 · 校心理中心",
    slot: "",
    confirmed: false,
  },
  contacts: [
    { name: "妈妈", phone: "13800000001", relation: "家人" },
    { name: "室友 林晓", phone: "13900000002", relation: "朋友" },
  ],
  profile: {
    name: "林知夏",
    phone: "147****6398",
    studentNumber: "DEMO20260001",
    college: "信息与工程学院",
    className: "信息2601",
    birthday: "2005-09-18",
    gender: "女",
    bloodType: "O型",
    allergy: "青霉素过敏",
    medicalHistory: "哮喘，随身携带吸入剂。",
  },
  journal: [
    "今天把展示稿拆成了三部分，虽然还是很紧张，但至少开始了。",
  ],
  breathing: false,
  breathSeconds: 60,
  statsGenerating: false,
  statsGenerated: false,
  nightCare: true,
  lastCheckin: null,
  modal: null,
  toast: null,
  viewKey: 0,
  renderedView: null,
};

const mobileRoot = document.getElementById("mobile-app");
const desktopRoot = document.getElementById("desktop-app");
const syncPanel = document.getElementById("showcase-sync");
const syncTitle = document.getElementById("sync-title");
const syncCopy = document.getElementById("sync-copy");
const macDate = document.getElementById("mac-date");

let toastTimer;
let chatTimer;
let statsTimer;
let breathTimer;
const revealObservers = [];

function activeTabFor(view) {
  if (view === "stats") return "stats";
  if (["me", "profile", "contacts", "nightcare", "trajectory"].includes(view)) return "me";
  return "home";
}

function railMarkup() {
  const active = activeTabFor(state.view);
  const items = [
    ["home", "此刻", "home"],
    ["stats", "回望", "chart"],
    ["me", "我的", "user"],
  ];
  return `
    <aside class="app-rail">
      <div class="rail-brand">
        <span class="rail-mark">${icon("leaf", 20)}</span>
        <span>
          <strong>HERE</strong>
          <small>学生支持空间</small>
        </span>
      </div>
      <nav class="rail-nav" aria-label="主导航">
        ${items.map(([view, label, glyph]) => `
          <button class="rail-nav-button ${active === view ? "is-active" : ""}" type="button"
            data-action="tab" data-view="${view}">
            ${icon(glyph, 20)}<span>${label}</span>
          </button>
        `).join("")}
      </nav>
      <div class="rail-foot"><i></i><span>两端共享同一份<br>状态与操作结果</span></div>
    </aside>
  `;
}

function mobileNavMarkup() {
  const active = activeTabFor(state.view);
  const items = [
    ["home", "此刻", "home"],
    ["stats", "回望", "chart"],
    ["me", "我的", "user"],
  ];
  return `
    <nav class="mobile-nav" aria-label="移动端主导航">
      ${items.map(([view, label, glyph]) => `
        <button class="mobile-nav-button ${active === view ? "is-active" : ""}" type="button"
          data-action="tab" data-view="${view}">
          ${icon(glyph, 20)}<span>${label}</span>
        </button>
      `).join("")}
    </nav>
  `;
}

function pageHeader({ kicker, title, subtitle = "", action = "", back = true }) {
  return `
    <header class="page-header reveal">
      ${back ? `<button class="back-button" type="button" data-action="back" aria-label="返回">
        ${icon("arrowLeft", 18)}
      </button>` : ""}
      <div class="page-title-wrap">
        <p class="page-kicker">${esc(kicker)}</p>
        <h1 class="page-title">${esc(title)}</h1>
        ${subtitle ? `<p class="page-subtitle">${esc(subtitle)}</p>` : ""}
      </div>
      ${action ? `<div class="page-header-action">${action}</div>` : ""}
    </header>
  `;
}

function amapTileUrls(latitude, longitude, zoom = 16) {
  const scale = 2 ** zoom;
  const x = Math.floor(((longitude + 180) / 360) * scale);
  const latitudeRadians = (latitude * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.asinh(Math.tan(latitudeRadians)) / Math.PI) / 2) * scale,
  );
  return [
    [x - 1, y - 1, 1],
    [x, y - 1, 2],
    [x - 1, y, 3],
    [x, y, 4],
  ].map(([tileX, tileY, subdomain]) =>
    `https://webrd0${subdomain}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x=${tileX}&y=${tileY}&z=${zoom}`,
  );
}

function wgs84ToGcj02(latitude, longitude) {
  const outOfChina =
    longitude < 72.004 || longitude > 137.8347 || latitude < 0.8293 || latitude > 55.8271;
  if (outOfChina) return { latitude, longitude };

  const pi = Math.PI;
  const axis = 6378245;
  const eccentricity = 0.00669342162296594323;
  const transformLatitude = (x, y) => {
    let value =
      -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    value += ((20 * Math.sin(6 * x * pi) + 20 * Math.sin(2 * x * pi)) * 2) / 3;
    value += ((20 * Math.sin(y * pi) + 40 * Math.sin((y / 3) * pi)) * 2) / 3;
    value += ((160 * Math.sin((y / 12) * pi) + 320 * Math.sin((y * pi) / 30)) * 2) / 3;
    return value;
  };
  const transformLongitude = (x, y) => {
    let value =
      300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    value += ((20 * Math.sin(6 * x * pi) + 20 * Math.sin(2 * x * pi)) * 2) / 3;
    value += ((20 * Math.sin(x * pi) + 40 * Math.sin((x / 3) * pi)) * 2) / 3;
    value += ((150 * Math.sin((x / 12) * pi) + 300 * Math.sin((x / 30) * pi)) * 2) / 3;
    return value;
  };

  let latitudeDelta = transformLatitude(longitude - 105, latitude - 35);
  let longitudeDelta = transformLongitude(longitude - 105, latitude - 35);
  const radianLatitude = (latitude / 180) * pi;
  let magic = Math.sin(radianLatitude);
  magic = 1 - eccentricity * magic * magic;
  const squareRootMagic = Math.sqrt(magic);
  latitudeDelta =
    (latitudeDelta * 180) /
    (((axis * (1 - eccentricity)) / (magic * squareRootMagic)) * pi);
  longitudeDelta =
    (longitudeDelta * 180) /
    ((axis / squareRootMagic) * Math.cos(radianLatitude) * pi);
  return {
    latitude: latitude + latitudeDelta,
    longitude: longitude + longitudeDelta,
  };
}

function shortCampusName(name) {
  if (!name) return "";
  const match = String(name).match(/([\u4e00-\u9fa5·]{2,}?(?:大学|学院))/);
  return match ? match[1] : String(name).trim();
}

function formatCampusDistance(distanceMeters) {
  const distance = Number(distanceMeters);
  if (!Number.isFinite(distance)) return "";
  if (distance < 1000) return `${Math.max(10, Math.round(distance / 10) * 10)} 米`;
  return `${(distance / 1000).toFixed(distance < 10000 ? 1 : 0)} 公里`;
}

async function resolveNearbyCampus(mapCenter, accuracy) {
  const token = ++campusLookupToken;
  const accuracyText = `定位精度约 ${Math.max(10, Math.round(accuracy))} 米`;
  const campusEndpoint = window.location.pathname.startsWith(
    "/personal-safety-check-in/student/",
  )
    ? "/personal-safety-check-in/api/v1/amap/campus-context"
    : "/api/amap/campus-context";
  try {
    const response = await fetch(
      `${campusEndpoint}?lat=${encodeURIComponent(mapCenter.latitude)}&lng=${encodeURIComponent(mapCenter.longitude)}`,
      { cache: "no-store", headers: { Accept: "application/json" } },
    );
    if (!response.ok) throw new Error("campus lookup failed");
    const result = await response.json();
    if (token !== campusLookupToken) return;
    const campusName = shortCampusName(result.name);
    if (result.nearCampus && campusName) {
      state.location = {
        ...state.location,
        title: `此刻，你在${campusName}附近`,
        detail: `已覆盖完整校园边界与外围 50 米缓冲区 · ${accuracyText}`,
        statusText: "校园模式 · 校园边界已识别",
        campusName,
        campusStatus: "near",
        campusZone: result.zone || "inside",
      };
    } else if (campusName) {
      const distanceText = formatCampusDistance(result.distanceMeters);
      state.location = {
        ...state.location,
        title: "此刻，你不在校园范围内",
        detail:
          result.source === "aoi" && distanceText
            ? `已识别你当前在${campusName}校园边界外约 ${distanceText} · 校外仍可使用求助与安全功能`
            : `已识别你当前不在${campusName}校园范围内${distanceText ? ` · 最近校园距你约 ${distanceText}` : ""} · 校外仍可使用求助与安全功能`,
        statusText: `校外模式 · ${accuracyText}`,
        campusName,
        campusStatus: "outside",
        campusZone: "outside",
      };
    } else {
      state.location = {
        ...state.location,
        title: "此刻，你不在校园范围内",
        detail: `已完成位置校验 · 当前定位不在校园范围内 · ${accuracyText}`,
        statusText: "校外模式 · 求助与安全功能可用",
        campusName: "",
        campusStatus: "outside",
        campusZone: "outside",
      };
    }
  } catch {
    if (token !== campusLookupToken) return;
    state.location = {
      ...state.location,
      title: "此刻，你不在校园范围内",
      detail: `已完成当前位置校验 · 当前定位不在校园范围内 · ${accuracyText}`,
      statusText: "校外模式 · 求助与安全功能可用",
      campusName: "",
      campusStatus: "outside",
      campusZone: "outside",
    };
  }
  renderAll(false);
  flashSync("定位已更新", state.location.campusStatus === "near" ? "已识别校园周边" : "当前位置已更新");
}

function locationMarkup() {
  const location = state.location;
  const loading = location.status === "requesting";
  const mapCenter =
    location.mapCoords || location.coords || { latitude: 31.2304, longitude: 121.4737 };
  const tiles = amapTileUrls(mapCenter.latitude, mapCenter.longitude);
  return `
    <section class="glass-card location-card location-map-card reveal">
      <div class="amap-surface" aria-label="高德地图位置预览">
        <div class="amap-tiles">
          ${tiles.map((url) => `<img src="${url}" alt="" loading="lazy" referrerpolicy="no-referrer">`).join("")}
        </div>
        <div class="amap-tint"></div>
        <span class="amap-ring"></span>
        <span class="amap-pin">${icon("pin", 19)}</span>
        <span class="amap-brand">高德地图</span>
        <span class="amap-scale">500 m</span>
      </div>
      <div class="location-body">
        <p class="card-kicker">YOUR SAFE CONTEXT · AMAP</p>
        <h3 class="card-title">${esc(location.title)}</h3>
        <p class="card-copy">${esc(location.detail)}</p>
        <span class="location-status ${loading ? "is-loading" : ""}">
          <i></i>${esc(location.statusText)}
        </span>
      </div>
    </section>
  `;
}

function quickActionsMarkup() {
  const rows = [
    ["support", "request", "联系辅导员", "把想说的话交给校内支持团队", "chat"],
    ["support", "consultation", "心理预约", "选择合适的时间，和咨询师聊聊", "calendar"],
    ["support", "progress", "我的求助", "查看已提交请求和公开进度", "heart"],
    ["support", "wellbeing", "近况与休息", "记录一周状态，给自己一分钟", "leaf"],
    ["safety", "", "安全守护", "报平安、紧急求助与夜间关怀", "shield"],
  ];
  return `
    <section class="glass-card reveal">
      <p class="card-kicker">START SOMEWHERE</p>
      <h3 class="card-title">需要一点支持的时候</h3>
      <div class="quick-list">
        ${rows.map(([view, tab, title, copy, glyph]) => `
          <button class="quick-row" type="button"
            ${view === "support" ? `data-action="go-support" data-tab="${tab}"` : `data-action="navigate" data-view="${view}"`}>
            <span class="quick-icon">${icon(glyph, 17)}</span>
            <span class="quick-row-copy"><strong>${title}</strong><small>${copy}</small></span>
            <span class="quick-arrow">${icon("chevronRight", 15)}</span>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function weekCardMarkup() {
  const max = 3;
  const latest = state.supportRequests[0];
  return `
    <section class="glass-card week-card reveal">
      <div class="week-head">
        <div>
          <p class="card-kicker">A GENTLE OVERVIEW</p>
          <h3 class="card-title">这一周，不必用力证明什么</h3>
          <p class="card-copy">给自己的状态留一点被看见的空间</p>
        </div>
        <span class="week-badge">${icon("sparkle", 12)} 已记录 ${state.week.filter((day) => day.value).length} 天</span>
      </div>
      <div class="week-bars" aria-label="最近七天心情">
        ${state.week.map((day) => `
          <div class="week-day ${day.today ? "is-today" : ""}">
            <span class="week-bar" style="height:${18 + (day.value / max) * 58}px"></span>
            <small>${day.label}</small>
          </div>
        `).join("")}
      </div>
      <button class="support-peek" type="button" data-action="go-support" data-tab="progress">
        <span class="support-peek-icon">${icon("heart", 18)}</span>
        <span class="support-peek-copy">
          <strong>${latest ? latest.title : "你还没有提交关怀请求"}</strong>
          <small>${latest ? `${latest.id} · ${latest.status}` : "需要时，可以从联系辅导员开始"}</small>
        </span>
        <span class="status-pill ${latest?.status === "已完成" ? "" : "is-warm"}">${latest?.status || "未提交"}</span>
      </button>
    </section>
  `;
}

function renderHome() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner home-page-inner">
          <div class="home-topline reveal">
            <div>
              <p class="home-date">${esc(homeDateLabel())}</p>
              <h1>${esc(state.profile.name)}，下午好。</h1>
              <p class="home-subline">今天也可以按自己的节奏来。</p>
            </div>
            <div class="top-actions">
              <button class="icon-button has-dot" type="button" data-action="notifications" aria-label="通知">
                ${icon("bell", 19)}
              </button>
              <button class="avatar-button" type="button" data-action="navigate" data-view="me" aria-label="打开我的">
                ${esc(Array.from(state.profile.name)[0])}
              </button>
            </div>
          </div>

          <section class="hero-card reveal">
            <p class="hero-eyebrow">HERE AI COMPANION</p>
            <h2><span class="hero-line">有些话很难对人说，</span><br><em><span class="hero-line">可以先和 HERE 聊聊</span></em></h2>
            <p class="hero-copy">不用急着整理好所有情绪，先从一句没有负担的话开始，我们会陪你慢慢找到下一步</p>
            <div class="hero-actions">
              <button class="hero-chat-button" type="button" data-action="open-chat">
                和 HERE 聊聊 ${icon("arrowRight", 16)}
              </button>
              <button class="ghost-button" type="button" data-action="go-support" data-tab="wellbeing">
                ${icon("leaf", 16)} 一分钟呼吸
              </button>
            </div>
          </section>

          <section class="mood-card reveal">
            <div class="mood-head">
              <div>
                <strong>今天感觉怎么样？</strong>
                <span>不用准确，选一个最接近的就好。</span>
              </div>
              <span class="mood-current">今天已记录：${moodLabels[state.mood]}</span>
            </div>
            <div class="mood-options" role="radiogroup" aria-label="今日心情">
              ${Object.entries(moodLabels).map(([value, label]) => `
                <button class="mood-option ${state.mood === value ? "is-active" : ""}" type="button"
                  data-action="mood" data-mood="${value}" role="radio"
                  aria-checked="${state.mood === value}">
                  ${label}
                </button>
              `).join("")}
            </div>
          </section>

          <div class="home-grid reveal">
            ${quickActionsMarkup()}
            ${locationMarkup()}
          </div>

          ${weekCardMarkup()}
        </div>
      </div>
    </div>
  `;
}

function messageMarkup(message) {
  const isUser = message.role === "user";
  return `
    <div class="message-row ${isUser ? "is-user" : "is-ai"}">
      ${isUser ? "" : `<span class="message-avatar">${icon("leaf", 13)}</span>`}
      <div class="message-bubble">${esc(message.content)}</div>
    </div>
  `;
}

function renderChat() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="chat-view">
        <header class="chat-header">
          <div class="chat-header-row">
            <button class="back-button" type="button" data-action="back" aria-label="返回">
              ${icon("arrowLeft", 18)}
            </button>
            <span class="chat-avatar">${icon("chat", 20)}</span>
            <span class="chat-header-copy">
              <strong>HERE 暖心助手</strong>
              <small>聊聊今天发生的事</small>
            </span>
            <button class="icon-button" type="button" data-action="journal" aria-label="写长篇日记">
              ${icon("book", 18)}
            </button>
          </div>
        </header>

        <div class="chat-thread" id="chat-thread">
          ${state.messages.map(messageMarkup).join("")}
          ${state.typing ? `
            <div class="message-row is-ai">
              <span class="message-avatar">${icon("leaf", 13)}</span>
              <div class="message-bubble typing-bubble"><i></i><i></i><i></i></div>
            </div>
          ` : ""}
        </div>

        <form class="chat-composer" data-form="chat">
          <div class="composer-box">
            <textarea name="message" rows="1" maxlength="2000" data-draft="chatDraft" data-chat-input
              placeholder="有些话如果很难对人说……">${esc(state.chatDraft)}</textarea>
            <button class="composer-action" type="submit" aria-label="发送">
              ${icon("send", 17)}
            </button>
          </div>
          <p class="composer-hint">Enter 发送 · Shift + Enter 换行 · 长文日记仅保存在本机</p>
        </form>
      </div>
    </div>
  `;
}

function timelineMarkup(request) {
  return `
    <div class="timeline">
      ${request.steps.map((step) => `
        <div class="timeline-step ${step.state === "done" ? "is-done" : step.state === "current" ? "is-current" : "is-future"}">
          <span class="timeline-dot">${step.state === "done" ? icon("check", 11) : step.state === "current" ? icon("clock", 11) : ""}</span>
          <span class="timeline-copy"><strong>${step.label}</strong><small>${step.detail}</small></span>
        </div>
      `).join("")}
    </div>
  `;
}

function supportRequestMarkup() {
  return `
    <div class="form-card">
      <h3>告诉辅导员，你希望获得什么支持</h3>
      <p>你的心情记录、近况问卷和 AI 对话不会随这次请求一起发送。</p>
      <form data-form="support-request">
        <label class="field">
          <span class="field-label">你愿意分享的内容</span>
          <textarea name="message" maxlength="1200" data-draft="supportMessage"
            placeholder="可以从最近最困扰你的一件事说起。">${esc(state.supportMessage)}</textarea>
        </label>
        <div class="consent-row">
          <span class="consent-copy">我同意将以上内容发送给辅导员，并知悉只有经我确认的内容会被分享。</span>
          <button class="switch ${state.supportConsent ? "is-on" : ""}" type="button"
            data-action="toggle-consent" aria-label="同意分享" aria-pressed="${state.supportConsent}"></button>
        </div>
        <div class="form-actions">
          <button class="primary-button" type="submit">提交关怀请求 ${icon("arrowRight", 16)}</button>
        </div>
      </form>
    </div>
  `;
}

function supportProgressMarkup() {
  if (!state.supportRequests.length) {
    return `<div class="empty-state"><strong>暂时还没有关怀请求</strong><p>需要时，可以从联系辅导员开始。</p></div>`;
  }
  return `
    <div class="page-inner" style="padding:0;max-width:none">
      ${state.supportRequests.map((request) => `
        <div class="timeline-card" style="margin-bottom:12px">
          <div class="timeline-head">
            <div>
              <strong>${esc(request.title)}</strong>
              <small>${esc(request.id)} · ${esc(request.date)}</small>
            </div>
            <span class="status-pill ${request.status === "已完成" ? "" : "is-warm"}">${esc(request.status)}</span>
          </div>
          ${timelineMarkup(request)}
        </div>
      `).join("")}
      <div class="form-actions">
        <button class="secondary-button" type="button" data-action="support-refresh">
          ${icon("refresh", 16)} 刷新进度
        </button>
      </div>
    </div>
  `;
}

function consultationMarkup() {
  const slots = ["明天 09:00", "明天 14:00", "后天 10:00", "后天 15:00"];
  if (state.consultation.confirmed) {
    return `
      <div class="form-card">
        <span class="status-pill">等待咨询师确认</span>
        <h3 style="margin-top:14px">预约意向已提交</h3>
        <p>${esc(state.consultation.psychologist)} 会确认最终时间。你可以在「我的求助」中继续查看进度。</p>
        <div class="consent-row">
          <span class="consent-copy">预约不适用于紧急情况。如有现实危险，请立即寻求身边可信任人员或本地紧急救助。</span>
        </div>
      </div>
    `;
  }
  return `
    <div class="form-card">
      <p class="card-kicker">A PRIVATE CONVERSATION</p>
      <h3>预约心理咨询</h3>
      <p>${esc(state.consultation.psychologist)} 已为你开放时间。先提交一个意向时段，待咨询师确认。</p>
      <div class="section-heading" style="margin-top:18px;margin-bottom:7px">
        <div><h3 style="font-size:15px">选择方便的时间</h3></div>
        <span>北京时间</span>
      </div>
      <div class="mood-options" style="grid-template-columns:repeat(2,1fr)">
        ${slots.map((slot) => `
          <button class="mood-option ${state.consultation.slot === slot ? "is-active" : ""}" type="button"
            data-action="consult-slot" data-slot="${slot}">${slot}</button>
        `).join("")}
      </div>
      <div class="consent-row">
        <span class="consent-copy">我同意向负责咨询师及有权查看个案的督导人员分享姓名、联系方式和预约时间。</span>
      </div>
      <div class="form-actions">
        <button class="primary-button" type="button" data-action="submit-consultation">提交预约意向 ${icon("arrowRight", 16)}</button>
      </div>
    </div>
  `;
}

function wellbeingMarkup() {
  return `
    <div class="form-card">
      <p class="card-kicker">A SMALL PAUSE</p>
      <h3>给自己一分钟</h3>
      <p>把视线从屏幕移开，放松肩膀。跟着圆环慢慢呼吸，不需要做到完美。</p>
      <div class="breath-orb">
        <span>
          <strong>${state.breathing ? (state.breathSeconds > 30 ? "吸气" : "呼气") : "一分钟呼吸"}</strong>
          <small>${state.breathing ? "跟着自己的节奏" : "准备好就开始"}</small>
        </span>
      </div>
      <p class="breath-timer">${state.breathing ? `00:${String(state.breathSeconds).padStart(2, "0")}` : "01:00"}</p>
      <div class="form-actions" style="justify-content:center">
        <button class="secondary-button" type="button" data-action="breathing">
          ${icon(state.breathing ? "pause" : "play", 16)} ${state.breathing ? "结束这一分钟" : "开始一分钟呼吸"}
        </button>
      </div>
    </div>
    <div class="form-card" style="margin-top:14px">
      <h3>近况问卷</h3>
      <p>写下近况，留给自己回看。只有你确认的内容才会在需要时被分享。</p>
      <form data-form="survey">
        <label class="field">
          <span class="field-label">这周休息得怎么样？</span>
          <textarea name="rest" data-draft="surveyRest" placeholder="例如：这几天睡得有点晚。">${esc(state.survey.rest)}</textarea>
        </label>
        <label class="field">
          <span class="field-label">最近有什么让你感到压力？</span>
          <textarea name="stress" data-draft="surveyStress" placeholder="可以是课程、关系，或说不清的感觉。">${esc(state.survey.stress)}</textarea>
        </label>
        <label class="field">
          <span class="field-label">什么支持对你有帮助？</span>
          <textarea name="support" data-draft="surveySupport" placeholder="例如：想找人确认任务优先级。">${esc(state.survey.support)}</textarea>
        </label>
        <div class="consent-row">
          <span class="consent-copy">打开页面时提醒我填写每周问卷</span>
          <button class="switch ${state.survey.reminder ? "is-on" : ""}" type="button"
            data-action="toggle-reminder" aria-pressed="${state.survey.reminder}"></button>
        </div>
        <div class="form-actions">
          <button class="primary-button" type="submit">保存近况 ${icon("check", 16)}</button>
        </div>
      </form>
    </div>
  `;
}

function renderSupport() {
  const tabs = [
    ["request", "联系辅导员"],
    ["progress", "我的求助"],
    ["consultation", "心理预约"],
    ["wellbeing", "近况与休息"],
  ];
  let content = "";
  if (state.supportTab === "progress") content = supportProgressMarkup();
  else if (state.supportTab === "consultation") content = consultationMarkup();
  else if (state.supportTab === "wellbeing") content = wellbeingMarkup();
  else content = supportRequestMarkup();

  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner">
          ${pageHeader({
            kicker: "CAMPUS CARE",
            title: "校园关怀",
            subtitle: "按自己的需要分享近况、查看跟进，或为自己约一次专业交流。",
          })}
          <div class="pill-tabs" role="tablist" aria-label="关怀功能">
            ${tabs.map(([value, label]) => `
              <button class="pill-tab ${state.supportTab === value ? "is-active" : ""}" type="button"
                data-action="support-tab" data-tab="${value}" role="tab"
                aria-selected="${state.supportTab === value}">${label}</button>
            `).join("")}
          </div>
          ${content}
        </div>
      </div>
    </div>
  `;
}

function moodChartMarkup() {
  const maxValue = 3;
  return `
    <div class="stat-bar-chart" aria-label="七日心情柱状图">
      <div class="stat-bars">
        ${state.week.map((day) => `
          <div class="stat-bar-day ${day.today ? "is-today" : ""}">
            <span class="stat-bar-value">${day.value === 3 ? "好" : day.value === 2 ? "平" : "累"}</span>
            <span class="stat-bar" style="--level:${day.value}"></span>
            <span class="stat-bar-label">${day.label}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderStats(variant = "phone") {
  const moodCount = state.week.filter((day) => day.value).length;
  const summary = state.statsGenerated
    ? "这一周你有几天睡得较晚，但仍在主动求助和安排休息，可以先确认最紧急的两项任务，再把今晚的休息留给自己"
    : "这一周的记录已经准备好了，愿意的话，可以一起回看，不急着得出任何结论";

  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner stats-page-inner">
          ${pageHeader({
            kicker: "A WEEK IN REVIEW",
            title: "回望这一周",
            subtitle: "给自己一点时间，看看这一周过得怎么样。",
            back: false,
          })}
          <div class="metric-grid reveal">
            <div class="metric-card"><strong>${moodCount}/7</strong><span>心情记录</span></div>
            <div class="metric-card"><strong>2</strong><span>本周求助</span></div>
            <div class="metric-card"><strong>3</strong><span>夜间采样</span></div>
          </div>
          <section class="summary-hero reveal">
            <p class="card-kicker">AI WEEKLY REFLECTION</p>
            <h2>${state.statsGenerating ? "正在整理这一周的心情…" : summary}</h2>
            <p>${state.statsGenerated ? "这不是诊断，也不是评分。它只是根据你愿意记录的内容，整理出的一小段回望。" : "仅使用本周心情、近况问卷和求助进度，不发送日记、对话或位置。"}</p>
            <button class="soft-button" type="button" data-action="generate-stats" ${state.statsGenerating ? "disabled" : ""}>
              ${icon("sparkle", 16)} ${state.statsGenerating ? "生成中…" : state.statsGenerated ? "重新生成回顾" : "生成 AI 回顾"}
            </button>
          </section>
          <section class="glass-card chart-card reveal">
            <div class="section-heading" style="margin:0 0 3px">
              <div><p class="card-kicker">SEVEN DAYS</p><h3 class="card-title">七日心情</h3></div>
            </div>
            ${moodChartMarkup()}
          </section>
          <section class="glass-card reveal" style="margin-top:15px">
            <p class="card-kicker">WHAT HELPED</p>
            <h3 class="card-title">这周的支持线索</h3>
            <div class="insight-list">
              <div class="insight-row">
                <span class="insight-index">01</span>
                <span class="insight-copy"><strong>你在状态一般时，也愿意继续记录。</strong><small>这本身就是一种自我观察，而不是必须完成的任务。</small></span>
              </div>
              <div class="insight-row">
                <span class="insight-index">02</span>
                <span class="insight-copy"><strong>课业与睡眠互相影响。</strong><small>今晚可以先只做一件最小的事：把明天的第一项任务写下来。</small></span>
              </div>
              <div class="insight-row">
                <span class="insight-index">03</span>
                <span class="insight-copy"><strong>你已经发出过求助。</strong><small>辅导员已接收请求，下一次沟通安排在今天 16:30。</small></span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;
}

function menuRow({ glyph, title, copy, action, view, tab }) {
  const target = action === "go-support"
    ? `data-action="go-support" data-tab="${tab}"`
    : `data-action="navigate" data-view="${view}"`;
  return `
    <button class="menu-row" type="button" ${target}>
      <span class="menu-row-icon">${icon(glyph, 16)}</span>
      <span class="menu-row-copy"><strong>${title}</strong><small>${copy}</small></span>
      <span class="menu-row-arrow">${icon("chevronRight", 15)}</span>
    </button>
  `;
}

function renderMe() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner me-page-inner">
          ${pageHeader({
            kicker: "YOUR SPACE",
            title: "我的",
            subtitle: "管理你的档案、联系人和安全偏好。",
            back: false,
          })}
          <section class="profile-card reveal">
            <span class="profile-avatar">${esc(Array.from(state.profile.name)[0])}</span>
            <span class="profile-copy">
              <strong>${esc(state.profile.name)}</strong>
              <small>${esc(state.profile.college)}<br>${esc(state.profile.phone)}</small>
              <span class="profile-tags">
                <span class="profile-tag">${esc(state.profile.className)}</span>
              </span>
            </span>
            <button class="icon-button" type="button" data-action="navigate" data-view="profile" aria-label="编辑个人档案">
              ${icon("edit", 17)}
            </button>
          </section>

          <div class="menu-section reveal">
            <p class="menu-section-title">档案与联系人</p>
            <div class="menu-card">
              ${menuRow({ glyph: "user", title: "个人档案", copy: "身份、学院与医疗急救信息", view: "profile" })}
              ${menuRow({ glyph: "users", title: "紧急联系人", copy: "需要时可以快速联系的人", view: "contacts" })}
              ${menuRow({ glyph: "map", title: "历史轨迹记录", copy: "回看最近的安全活动轨迹", view: "trajectory" })}
            </div>
          </div>

          <div class="menu-section reveal">
            <p class="menu-section-title">关怀与安全</p>
            <div class="menu-card">
              ${menuRow({ glyph: "calendar", title: "心理预约", copy: "选择合适的时间，和咨询师聊聊", action: "go-support", tab: "consultation" })}
              ${menuRow({ glyph: "moon", title: "夜间关怀", copy: state.nightCare ? "已开启 · 深夜平安提醒" : "未开启", view: "nightcare" })}
              ${menuRow({ glyph: "shield", title: "安全守护", copy: "报平安、紧急求助与安全演练", view: "safety" })}
            </div>
          </div>

          <div class="menu-section reveal">
            <p class="menu-section-title">数据与隐私</p>
            <div class="menu-card">
              <button class="menu-row" type="button" data-action="privacy">
                <span class="menu-row-icon">${icon("lock", 16)}</span>
                <span class="menu-row-copy"><strong>隐私说明</strong><small>哪些内容会被分享，哪些只留在本机</small></span>
                <span class="menu-row-arrow">${icon("chevronRight", 15)}</span>
              </button>
              <button class="menu-row" type="button" data-action="records">
                <span class="menu-row-icon">${icon("book", 16)}</span>
                <span class="menu-row-copy"><strong>本机记录</strong><small>心情、日记与近况保存在当前浏览器</small></span>
                <span class="menu-row-arrow">${icon("chevronRight", 15)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function profileField(label, name, value, options = {}) {
  return `
    <label class="field">
      <span class="field-label">${label}</span>
      <input name="${name}" value="${esc(value)}" ${options.readonly ? "readonly" : ""} ${options.required ? "required" : ""}>
    </label>
  `;
}

function renderProfile() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner">
          ${pageHeader({
            kicker: "PROFILE",
            title: "个人档案",
            subtitle: "姓名、学院与学号会用于校内支持；生日、性别与医疗资料只留在本机。",
          })}
          <form data-form="profile">
            <section class="form-card reveal">
              <h3>基本信息</h3>
              <div style="display:grid;grid-template-columns:1fr;gap:0">
                ${profileField("真实姓名", "name", state.profile.name, { required: true })}
                ${profileField("所属学院", "college", state.profile.college, { required: true })}
                ${profileField("学号", "studentNumber", state.profile.studentNumber)}
                ${profileField("班级", "className", state.profile.className)}
                ${profileField("手机号码", "phone", state.profile.phone, { readonly: true })}
                ${profileField("生日", "birthday", state.profile.birthday)}
                ${profileField("性别", "gender", state.profile.gender)}
              </div>
            </section>
            <section class="form-card reveal" style="margin-top:14px">
              <p class="card-kicker">EMERGENCY CARD</p>
              <h3>医疗急救卡</h3>
              <p>紧急时刻的关键信息，只保存在当前浏览器。</p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                <label class="field">
                  <span class="field-label">血型</span>
                  <input name="bloodType" value="${esc(state.profile.bloodType)}">
                </label>
                <label class="field">
                  <span class="field-label">药物过敏</span>
                  <input name="allergy" value="${esc(state.profile.allergy)}">
                </label>
              </div>
              <label class="field">
                <span class="field-label">既往病史 / 备注</span>
                <textarea name="medicalHistory">${esc(state.profile.medicalHistory)}</textarea>
              </label>
            </section>
            <div class="form-actions">
              <button class="primary-button" type="submit">保存所有修改 ${icon("check", 16)}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

function contactCardMarkup(contact, index) {
  return `
    <div class="contact-card">
      <span class="contact-avatar">${esc(Array.from(contact.name)[0])}</span>
      <span class="contact-copy">
        <strong>${esc(contact.name)}</strong>
        <small>${esc(contact.relation || "紧急联系人")} · ${esc(contact.phone)}</small>
      </span>
      <span class="contact-actions">
        <button class="mini-icon-button" type="button" data-action="call-contact" data-phone="${esc(contact.phone)}" aria-label="呼叫 ${esc(contact.name)}">
          ${icon("phone", 15)}
        </button>
        <button class="mini-icon-button" type="button" data-action="remove-contact" data-index="${index}" aria-label="移除 ${esc(contact.name)}">
          ${icon("trash", 15)}
        </button>
      </span>
    </div>
  `;
}

function renderContacts() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner">
          ${pageHeader({
            kicker: "SAFE CONNECTIONS",
            title: "紧急联系人",
            subtitle: "在报平安或紧急求助时，可以选择联系这些人。",
            action: `<button class="icon-button" type="button" data-action="add-contact" aria-label="添加联系人">${icon("plus", 18)}</button>`,
          })}
          <div class="contact-list reveal">
            <div class="contact-card">
              <span class="contact-avatar">${icon("shield", 17)}</span>
              <span class="contact-copy"><strong>辖区派出所</strong><small>公共安全 · 110</small></span>
              <span class="contact-actions">
                <button class="mini-icon-button" type="button" data-action="call-public" aria-label="拨打 110">${icon("phone", 15)}</button>
              </span>
            </div>
            ${state.contacts.map(contactCardMarkup).join("")}
          </div>
          <div class="mini-note">所有联系动作都需要你再次确认。</div>
        </div>
      </div>
    </div>
  `;
}

function renderSafety() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner">
          ${pageHeader({
            kicker: "SAFETY",
            title: "安全守护",
            subtitle: "需要立即帮助时，优先联系可信任的人或本地紧急服务。",
          })}
          <section class="safety-hero reveal">
            <p class="card-kicker" style="color:rgba(255,244,235,.6)">IF YOU NEED HELP NOW</p>
            <h2>你的安全，比保持镇定更重要。</h2>
            <p>发起求助后会显示紧急联系方式。普通求助队列不承诺即时响应。</p>
            <button class="sos-button" type="button" data-action="sos">${icon("alert", 20)} 紧急求助</button>
          </section>
          <div class="safety-grid reveal">
            <button class="safety-action" type="button" data-action="checkin">
              <span class="safety-action-icon">${icon("check", 17)}</span>
              <strong>报平安</strong><small>记录一次平安状态</small>
            </button>
            <button class="safety-action" type="button" data-action="share-location">
              <span class="safety-action-icon">${icon("pin", 17)}</span>
              <strong>分享位置</strong><small>位置不会自动发送</small>
            </button>
            <button class="safety-action" type="button" data-action="navigate" data-view="contacts">
              <span class="safety-action-icon">${icon("users", 17)}</span>
              <strong>紧急联系人</strong><small>${state.contacts.length} 位可联系的人</small>
            </button>
            <button class="safety-action" type="button" data-action="navigate" data-view="nightcare">
              <span class="safety-action-icon">${icon("moon", 17)}</span>
              <strong>夜间关怀</strong><small>${state.nightCare ? "已开启" : "未开启"}</small>
            </button>
          </div>
          <div class="menu-section reveal">
            <p class="menu-section-title">安全演练</p>
            <div class="menu-card">
              <button class="menu-row" type="button" data-action="fall-drill">
                <span class="menu-row-icon">${icon("alert", 16)}</span>
                <span class="menu-row-copy"><strong>跌倒应急演练</strong><small>10 秒倒计时，不会发送真实警报</small></span>
                <span class="menu-row-arrow">${icon("chevronRight", 15)}</span>
              </button>
              <button class="menu-row" type="button" data-action="lost-drill">
                <span class="menu-row-icon">${icon("clock", 16)}</span>
                <span class="menu-row-copy"><strong>失联提醒与演练</strong><small>查看未达阈值的状态，或启动一次演练</small></span>
                <span class="menu-row-arrow">${icon("chevronRight", 15)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderNightcare() {
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner">
          ${pageHeader({
            kicker: "NIGHT CARE",
            title: "夜间关怀",
            subtitle: "让深夜里的平安确认更轻一点，也更可靠一点。",
          })}
          <section class="form-card reveal">
            <div class="section-heading" style="margin:0 0 8px">
              <div><p class="card-kicker">QUIET HOURS</p><h3 class="card-title">深夜平安提醒</h3></div>
              <button class="switch ${state.nightCare ? "is-on" : ""}" type="button" data-action="toggle-nightcare" aria-pressed="${state.nightCare}"></button>
            </div>
            <p>开启后，若夜间较长时间没有活动，会先发送温和提醒。只有你在演练或真实求助中确认，才会进入下一步。</p>
            <div class="consent-row">
              <span class="consent-copy">夜间活动记录只用于本机判断，不会自动分享给辅导员。</span>
            </div>
            <div class="form-actions">
              <button class="secondary-button" type="button" data-action="night-drill">${icon("play", 16)} 演练夜间平安提醒</button>
            </div>
          </section>
          <section class="glass-card reveal" style="margin-top:14px">
            <p class="card-kicker">HOW IT FEELS</p>
            <h3 class="card-title">先问一句，再等一会儿</h3>
            <p class="card-copy">提醒会先出现在这里，不会立刻联系任何人。你可以选择「我现在平安」，也可以选择「我要休息了」。</p>
          </section>
        </div>
      </div>
    </div>
  `;
}

function renderTrajectory() {
  const points = [
    { label: "图书馆", time: "09:10" },
    { label: "食堂", time: "12:05" },
    { label: "宿舍", time: "21:30" },
  ];
  return `
    <div class="view-shell ${state.renderedView !== state.view ? "view-enter" : ""}">
      <div class="page-scroll">
        <div class="page-inner">
          ${pageHeader({
            kicker: "RECENT PATHS",
            title: "轨迹回顾",
            subtitle: "仅显示最近 3 个安全活动点。轨迹不会自动分享给辅导员。",
          })}
          <section class="trajectory-card reveal">
            <div class="trajectory-path"></div>
            <span class="trajectory-line"></span>
            <span class="trajectory-pin">1</span>
            <span class="trajectory-pin">2</span>
            <span class="trajectory-pin">3</span>
            <div class="trajectory-list">
              ${points.map((point) => `<div class="trajectory-row"><strong>${point.label}</strong><time>${point.time}</time></div>`).join("")}
            </div>
          </section>
          <div class="mini-note">轨迹仅保存在本机，不会自动分享。</div>
        </div>
      </div>
    </div>
  `;
}

function modalCloseButton() {
  return `<button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">${icon("close", 16)}</button>`;
}

function renderModal() {
  if (!state.modal) return "";
  const modal = state.modal;
  let content = "";

  if (modal.type === "sos") {
    content = `
      <div class="modal-card sos-sheet">
        <div class="modal-head">
          <div>
            <div class="sos-ring">SOS</div>
            <h3>需要立即帮助吗？</h3>
            <p>如果现实危险正在发生，请优先拨打本地紧急电话，或联系身边可信任的人。</p>
          </div>
          ${modalCloseButton()}
        </div>
        <div class="timeline" style="margin-top:18px;text-align:left">
          <div class="timeline-step is-current">
            <span class="timeline-dot">${icon("phone", 11)}</span>
            <span class="timeline-copy"><strong>110 · 紧急报警</strong><small>紧急时刻优先拨打本地报警电话</small></span>
          </div>
          ${state.contacts.slice(0, 2).map((contact) => `
            <div class="timeline-step">
              <span class="timeline-dot">${icon("user", 11)}</span>
              <span class="timeline-copy"><strong>${esc(contact.name)}</strong><small>${esc(contact.phone)}</small></span>
            </div>
          `).join("")}
        </div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="close-modal">我已安全</button>
          <button class="danger-button" type="button" data-action="sos-call">拨打 110</button>
        </div>
      </div>
    `;
  } else if (modal.type === "checkin") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>报平安</h3><p>记录一次「我现在平安」，不会自动发送短信或通知任何人。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="close-modal">稍后再说</button>
          <button class="primary-button" type="button" data-action="confirm-checkin">确认记录</button>
        </div>
      </div>
    `;
  } else if (modal.type === "contact-add") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>添加紧急联系人</h3><p>填写一个你信任、在需要时可以联系的人。</p></div>
          ${modalCloseButton()}
        </div>
        <form data-form="contact-add">
          <label class="field"><span class="field-label">称呼</span><input name="name" placeholder="例如：妈妈" maxlength="20" required></label>
          <label class="field"><span class="field-label">手机号码</span><input name="phone" placeholder="请输入手机号" maxlength="20" required></label>
          <div class="modal-actions">
            <button class="secondary-button" type="button" data-action="close-modal">取消</button>
            <button class="primary-button" type="submit">保存守护者</button>
          </div>
        </form>
      </div>
    `;
  } else if (modal.type === "contact-remove") {
    const contact = state.contacts[modal.index];
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>移除联系人？</h3><p>移除后，紧急情况下将无法自动通知 ${esc(contact?.name || "这位联系人")}。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="close-modal">我再想想</button>
          <button class="danger-button" type="button" data-action="confirm-remove-contact">确认移除</button>
        </div>
      </div>
    `;
  } else if (modal.type === "journal") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>我的日记</h3><p>仅本机保存，不会自动发送给 AI 或辅导员。</p></div>
          ${modalCloseButton()}
        </div>
        <form data-form="journal">
          <label class="field"><span class="field-label">写日记</span><textarea name="entry" maxlength="3000" placeholder="今天发生了什么？"></textarea></label>
          <div class="modal-actions">
            <button class="secondary-button" type="button" data-action="close-modal">取消</button>
            <button class="primary-button" type="submit">保存日记</button>
          </div>
        </form>
      </div>
    `;
  } else if (modal.type === "night-drill") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>夜间平安提醒</h3><p>这是一个演练，不会拨打电话，也不会自动联系任何人。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="breath-orb" style="width:104px;height:104px;margin:18px auto 10px">
          <span><strong>晚安</strong><small>先确认你此刻的状态</small></span>
        </div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="night-rest">我要休息了</button>
          <button class="primary-button" type="button" data-action="night-safe">我现在平安</button>
        </div>
      </div>
    `;
  } else if (modal.type === "fall-drill") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>跌倒应急演练</h3><p>如果 10 秒内没有取消，演练会进入模拟求助流程。不会发送真实警报。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="sos-ring" style="background:linear-gradient(145deg,#b58a64,#7b523f)">10</div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="drill-cancel">我没事，取消倒计时</button>
          <button class="primary-button" type="button" data-action="drill-cancel">结束演练</button>
        </div>
      </div>
    `;
  } else if (modal.type === "lost-drill") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>失联提醒与演练</h3><p>当前状态尚未达到提醒阈值。你可以启动一次 10 秒演练。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="timeline" style="margin-top:14px">
          <div class="timeline-step is-done"><span class="timeline-dot">${icon("check", 11)}</span><span class="timeline-copy"><strong>最近一次活动</strong><small>今天 14:32 · 图书馆</small></span></div>
          <div class="timeline-step is-future"><span class="timeline-dot"></span><span class="timeline-copy"><strong>提醒阈值</strong><small>24 小时无活动</small></span></div>
        </div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="drill-cancel">关闭</button>
          <button class="primary-button" type="button" data-action="drill-cancel">启动演练</button>
        </div>
      </div>
    `;
  } else if (modal.type === "privacy") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>隐私说明</h3><p>你的边界应该被清楚看见。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="timeline">
          <div class="timeline-step is-done"><span class="timeline-dot">${icon("lock", 11)}</span><span class="timeline-copy"><strong>只留在本机</strong><small>日记、心情记录、近况问卷和医疗急救信息。</small></span></div>
          <div class="timeline-step is-current"><span class="timeline-dot">${icon("share", 11)}</span><span class="timeline-copy"><strong>经你确认才分享</strong><small>求助文字、预约信息和选择分享的进度。</small></span></div>
          <div class="timeline-step"><span class="timeline-dot">${icon("shield", 11)}</span><span class="timeline-copy"><strong>不自动联系家长或学校</strong><small>除非你主动求助或出现明确现实危险。</small></span></div>
        </div>
        <div class="modal-actions"><button class="primary-button" type="button" data-action="close-modal">我知道了</button></div>
      </div>
    `;
  } else if (modal.type === "records") {
    content = `
      <div class="modal-card">
        <div class="modal-head">
          <div><h3>本机记录</h3><p>当前记录保存在这个浏览器标签页内，刷新后可能重置。</p></div>
          ${modalCloseButton()}
        </div>
        <div class="timeline">
          <div class="timeline-step is-done"><span class="timeline-dot">${icon("heart", 11)}</span><span class="timeline-copy"><strong>心情记录</strong><small>最近 7 天 · ${state.week.filter((day) => day.value).length} 条</small></span></div>
          <div class="timeline-step is-done"><span class="timeline-dot">${icon("book", 11)}</span><span class="timeline-copy"><strong>日记</strong><small>${state.journal.length} 篇 · 仅本机</small></span></div>
          <div class="timeline-step is-done"><span class="timeline-dot">${icon("check", 11)}</span><span class="timeline-copy"><strong>近况问卷</strong><small>${state.survey.rest ? "已保存一份" : "尚未填写"}</small></span></div>
        </div>
        <div class="modal-actions"><button class="primary-button" type="button" data-action="close-modal">关闭</button></div>
      </div>
    `;
  }

  return `<div class="modal-layer">${content}</div>`;
}

function toastMarkup() {
  return state.toast ? `<div class="toast" role="status" aria-live="polite">${esc(state.toast)}</div>` : "";
}

function renderView(variant) {
  if (state.view === "chat") return renderChat();
  if (state.view === "support") return renderSupport();
  if (state.view === "stats") return renderStats(variant);
  if (state.view === "me") return renderMe();
  if (state.view === "profile") return renderProfile();
  if (state.view === "contacts") return renderContacts();
  if (state.view === "safety") return renderSafety();
  if (state.view === "nightcare") return renderNightcare();
  if (state.view === "trajectory") return renderTrajectory();
  return renderHome(variant);
}

function renderApp(variant) {
  const desktop = variant === "desktop";
  const content = renderView(variant);
  return `
    <div class="app ${desktop ? "app-desktop" : "app-phone"}">
      <div class="app-grain"></div>
      ${desktop ? `
        <div class="desktop-shell">
          ${railMarkup()}
          <div class="desktop-workspace">${content}</div>
        </div>
      ` : `
        ${content}
        ${mobileNavMarkup()}
      `}
      ${renderModal()}
      ${toastMarkup()}
    </div>
  `;
}

function captureScroll() {
  return [mobileRoot, desktopRoot].map((root) => {
    const scroller = root?.querySelector(".page-scroll, .chat-thread");
    return scroller ? scroller.scrollTop : 0;
  });
}

function renderAll(animateView = false) {
  const oldView = state.renderedView;
  const sameView = oldView === state.view;
  const scroll = captureScroll();
  revealObservers.splice(0).forEach((observer) => observer.disconnect());

  if (mobileRoot) mobileRoot.innerHTML = renderApp("phone");
  if (desktopRoot) desktopRoot.innerHTML = renderApp("desktop");
  stripPeriods(mobileRoot);
  stripPeriods(desktopRoot);
  setupScrollReveal(mobileRoot);
  setupScrollReveal(desktopRoot);
  state.renderedView = state.view;

  requestAnimationFrame(() => {
    [mobileRoot, desktopRoot].forEach((root, index) => {
      if (!root) return;
      const scroller = root.querySelector(".page-scroll, .chat-thread");
      if (!scroller) return;
      if (state.view === "chat") {
        scroller.scrollTop = scroller.scrollHeight;
      } else if (sameView) {
        scroller.scrollTop = scroll[index] || 0;
      } else {
        scroller.scrollTop = 0;
      }
    });
  });

  if (animateView && oldView !== state.view) {
    state.viewKey += 1;
  }
}

function setupScrollReveal(root) {
  if (!root) return;
  const scroller = root.querySelector(".page-scroll, .chat-thread");
  if (!scroller) return;
  const cards = root.querySelectorAll(
    ".hero-card, .mood-card, .glass-card, .form-card, .timeline-card, .profile-card, .menu-card, .menu-section, .metric-card, .support-peek, .safety-action, .safety-hero, .trajectory-card, .stat-bar-chart",
  );
  cards.forEach((card) => {
    card.classList.add("scroll-reveal");
  });

  const reveal = () => {
    const viewport = scroller.getBoundingClientRect();
    cards.forEach((card) => {
      if (card.classList.contains("is-scroll-visible")) return;
      const bounds = card.getBoundingClientRect();
      const entersViewport = bounds.top < viewport.bottom - 18 && bounds.bottom > viewport.top + 12;
      if (entersViewport) card.classList.add("is-scroll-visible");
    });
  };

  scroller.addEventListener("scroll", reveal, { passive: true });
  revealObservers.push({
    disconnect: () => scroller.removeEventListener("scroll", reveal),
  });
  reveal();
  requestAnimationFrame(reveal);
  window.setTimeout(reveal, 80);
}

function stripPeriods(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    if (node.nodeValue?.includes("。")) {
      node.nodeValue = node.nodeValue.replace(/。/g, "");
    }
  });
  root.querySelectorAll?.("[placeholder], [title], [aria-label], [value], [alt]").forEach((element) => {
    ["placeholder", "title", "aria-label", "value", "alt"].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (value?.includes("。")) {
        element.setAttribute(attribute, value.replace(/。/g, ""));
      }
    });
  });
}

function flashSync(title = "状态已同步", copy = "两端保持一致") {
  if (!syncPanel) return;
  if (syncTitle) syncTitle.textContent = title;
  if (syncCopy) syncCopy.textContent = copy;
  syncPanel.classList.remove("is-flashing");
  void syncPanel.offsetWidth;
  syncPanel.classList.add("is-flashing");
}

function showToast(message) {
  state.toast = message;
  clearTimeout(toastTimer);
  renderAll(false);
  toastTimer = setTimeout(() => {
    state.toast = null;
    renderAll(false);
  }, 2600);
}

function navigate(view, options = {}) {
  if (!view) return;
  if (state.view !== view) state.previousView = state.view;
  state.view = view;
  state.modal = null;
  if (options.tab) state.supportTab = options.tab;
  if (view !== "support") stopBreathing(false);
  renderAll(true);
  flashSync("页面已同步", "两端保持一致");
  if (view === "chat") {
    requestAnimationFrame(() => {
      document.querySelector(".app-phone [data-chat-input]")?.focus();
    });
  }
}

function openModal(type, extra = {}) {
  state.modal = { type, ...extra };
  renderAll(false);
}

function closeModal() {
  state.modal = null;
  renderAll(false);
}

function setMood(mood) {
  if (!moodLabels[mood]) return;
  state.mood = mood;
  const today = state.week[state.week.length - 1];
  today.value = moodScores[mood];
  showToast(`心情已记录：${moodLabels[mood]}`);
  flashSync("内容已同步", "心情记录已更新");
  requestAnimationFrame(() => burstMoodInBoth(mood));
}

function burstMoodInBoth(mood) {
  document.querySelectorAll(".app").forEach((app) => {
    const button = app.querySelector(`.mood-option[data-mood="${mood}"]`);
    if (!button) return;
    const appRect = app.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const originX = buttonRect.left - appRect.left + buttonRect.width / 2;
    const originY = buttonRect.top - appRect.top + buttonRect.height / 2;
    const colors = ["#c47d5d", "#e2b78f", "#b98258", "#d8c69e"];
    for (let index = 0; index < 12; index += 1) {
      const particle = document.createElement("span");
      particle.className = "particle-burst";
      const angle = (Math.PI * 2 * index) / 12 + Math.random() * 0.45;
      const distance = 28 + Math.random() * 46;
      particle.style.left = `${originX}px`;
      particle.style.top = `${originY}px`;
      particle.style.background = colors[index % colors.length];
      particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      particle.style.animationDelay = `${Math.random() * 70}ms`;
      app.appendChild(particle);
      setTimeout(() => particle.remove(), 850);
    }
  });
}

function addRipple(element, event) {
  const rect = element.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

function sendChat() {
  const text = state.chatDraft.trim();
  if (!text) return;
  state.messages.push({ role: "user", content: text });
  state.chatDraft = "";
  state.typing = true;
  renderAll(false);
  flashSync("内容已同步", "对话已更新");
  clearTimeout(chatTimer);
  chatTimer = setTimeout(() => {
    let reply = "听起来这件事已经占用了你不少注意力。我们可以先把它拆成一小步：此刻最需要被照顾的是什么？";
    if (/睡|失眠|夜里|困/.test(text)) {
      reply = "听起来睡眠已经被这周的压力挤得很紧了。今晚先不要求自己立刻睡着，试着把屏幕放下十分钟，给身体一个慢下来的信号。";
    } else if (/作业|课程|考试|展示|压力/.test(text)) {
      reply = "课程和截止时间挤在一起时，人会很容易一直绷着。先只确认最紧急的两项任务，其他的可以暂时放到明天。";
    } else if (/辅导员|预约|咨询/.test(text)) {
      reply = "愿意主动连接支持很重要。你可以从「联系辅导员」或「心理预约」开始，只分享你愿意分享的部分。";
    }
    state.messages.push({ role: "assistant", content: reply });
    state.typing = false;
    renderAll(false);
    flashSync("内容已同步", "新回复已送达");
  }, 950);
}

function submitSupportRequest() {
  const message = state.supportMessage.trim();
  if (!message) {
    showToast("先写下一点愿意分享的内容");
    return;
  }
  if (!state.supportConsent) {
    showToast("请先确认分享范围");
    return;
  }
  const request = {
    id: `HERE-${String(Date.now()).slice(-5)}`,
    title: message,
    status: "已提交",
    date: formatShortDate(new Date()),
    currentStep: 1,
    steps: [
      { label: "申请已发起", detail: "刚刚", state: "current" },
      { label: "已分配辅导员", detail: "待完成", state: "future" },
      { label: "教师已接收", detail: "待完成", state: "future" },
      { label: "跟进处理", detail: "待完成", state: "future" },
      { label: "处理完成", detail: "待完成", state: "future" },
    ],
  };
  state.supportRequests.unshift(request);
  state.supportMessage = "";
  state.supportConsent = false;
  state.supportTab = "progress";
  showToast("关怀请求已提交");
  flashSync("内容已同步", "求助进度已更新");
}

function toggleBreathing() {
  if (state.breathing) {
    stopBreathing(true);
    return;
  }
  state.breathing = true;
  state.breathSeconds = 60;
  renderAll(false);
  clearInterval(breathTimer);
  breathTimer = setInterval(() => {
    if (!state.breathing) return;
    state.breathSeconds -= 1;
    if (state.breathSeconds <= 0) {
      state.breathing = false;
      state.breathSeconds = 0;
      clearInterval(breathTimer);
      renderAll(false);
      showToast("这一分钟结束了，慢慢回到此刻");
      flashSync("内容已同步", "呼吸练习已完成");
      return;
    }
    renderAll(false);
  }, 1000);
  flashSync("内容已同步", "呼吸练习已开始");
}

function stopBreathing(notify = true) {
  clearInterval(breathTimer);
  breathTimer = null;
  if (!state.breathing) return;
  state.breathing = false;
  state.breathSeconds = 60;
  renderAll(false);
  if (notify) {
    showToast("已经结束这一分钟");
    flashSync("内容已同步", "呼吸练习已结束");
  }
}

function generateStats() {
  if (state.statsGenerating) return;
  state.statsGenerating = true;
  renderAll(false);
  clearTimeout(statsTimer);
  statsTimer = setTimeout(() => {
    state.statsGenerating = false;
    state.statsGenerated = true;
    renderAll(false);
    showToast("本周回顾已生成");
    flashSync("内容已同步", "周报已更新");
  }, 1050);
}

function submitSurvey(form) {
  const data = new FormData(form);
  state.survey.rest = String(data.get("rest") || "");
  state.survey.stress = String(data.get("stress") || "");
  state.survey.support = String(data.get("support") || "");
  if (!state.survey.rest.trim()) {
    showToast("先写下这周的休息情况");
    return;
  }
  showToast("近况已保存");
  flashSync("内容已同步", "近况问卷已保存");
}

function submitProfile(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const college = String(data.get("college") || "").trim();
  if (!name || !college) {
    showToast("姓名和所属学院不能为空");
    return;
  }
  state.profile = {
    ...state.profile,
    name,
    college,
    studentNumber: String(data.get("studentNumber") || ""),
    className: String(data.get("className") || ""),
    birthday: String(data.get("birthday") || ""),
    gender: String(data.get("gender") || ""),
    bloodType: String(data.get("bloodType") || ""),
    allergy: String(data.get("allergy") || ""),
    medicalHistory: String(data.get("medicalHistory") || ""),
  };
  showToast("档案已保存");
  flashSync("内容已同步", "个人档案已更新");
}

function submitContact(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  if (!name || !phone) {
    showToast("请填写称呼和手机号码");
    return;
  }
  state.contacts.push({ name, phone, relation: "紧急联系人" });
  closeModal();
  showToast("联系人已保存");
  flashSync("内容已同步", "联系人已更新");
}

function submitJournal(form) {
  const data = new FormData(form);
  const entry = String(data.get("entry") || "").trim();
  if (!entry) {
    showToast("写下一点内容再保存");
    return;
  }
  state.journal.unshift(entry);
  closeModal();
  showToast("日记已保存在本机");
  flashSync("内容已同步", "本机日记已更新");
}

function removeContact(index) {
  if (!Number.isInteger(index) || !state.contacts[index]) return;
  state.contacts.splice(index, 1);
  closeModal();
  showToast("联系人已移除");
  flashSync("内容已同步", "联系人已更新");
}

function requestLocation() {
  if (!navigator.geolocation) {
    state.location = {
      status: "unavailable",
      title: "当前浏览器无法获取位置",
      detail: "你仍然可以查看其他内容，定位不会影响后续操作。",
      statusText: "定位不可用",
      coords: null,
      mapCoords: null,
      accuracy: null,
    };
    renderAll(false);
    return;
  }

  state.location = {
    status: "requesting",
    title: "正在确认你的位置",
    detail: "浏览器会立即请求定位权限。",
    statusText: "正在请求定位…",
    coords: null,
    mapCoords: null,
    accuracy: null,
  };
  renderAll(false);

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const mapCoords = wgs84ToGcj02(latitude, longitude);
      state.location = {
        status: "granted",
        title: "定位已完成，正在识别附近校园",
        detail: "正在匹配当前位置与附近高校",
        statusText: "正在识别校园",
        coords: { latitude, longitude },
        mapCoords,
        accuracy,
      };
      renderAll(false);
      void resolveNearbyCampus(mapCoords, accuracy);
    },
    (error) => {
      const denied = error.code === error.PERMISSION_DENIED;
      state.location = {
        status: denied ? "denied" : "unavailable",
        title: denied ? "定位权限未开启" : "暂时无法获取位置",
        detail: denied
          ? "可以在浏览器地址栏的权限设置中重新允许。页面会继续使用其他功能。"
          : "请检查系统定位服务或稍后刷新页面。",
        statusText: denied ? "未获取位置" : "定位暂时不可用",
        coords: null,
        mapCoords: null,
        accuracy: null,
      };
      renderAll(false);
    },
    {
      enableHighAccuracy: true,
      timeout: 12000,
      maximumAge: 60000,
    },
  );
}

function handleAction(action, element) {
  switch (action) {
    case "tab":
      navigate(element.dataset.view);
      break;
    case "navigate":
      navigate(element.dataset.view);
      break;
    case "back":
      navigate(state.previousView || "home");
      break;
    case "open-chat":
      navigate("chat");
      break;
    case "notifications":
      showToast("暂时没有新的提醒");
      break;
    case "mood":
      setMood(element.dataset.mood);
      break;
    case "go-support":
      navigate("support", { tab: element.dataset.tab || "request" });
      break;
    case "support-tab":
      state.supportTab = element.dataset.tab || "request";
      if (state.supportTab !== "wellbeing") stopBreathing(false);
      renderAll(false);
      flashSync("页面已同步", "功能分区已切换");
      break;
    case "toggle-consent":
      state.supportConsent = !state.supportConsent;
      renderAll(false);
      break;
    case "support-refresh":
      showToast("进度已是最新");
      flashSync("内容已同步", "求助进度已刷新");
      break;
    case "consult-slot":
      state.consultation.slot = element.dataset.slot || "";
      renderAll(false);
      break;
    case "submit-consultation":
      if (!state.consultation.slot) {
        showToast("请先选择一个方便的时间");
        return;
      }
      state.consultation.confirmed = true;
      renderAll(false);
      showToast("预约意向已提交");
      flashSync("内容已同步", "预约状态已更新");
      break;
    case "toggle-reminder":
      state.survey.reminder = !state.survey.reminder;
      renderAll(false);
      showToast(state.survey.reminder ? "已开启每周问卷提醒" : "已关闭每周问卷提醒");
      break;
    case "breathing":
      toggleBreathing();
      break;
    case "generate-stats":
      generateStats();
      break;
    case "add-contact":
      openModal("contact-add");
      break;
    case "remove-contact":
      openModal("contact-remove", { index: Number(element.dataset.index) });
      break;
    case "call-contact":
    case "call-public":
      showToast("当前不会实际拨号");
      break;
    case "sos":
      openModal("sos");
      break;
    case "checkin":
      openModal("checkin");
      break;
    case "share-location":
      showToast("位置不会实际发送");
      break;
    case "toggle-nightcare":
      state.nightCare = !state.nightCare;
      renderAll(false);
      showToast(state.nightCare ? "夜间关怀已开启" : "夜间关怀已关闭");
      flashSync("内容已同步", "夜间关怀偏好已更新");
      break;
    case "night-drill":
      openModal("night-drill");
      break;
    case "fall-drill":
      openModal("fall-drill");
      break;
    case "lost-drill":
      openModal("lost-drill");
      break;
    case "privacy":
      openModal("privacy");
      break;
    case "records":
      openModal("records");
      break;
    case "journal":
      openModal("journal");
      break;
    case "close-modal":
      closeModal();
      break;
    case "sos-call":
      closeModal();
      showToast("已准备拨打 110，请确认后再操作");
      break;
    case "confirm-checkin":
      state.lastCheckin = new Date();
      closeModal();
      showToast("已记录平安");
      flashSync("内容已同步", "平安状态已更新");
      break;
    case "confirm-remove-contact":
      removeContact(state.modal?.index);
      break;
    case "night-safe":
      closeModal();
      showToast("已记录：我现在平安");
      flashSync("内容已同步", "夜间状态已更新");
      break;
    case "night-rest":
      closeModal();
      showToast("夜间关怀已开启，晚安");
      break;
    case "drill-cancel":
      closeModal();
      showToast("演练已结束，没有发送任何通知");
      break;
    default:
      break;
  }
}

document.addEventListener("click", (event) => {
  const modalLayer = event.target.closest(".modal-layer");
  if (modalLayer && event.target === modalLayer) {
    closeModal();
    return;
  }

  const target = event.target.closest("[data-action]");
  if (!target || !target.closest(".device-screen")) return;
  event.preventDefault();
  addRipple(target, event);
  handleAction(target.dataset.action, target);
});

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-form]");
  if (!form || !form.closest(".device-screen")) return;
  event.preventDefault();

  if (form.dataset.form === "chat") {
    sendChat();
    return;
  }
  if (form.dataset.form === "support-request") {
    submitSupportRequest();
    return;
  }
  if (form.dataset.form === "survey") {
    submitSurvey(form);
    return;
  }
  if (form.dataset.form === "profile") {
    submitProfile(form);
    return;
  }
  if (form.dataset.form === "contact-add") {
    submitContact(form);
    return;
  }
  if (form.dataset.form === "journal") {
    submitJournal(form);
  }
});

document.addEventListener("input", (event) => {
  const field = event.target.closest("[data-draft]");
  if (!field) return;
  const key = field.dataset.draft;
  if (key === "surveyRest") state.survey.rest = field.value;
  else if (key === "surveyStress") state.survey.stress = field.value;
  else if (key === "surveySupport") state.survey.support = field.value;
  else state[key] = field.value;
});

document.addEventListener("keydown", (event) => {
  if (!event.target.matches("[data-chat-input]")) return;
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  sendChat();
});

function setupMacDate() {
  if (macDate) macDate.textContent = macDateLabel();
}

function setupParticles() {
  const canvas = document.getElementById("ambient-particles");
  const aura = document.getElementById("pointer-aura");
  if (!canvas || !aura) return;
  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    canvas.style.display = "none";
    return;
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let ambientParticles = [];
  let trailParticles = [];
  let pointerFrame = 0;
  const orbs = Array.from(document.querySelectorAll(".ambient-orb"));

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(34, Math.round((width * height) / 30000));
    ambientParticles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.05 - Math.random() * 0.12,
      alpha: 0.18 + Math.random() * 0.42,
      warm: true,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);

    ambientParticles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.phase += 0.008;
      if (particle.y < -8) {
        particle.y = height + 8;
        particle.x = Math.random() * width;
      }
      if (particle.x < -8) particle.x = width + 8;
      if (particle.x > width + 8) particle.x = -8;

      const shimmer = 0.72 + Math.sin(particle.phase) * 0.28;
      context.beginPath();
      context.fillStyle = `rgba(205, 146, 105, ${particle.alpha * shimmer})`;
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });

    trailParticles = trailParticles.filter((particle) => particle.life > 0.02);
    trailParticles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.98;
      particle.vy = particle.vy * 0.98 - 0.006;
      particle.life *= 0.955;
      context.beginPath();
      context.fillStyle = `rgba(218, 153, 108, ${particle.life * 0.55})`;
      context.arc(particle.x, particle.y, particle.radius * particle.life, 0, Math.PI * 2);
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener(
    "pointermove",
    (event) => {
      const insideDevice = Boolean(event.target.closest(".device-screen"));
      aura.classList.toggle("is-visible", !insideDevice);
      if (insideDevice) {
        aura.style.opacity = "0";
        return;
      }
      aura.style.opacity = "";
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        aura.style.left = `${event.clientX}px`;
        aura.style.top = `${event.clientY}px`;
        const normalizedX = event.clientX / width - 0.5;
        const normalizedY = event.clientY / height - 0.5;
        orbs.forEach((orb, index) => {
          const strength = 5 + index * 1.8;
          orb.style.translate = `${normalizedX * strength}px ${normalizedY * strength}px`;
        });
      });
      for (let index = 0; index < 2; index += 1) {
        trailParticles.push({
          x: event.clientX + (Math.random() - 0.5) * 12,
          y: event.clientY + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -0.12 - Math.random() * 0.42,
          radius: 1.2 + Math.random() * 2.4,
          life: 0.7 + Math.random() * 0.3,
          warm: true,
        });
      }
      if (trailParticles.length > 120) trailParticles.splice(0, trailParticles.length - 120);
    },
    { passive: true },
  );

  window.addEventListener("pointerleave", () => {
    aura.classList.remove("is-visible");
  });

  resize();
  draw();
}

function boot() {
  setupMacDate();
  setupParticles();
  renderAll(true);
  requestAnimationFrame(() => {
    window.setTimeout(requestLocation, 420);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
