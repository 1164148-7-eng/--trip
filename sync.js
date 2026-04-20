// ====================================================
// 实时同步层 · Firebase Realtime Database
// 无需后端，数据实时同步给所有在线成员
// ====================================================
// 使用方法：
//   1. 前往 https://console.firebase.google.com
//   2. 创建项目 → Realtime Database → 开始（测试模式）
//   3. 将下方 FIREBASE_CONFIG 替换为你的配置
// ====================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD3_49gGXvFoCcnt_F0EGV_uDOjQC1Wwhw",
  authDomain: "hainan-dabbd.firebaseapp.com",
  databaseURL: "https://hainan-dabbd-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hainan-dabbd",
  storageBucket: "hainan-dabbd.firebasestorage.app",
  messagingSenderId: "923150678883",
  appId: "1:923150678883:web:0e28d2a67f53f44f8cf156"
};

// ---- 同步状态 ----
const syncState = {
  ready: false,
  db: null,
  currentUser: null,
  listeners: [],
  useLocal: true,       // 未配置Firebase时降级为本地存储
  pendingWrite: false,
};

// ---- 初始化 ----
function initSync() {
  // 检查Firebase是否已加载且配置了真实值
  if (typeof firebase === 'undefined' || FIREBASE_CONFIG.apiKey === 'YOUR_API_KEY') {
    console.info('[Sync] Firebase 未配置，使用本地存储模式。多人同步需填写 sync.js 中的 FIREBASE_CONFIG。');
    syncState.useLocal = true;
    loadFromLocal();
    _showSyncBanner('local');
    return;
  }

  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    syncState.db = firebase.database();
    syncState.ready = true;
    syncState.useLocal = false;
    console.log('[Sync] Firebase 连接成功，实时同步已开启');
    _showSyncBanner('online');
    startListeners();
    // Firebase 监听器设置后等待首次数据回调，300ms 后强制刷新 UI
    setTimeout(_refreshAllUI, 300);
  } catch (e) {
    console.warn('[Sync] Firebase 初始化失败，降级为本地存储', e);
    syncState.useLocal = true;
    loadFromLocal();
  }
}

// ---- 用户管理 ----
function setSyncUser(member) {
  syncState.currentUser = member;
  localStorage.setItem('hainan_user', JSON.stringify(member));
}

function getSyncUser() {
  try {
    const raw = localStorage.getItem('hainan_user');
    return raw ? JSON.parse(raw) : null;
  } catch(e) { return null; }
}

function clearSyncUser() {
  syncState.currentUser = null;
  localStorage.removeItem('hainan_user');
}

// ---- 本地存储（离线降级） ----
function saveToLocal() {
  try {
    localStorage.setItem('hainan_packing', JSON.stringify(appState.packingData));
    localStorage.setItem('hainan_expenses', JSON.stringify(appState.budgetData));
    localStorage.setItem('hainan_notes', JSON.stringify(appState.notes));
    localStorage.setItem('hainan_prep', JSON.stringify(appState.prepData));
    localStorage.setItem('hainan_shopping', JSON.stringify(appState.villaShoppingData));
    localStorage.setItem('hainan_itinerary', JSON.stringify(tripData.itinerary));
    localStorage.setItem('hainan_members', JSON.stringify(tripData.members));
    localStorage.setItem('hainan_villa_rooms', JSON.stringify(tripData.villa.rooms));
    localStorage.setItem('hainan_villa_rules', JSON.stringify(tripData.villa.rules));
    localStorage.setItem('hainan_food_custom', JSON.stringify(tripData.food.filter(f => f._userAdded)));
  } catch(e) { console.warn('[Sync] 本地存储失败', e); }
}

function loadFromLocal() {
  try {
    const packing = localStorage.getItem('hainan_packing');
    const expenses = localStorage.getItem('hainan_expenses');
    const notes = localStorage.getItem('hainan_notes');
    const prep = localStorage.getItem('hainan_prep');
    const shopping = localStorage.getItem('hainan_shopping');
    const itinerary = localStorage.getItem('hainan_itinerary');
    const members = localStorage.getItem('hainan_members');
    const villaRooms = localStorage.getItem('hainan_villa_rooms');
    const villaRules = localStorage.getItem('hainan_villa_rules');
    const foodCustom = localStorage.getItem('hainan_food_custom');
    if (packing) appState.packingData = JSON.parse(packing);
    if (expenses) appState.budgetData = JSON.parse(expenses);
    if (notes) appState.notes = JSON.parse(notes);
    if (prep) appState.prepData = JSON.parse(prep);
    if (shopping) appState.villaShoppingData = JSON.parse(shopping);
    if (itinerary) tripData.itinerary = JSON.parse(itinerary);
    if (members) tripData.members = JSON.parse(members);
    if (villaRooms) tripData.villa.rooms = JSON.parse(villaRooms);
    if (villaRules) tripData.villa.rules = JSON.parse(villaRules);
    if (foodCustom) {
      const custom = JSON.parse(foodCustom);
      // 合并自定义美食（避免重复）
      const existingIds = tripData.food.map(f => f.id);
      custom.forEach(f => { if (!existingIds.includes(f.id)) tripData.food.push(f); });
    }
  } catch(e) { console.warn('[Sync] 本地数据读取失败', e); }
}

// ---- Firebase 监听器 ----
function startListeners() {
  if (!syncState.db) return;
  const db = syncState.db;

  // 监听打包清单
  db.ref('packing').on('value', snap => {
    const data = snap.val();
    if (data) {
      appState.packingData = data;
      if (appState.activeTab === 'packing') renderPacking();
    }
  });

  // 监听费用记录
  db.ref('expenses').on('value', snap => {
    const data = snap.val();
    appState.budgetData = data ? Object.values(data) : [];
    if (appState.activeTab === 'budget') renderBudget();
    updateSyncBar('expenses');
  });

  // 监听笔记
  db.ref('notes').on('value', snap => {
    const data = snap.val();
    appState.notes = data ? Object.values(data) : [];
    if (appState.activeTab === 'notes') renderNotes();
  });

  // 监听准备进度
  db.ref('prep').on('value', snap => {
    const data = snap.val();
    if (data) {
      appState.prepData = data;
      if (appState.activeTab === 'overview') renderPrepChecklist();
    }
  });

  // 监听采购清单
  db.ref('shopping').on('value', snap => {
    const data = snap.val();
    if (data) {
      appState.villaShoppingData = data;
      if (appState.activeTab === 'villa') renderShoppingList();
    }
  });

  // 监听在线用户（实时显示谁在线）
  db.ref('online').on('value', snap => {
    const data = snap.val();
    updateOnlineUsers(data ? Object.values(data) : []);
  });

  // 监听成员数据
  db.ref('members').on('value', snap => {
    const data = snap.val();
    if (data) {
      tripData.members = Array.isArray(data) ? data : Object.values(data);
      // 远程数据到达后，自动刷新所有可能受影响的 UI
      if (typeof renderMembers === 'function') renderMembers();
      if (typeof renderRolesTable === 'function') renderRolesTable();
      if (typeof renderSeatingPlan === 'function') renderSeatingPlan();
      if (typeof renderOverview === 'function') renderOverview();
      // 如果是首次加载（身份选择页可见），也刷新身份列表
      const screen = document.getElementById('identityScreen');
      if (screen && screen.style.display !== 'none' && typeof renderIdentityScreen === 'function') renderIdentityScreen();
    }
  });

  // 监听行程数据
  db.ref('itinerary').on('value', snap => {
    const data = snap.val();
    if (data) {
      tripData.itinerary = Array.isArray(data) ? data : Object.values(data);
      // 远程数据到达后，自动刷新行程和总览
      if (typeof renderDayList === 'function') renderDayList();
      if (typeof selectDay === 'function' && appState) selectDay(appState.selectedDay || 1);
      if (typeof renderOverview === 'function') renderOverview();
    }
  });

  // 监听别墅房间数据
  db.ref('villa_rooms').on('value', snap => {
    const data = snap.val();
    if (data) {
      const rooms = Array.isArray(data) ? data : Object.values(data);
      // 兼容新旧 villa 结构
      if (tripData.villa.sanya) {
        tripData.villa.sanya.rooms = rooms;
        tripData.villa.rooms = rooms;
      } else {
        tripData.villa.rooms = rooms;
      }
      if (typeof renderRoomAssignment === 'function') renderRoomAssignment();
    }
  });

  // 监听别墅规则数据
  db.ref('villa_rules').on('value', snap => {
    const data = snap.val();
    if (data) {
      const rules = Array.isArray(data) ? data : Object.values(data);
      if (tripData.villa.sanya) {
        tripData.villa.sanya.rules = rules;
        tripData.villa.rules = rules;
      } else {
        tripData.villa.rules = rules;
      }
      if (typeof renderVillaRules === 'function') renderVillaRules();
    }
  });
}

// ---- 初始化完成后强制刷新一次 UI ----
function _refreshAllUI() {
  try {
    if (typeof renderOverview === 'function') renderOverview();
    if (typeof renderDayList === 'function') renderDayList();
    if (typeof renderMembers === 'function') renderMembers();
    if (typeof renderPacking === 'function') renderPacking();
    if (typeof renderBudget === 'function') renderBudget();
    if (typeof renderNotes === 'function') renderNotes();
    if (typeof renderRoomAssignment === 'function') renderRoomAssignment();
    if (typeof renderVillaRules === 'function') renderVillaRules();
    if (typeof renderShoppingList === 'function') renderShoppingList();
    console.log('[Sync] UI 全局刷新完成');
  } catch(e) {
    console.warn('[Sync] UI 刷新时出错', e);
  }
}

// ---- 写入Firebase ----
function syncWrite(path, data) {
  if (!syncState.ready || syncState.useLocal) {
    saveToLocal();
    return;
  }

  const db = syncState.db;
  const operator = syncState.currentUser ? syncState.currentUser.name : '未知';

  db.ref(path).set(data)
    .then(() => {
      updateSyncBar(path, true);
    })
    .catch(err => {
      console.warn('[Sync] 写入失败，降级本地保存', err);
      saveToLocal();
    });
}

// ---- 同步各数据模块 ----
function syncPacking() {
  syncWrite('packing', appState.packingData);
}

function syncExpenses() {
  // 转为对象格式存Firebase
  const obj = {};
  appState.budgetData.forEach((e, i) => { obj['e' + (e.id || i)] = e; });
  syncWrite('expenses', obj);
}

function syncNotes() {
  const obj = {};
  appState.notes.forEach((n, i) => { obj['n' + (n.id || i)] = n; });
  syncWrite('notes', obj);
}

function syncPrep() {
  syncWrite('prep', appState.prepData);
}

function syncShopping() {
  syncWrite('shopping', appState.villaShoppingData);
}

// 同步别墅房间数据
function syncVilla() {
  if (syncState.useLocal) {
    try { localStorage.setItem('hainan_villa_rooms', JSON.stringify(tripData.villa.rooms)); } catch(e) {}
    try { localStorage.setItem('hainan_villa_rules', JSON.stringify(tripData.villa.rules)); } catch(e) {}
    return;
  }
  syncWrite('villa_rooms', tripData.villa.rooms);
  syncWrite('villa_rules', tripData.villa.rules);
}

// 同步美食数据（仅用户添加的）
function syncFood() {
  if (syncState.useLocal) {
    try { localStorage.setItem('hainan_food_custom', JSON.stringify(tripData.food.filter(f => f._userAdded))); } catch(e) {}
    return;
  }
  const customFood = tripData.food.filter(f => f._userAdded);
  syncWrite('food_custom', customFood);
}

// 【新增】同步行程数据
function syncItinerary() {
  if (syncState.useLocal) {
    try {
      localStorage.setItem('hainan_itinerary', JSON.stringify(tripData.itinerary));
    } catch(e) { console.warn('[Sync] 行程本地存储失败', e); }
    return;
  }
  syncWrite('itinerary', tripData.itinerary);
}

// 同步成员数据
function syncMembers() {
  if (syncState.useLocal) {
    try {
      localStorage.setItem('hainan_members', JSON.stringify(tripData.members));
    } catch(e) { console.warn('[Sync] 成员本地存储失败', e); }
    return;
  }
  syncWrite('members', tripData.members);
}

// ---- 上线/下线状态 ----
function setOnlineStatus(member) {
  if (!syncState.ready || syncState.useLocal) return;
  const key = 'user_' + member.name.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '');
  syncState.db.ref('online/' + key).set({
    name: member.name,
    avatar: member.avatar,
    timestamp: Date.now()
  });
  // 下线时删除
  syncState.db.ref('online/' + key).onDisconnect().remove();
}

// ---- UI 更新 ----
function updateSyncBar(path, success = false) {
  const bar = document.getElementById('cloudSyncBar');
  const text = document.getElementById('cloudSyncText');
  if (!bar || !text) return;

  if (syncState.useLocal) {
    bar.style.display = 'flex';
    text.textContent = '💾 本地模式（配置Firebase后开启多人同步）';
    bar.style.background = '#FFF8E7';
    bar.style.borderColor = '#FFCC80';
    bar.style.color = '#E65100';
  } else if (success) {
    bar.style.display = 'flex';
    text.textContent = '✅ 已同步 · 所有成员可看到最新变更';
    bar.style.background = '#E8F5E9';
    bar.style.borderColor = '#A5D6A7';
    bar.style.color = '#2E7D32';
    setTimeout(() => { bar.style.display = 'none'; }, 3000);
  } else {
    bar.style.display = 'flex';
    text.textContent = '☁️ 同步中...';
  }
}

function updateOnlineUsers(users) {
  const container = document.getElementById('onlineUsers');
  if (!container) return;
  if (!users || users.length === 0) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = users.map(u =>
    `<span title="${u.name}" style="font-size:18px;cursor:default">${u.avatar || '👤'}</span>`
  ).join('');
}

// ---- 检查是否配置了Firebase ----
function isSyncConfigured() {
  return FIREBASE_CONFIG.apiKey !== 'YOUR_API_KEY';
}

// ---- 同步状态横幅 ----
function _showSyncBanner(mode) {
  const banner = document.getElementById('syncStatusBanner');
  if (!banner) return;
  if (mode === 'online') {
    banner.style.display = 'block';
    banner.style.background = '#E8F5E9';
    banner.style.color = '#2E7D32';
    banner.style.border = '1px solid #A5D6A7';
    banner.textContent = '🟢 实时同步已开启 · 所有成员的修改会立即同步';
  } else {
    banner.style.display = 'block';
    banner.style.background = '#FFF8E7';
    banner.style.color = '#E65100';
    banner.style.border = '1px solid #FFCC80';
    banner.innerHTML = '⚠️ 本地模式：数据仅存本机 · <a href="https://console.firebase.google.com" target="_blank" style="color:#E65100;text-decoration:underline">点此配置 Firebase</a> 实现多人实时同步';
  }
}
