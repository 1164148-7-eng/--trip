// ====================================================
// 海南七日旅行编排 · 核心逻辑 (app-core.js)
// Tab切换 | 总览Tab | 行程Tab | 模态框 | 工具函数
// ====================================================

// ====================================================
// 总览 Tab
// ====================================================
function renderOverview() {
  renderCountdownBanner();
  updateHeroStats();
  renderTripTimeline();
  renderWeather();
  renderFlightInfo();
  renderReminders();
  renderPrepChecklist();
}

// ====================================================
// 倒计时横幅
// ====================================================
function renderCountdownBanner() {
  const container = document.getElementById('countdownBanner');
  if (!container) return;

  const startDate = new Date(tripData.meta.startDate);
  const endDate = new Date(tripData.meta.endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 计算天数差（单位：天）
  const daysDiffStart = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
  const daysDiffEnd = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

  let message, icon;
  if (daysDiffStart > 0) {
    // 还未出发
    message = `距离出发还有 ${daysDiffStart} 天！`;
    icon = '🌴';
  } else if (daysDiffEnd >= 0) {
    // 已经出发
    const tripDay = tripData.days - daysDiffEnd;
    message = `旅途第 ${tripDay} 天，享受海南！`;
    icon = '✈️';
  } else {
    // 已经结束
    message = '海南之旅已结束，看看回忆吧！';
    icon = '📸';
  }

  container.innerHTML = `
    <div class="countdown-banner" style="
      background: linear-gradient(135deg, #00B894 0%, #00CEC9 100%);
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      text-align: center;
      margin-bottom: 20px;
      box-shadow: 0 4px 12px rgba(0, 184, 148, 0.3);
    ">
      <span style="font-size: 28px; margin-right: 8px;">${icon}</span>
      <span style="font-size: 18px; font-weight: 700; letter-spacing: 0.5px;">${message}</span>
    </div>
  `;
}

function updateHeroStats() {
  const total = tripData.budget.total;
  const perPerson = Math.round(total / tripData.meta.totalPeople);
  const totalEl = document.getElementById('totalBudgetDisplay');
  const ppEl = document.getElementById('perPersonDisplay');
  if (totalEl) totalEl.textContent = '¥' + total.toLocaleString();
  if (ppEl) ppEl.textContent = '¥' + perPerson.toLocaleString();
}

function renderTripTimeline() {
  const container = document.getElementById('tripTimeline');
  if (!container) return;
  container.innerHTML = tripData.itinerary.map(day => {
    const dateStr = day.date.slice(5).replace('-', '/');
    return `
      <div class="timeline-day" onclick="switchTab('itinerary');setTimeout(()=>selectDay(${day.day}),50)">
        <div class="tl-header">
          <div class="tl-day-num">Day ${day.day}</div>
          <div class="tl-date">${dateStr} ${day.dayOfWeek}</div>
        </div>
        <div class="tl-body">
          <span class="tl-emoji">${day.emoji}</span>
          <div class="tl-theme">${day.theme}</div>
          <div class="tl-weather">${day.weather.icon} ${day.weather.high}°/${day.weather.low}°C</div>
          <div class="tl-highlight">${day.highlight}</div>
        </div>
      </div>`;
  }).join('');
}

function renderWeather() {
  const container = document.getElementById('weatherGrid');
  if (!container) return;
  container.innerHTML = tripData.weather.map(w => `
    <div class="weather-day">
      <span class="w-icon">${w.icon}</span>
      <div class="w-info">
        <div class="w-date">${w.date} ${w.day}</div>
        <div class="w-desc">${w.desc}</div>
      </div>
      <div>
        <div class="w-temp">${w.high}°/${w.low}°C</div>
        <div class="w-uv">UV: ${w.uvIndex}</div>
      </div>
    </div>`).join('');
}

function renderFlightInfo() {
  const container = document.getElementById('flightInfo');
  if (!container) return;
  const { outbound, return: ret } = tripData.flights;
  container.innerHTML = `
    <div class="flight-item" style="position:relative">
      <button onclick="editFlight('outbound')" style="position:absolute;top:10px;right:10px;font-size:11px;padding:3px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#555">✏️ 编辑</button>
      <div class="flight-route">
        <span class="flight-city">${outbound.from.split(' ')[0]}</span>
        <span class="flight-arrow">✈️ →</span>
        <span class="flight-city">${outbound.to.split(' ')[0]}</span>
      </div>
      <div class="flight-time">${outbound.date} · 出发 ${outbound.departTime} → 到达 ${outbound.arriveTime}</div>
      <div class="flight-meta">
        <span class="flight-tag">⏱ ${outbound.duration}</span>
        <span class="flight-tag">🎫 ${outbound.flightNo}</span>
        <span class="flight-tag">💰 ${outbound.price}</span>
      </div>
      <div style="font-size:11px;color:var(--text-light);margin-top:6px;">💡 ${outbound.tips}</div>
    </div>
    <div class="flight-item" style="border-left-color: var(--secondary);position:relative">
      <button onclick="editFlight('return')" style="position:absolute;top:10px;right:10px;font-size:11px;padding:3px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#555">✏️ 编辑</button>
      <div class="flight-route">
        <span class="flight-city">${ret.from.split(' ')[0]}</span>
        <span class="flight-arrow">✈️ →</span>
        <span class="flight-city">${ret.to.split(' ')[0]}</span>
      </div>
      <div class="flight-time">${ret.date} · 出发 ${ret.departTime} → 到达 ${ret.arriveTime}</div>
      <div class="flight-meta">
        <span class="flight-tag">⏱ ${ret.duration}</span>
        <span class="flight-tag">🎫 ${ret.flightNo}</span>
        <span class="flight-tag">💰 ${ret.price}</span>
      </div>
      <div style="font-size:11px;color:var(--text-light);margin-top:6px;">💡 ${ret.tips}</div>
    </div>`;
}

function renderReminders() {
  const container = document.getElementById('remindersGrid');
  if (!container) return;
  container.innerHTML = tripData.reminders.map((r, idx) => `
    <div class="reminder-card ${r.priority}" style="position:relative">
      <button onclick="editReminder(${idx})" style="position:absolute;top:6px;right:6px;font-size:10px;padding:2px 7px;border-radius:8px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#777;opacity:.7">✏️</button>
      <span class="r-icon">${r.icon}</span>
      <div>
        <div class="r-title">${r.title}</div>
        <div class="r-desc">${r.desc}</div>
      </div>
    </div>`).join('')
    + `<div onclick="addReminder()" class="reminder-card" style="border:2px dashed #ddd;background:transparent;cursor:pointer;justify-content:center;min-height:60px">
        <span style="font-size:22px;color:#ccc">＋</span>
        <span style="font-size:13px;color:#bbb;margin-left:8px">添加提醒</span>
      </div>`;
}

function renderPrepChecklist() {
  const container = document.getElementById('prepList');
  if (!container) return;
  container.innerHTML = appState.prepData.map((item, idx) => `
    <div class="prep-item ${item.done ? 'done' : ''}" style="position:relative;padding-right:64px">
      <div onclick="togglePrepItem(${idx})" style="display:flex;align-items:center;gap:10px;flex:1;cursor:pointer">
        <div class="prep-check">${item.done ? '✓' : ''}</div>
        <span class="prep-text">${item.text}</span>
        <span class="prep-deadline">${item.deadline}</span>
      </div>
      <div style="position:absolute;right:8px;top:50%;transform:translateY(-50%);display:flex;gap:4px">
        <button onclick="editPrepItem(${idx})" style="font-size:10px;padding:2px 7px;border-radius:8px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#777">✏️</button>
        <button onclick="deletePrepItem(${idx})" style="font-size:10px;padding:2px 7px;border-radius:8px;border:none;background:#ffe4e4;cursor:pointer;color:#e55">×</button>
      </div>
    </div>`).join('')
    + `<div onclick="addPrepItem()" style="display:flex;align-items:center;gap:10px;padding:10px 14px;border:2px dashed #ddd;border-radius:12px;cursor:pointer;margin-top:4px;color:#bbb">
        <span style="font-size:18px">＋</span><span style="font-size:13px">添加准备项</span>
      </div>`;
  updatePrepProgress();
}

function togglePrepItem(idx) {
  appState.prepData[idx].done = !appState.prepData[idx].done;
  if (typeof syncPrep === 'function') syncPrep();
  renderPrepChecklist();
}

function updatePrepProgress() {
  const done = appState.prepData.filter(i => i.done).length;
  const total = appState.prepData.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const el = document.getElementById('prepProgress');
  if (el) el.textContent = pct + '%';
}

// ====================================================
// 行程 Tab
// ====================================================
function renderItinerary() {
  renderDayList();
  if (tripData.itinerary.length > 0) {
    selectDay(1);
  } else {
    document.getElementById('dayDetail').innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:var(--text-light)">
        <div style="font-size:56px;margin-bottom:20px">🗺️</div>
        <div style="font-size:18px;font-weight:700;color:var(--text);margin-bottom:10px">行程还是空的</div>
        <div style="font-size:14px;margin-bottom:24px;line-height:1.7">
          你们可以自己添加想去的地方！<br>
          或者去 <strong>🤖 AI顾问</strong> 让它帮你规划
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn-primary" onclick="addNewDay()" style="font-size:14px">📅 添加第一天</button>
          <button class="btn-sm" onclick="switchTab('advisor')" style="font-size:14px;padding:10px 20px">🤖 找AI顾问规划</button>
        </div>
      </div>`;
  }
}

function renderDayList() {
  const container = document.getElementById('dayList');
  if (!container) return;
  if (tripData.itinerary.length === 0) {
    container.innerHTML = `<div style="font-size:12px;color:var(--text-light);padding:8px 4px;text-align:center;line-height:1.7">还没有行程<br>点下方「添加天数」</div>`;
    return;
  }
  container.innerHTML = tripData.itinerary.map(day => {
    const dateStr = day.date.slice(5).replace('-', '/');
    return `
      <button class="day-btn" id="day-btn-${day.day}" onclick="selectDay(${day.day})">
        <div class="day-btn-num">${day.emoji} Day ${day.day}</div>
        <div class="day-btn-info">
          <div class="day-btn-date">${dateStr} ${day.dayOfWeek}</div>
          <div class="day-btn-theme">${day.theme.split('·')[1] ? day.theme.split('·')[1].trim() : day.theme}</div>
        </div>
      </button>`;
  }).join('');
}

function selectDay(dayNum) {
  appState.selectedDay = dayNum;
  document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById('day-btn-' + dayNum);
  if (activeBtn) activeBtn.classList.add('active');
  renderDayDetail(dayNum);
}

function renderDayDetail(dayNum) {
  const container = document.getElementById('dayDetail');
  if (!container) return;
  const day = tripData.itinerary[dayNum - 1];
  if (!day) return;

  const totalCost = day.activities.reduce((sum, a) => sum + (a.cost || 0), 0);

  const activitiesHtml = day.activities.map((act, idx) => `
    <div class="activity-item">
      <div class="activity-time">${act.time}</div>
      <div class="activity-dot ${act.type}">${act.icon}</div>
      <div class="activity-content" onclick="openEditActivityModal(${dayNum}, ${idx})">
        <div class="activity-header">
          <span class="activity-title">${act.title}</span>
          <span class="activity-cost">${act.cost > 0 ? '¥' + act.cost.toLocaleString() : '免费'}</span>
        </div>
        <div class="activity-desc">${act.desc}</div>
        ${act.tips ? `<span class="activity-tips" style="cursor:pointer" onclick="event.stopPropagation();openMap('${act.title}')">💡 ${act.tips} <span style="color:var(--primary);font-size:11px">🗺️</span></span>` : ''}
        ${act.duration ? `<span style="font-size:11px;color:var(--text-light);margin-left:8px;">⏱ ${act.duration}</span>` : ''}
      </div>
    </div>`).join('');

  container.innerHTML = `
    <div class="day-header">
      <div class="day-header-left">
        <h2>Day ${day.day} · ${day.emoji} ${day.theme}</h2>
        <div class="day-subtitle">${day.date} ${day.dayOfWeek}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <div class="day-weather-badge">
          <span style="font-size:24px;">${day.weather.icon}</span>
          <div>
            <div class="day-weather-temp">${day.weather.high}°/${day.weather.low}°C</div>
            <div class="day-weather-desc">${day.weather.desc}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <button class="btn-sm" onclick="editDayInfo(${dayNum})" title="编辑此天信息">✏️ 编辑</button>
          <button class="btn-sm" style="background:#fff0f0;color:#e74c3c;border-color:#fcc" onclick="deleteDay(${dayNum})" title="删除此天">🗑️ 删除</button>
        </div>
      </div>
    </div>
    <div class="day-highlight">📍 今日亮点：${day.highlight}</div>
    <div class="activity-timeline">${activitiesHtml}</div>
    <div class="day-total">
      <span class="day-total-label">📊 今日合计费用（${day.activities.length}项活动）</span>
      <span class="day-total-amount">${formatMoney(totalCost)}</span>
    </div>
    <div style="margin-top:12px;display:flex;gap:10px;justify-content:flex-end;">
      <button class="btn-sm" onclick="addActivity(${dayNum})">+ 添加活动</button>
      <button class="btn-sm" onclick="window.print()">🖨️ 打印</button>
    </div>`;
}

// ====================================================
// 模态框
// ====================================================
function openModal(html) {
  const overlay = document.getElementById('modal');
  const box = document.getElementById('modalBox');
  if (html !== undefined) box.innerHTML = html;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// closeModal：直接关闭，无论有无参数
function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

// 点击遮罩关闭（只有点击遮罩本身才触发）
function closeModalOnOverlay(e) {
  if (e.target === e.currentTarget) closeModal();
}

// 键盘Esc关闭模态框
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
  }
});

function openEditActivityModal(dayNum, actIdx) {
  const day = tripData.itinerary[dayNum - 1];
  const act = day.activities[actIdx];
  const typeOptions = ['transport', 'food', 'activity', 'leisure', 'accommodation']
    .map(t => `<option value="${t}" ${act.type === t ? 'selected' : ''}>${
      {transport:'🚗 交通', food:'🍜 餐饮', activity:'🎡 活动', leisure:'😌 休闲', accommodation:'🏠 住宿'}[t]
    }</option>`).join('');

  openModal(`
    <div class="modal-title">✏️ 编辑活动</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">活动标题</label>
        <input class="form-input" id="editTitle" value="${act.title}">
      </div>
      <div class="form-group">
        <label class="form-label">时间</label>
        <input class="form-input" id="editTime" value="${act.time}" placeholder="如 09:00">
      </div>
      <div class="form-group">
        <label class="form-label">类型</label>
        <select class="form-select" id="editType">${typeOptions}</select>
      </div>
      <div class="form-group">
        <label class="form-label">描述</label>
        <textarea class="form-textarea" id="editDesc">${act.desc}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Tips（小贴士）</label>
        <input class="form-input" id="editTips" value="${act.tips || ''}">
      </div>
      <div class="form-group">
        <label class="form-label">费用 (¥)</label>
        <input class="form-input" type="number" id="editCost" value="${act.cost || 0}">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" style="background:#FFF0F0;color:#e74c3c;" onclick="deleteActivity(${dayNum},${actIdx})">🗑️ 删除</button>
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveActivity(${dayNum},${actIdx})">保存</button>
      </div>
    </div>`);
}

function saveActivity(dayNum, actIdx) {
  const act = tripData.itinerary[dayNum - 1].activities[actIdx];
  act.title = document.getElementById('editTitle').value;
  act.time = document.getElementById('editTime').value;
  act.type = document.getElementById('editType').value;
  act.desc = document.getElementById('editDesc').value;
  act.tips = document.getElementById('editTips').value;
  act.cost = parseInt(document.getElementById('editCost').value) || 0;
  closeModal();
  renderDayDetail(dayNum);
  if (typeof syncItinerary === 'function') syncItinerary();
  showToast('活动已保存 ✓');
}

function deleteActivity(dayNum, actIdx) {
  showConfirm('确认删除这个活动？', function() {
    tripData.itinerary[dayNum - 1].activities.splice(actIdx, 1);
    closeModal();
    renderDayDetail(dayNum);
    if (typeof syncItinerary === 'function') syncItinerary();
    showToast('活动已删除');
  });
}

function addActivity(dayNum) {
  dayNum = dayNum || appState.selectedDay;
  const dayOptions = tripData.itinerary.map(d =>
    `<option value="${d.day}" ${d.day === dayNum ? 'selected' : ''}>Day ${d.day} · ${d.theme}</option>`
  ).join('');
  const typeOptions = [
    ['transport','🚗 交通'],['food','🍜 餐饮'],['activity','🎡 活动'],
    ['leisure','😌 休闲'],['accommodation','🏠 住宿']
  ].map(([v,l]) => `<option value="${v}">${l}</option>`).join('');

  openModal(`
    <div class="modal-title">➕ 添加新活动</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">选择日期</label>
        <select class="form-select" id="newActDay">${dayOptions}</select>
      </div>
      <div class="form-group">
        <label class="form-label">时间</label>
        <input class="form-input" id="newActTime" placeholder="如 09:00">
      </div>
      <div class="form-group">
        <label class="form-label">活动标题</label>
        <input class="form-input" id="newActTitle" placeholder="输入活动名称">
      </div>
      <div class="form-group">
        <label class="form-label">类型</label>
        <select class="form-select" id="newActType">${typeOptions}</select>
      </div>
      <div class="form-group">
        <label class="form-label">Emoji图标</label>
        <input class="form-input" id="newActIcon" placeholder="如 🎯" maxlength="2" value="🎯">
      </div>
      <div class="form-group">
        <label class="form-label">描述</label>
        <textarea class="form-textarea" id="newActDesc" placeholder="活动详情描述"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">小贴士</label>
        <input class="form-input" id="newActTips" placeholder="温馨提示（可选）">
      </div>
      <div class="form-group">
        <label class="form-label">预估费用 (¥)</label>
        <input class="form-input" type="number" id="newActCost" value="0">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewActivity()">添加</button>
      </div>
    </div>`);
}

function saveNewActivity() {
  const dayNum = parseInt(document.getElementById('newActDay').value);
  const newAct = {
    time: document.getElementById('newActTime').value || '12:00',
    type: document.getElementById('newActType').value,
    icon: document.getElementById('newActIcon').value || '🎯',
    title: document.getElementById('newActTitle').value || '新活动',
    desc: document.getElementById('newActDesc').value || '',
    tips: document.getElementById('newActTips').value || '',
    cost: parseInt(document.getElementById('newActCost').value) || 0,
    duration: ''
  };
  const acts = tripData.itinerary[dayNum - 1].activities;
  acts.push(newAct);
  // 按时间排序
  acts.sort((a, b) => a.time.localeCompare(b.time));
  closeModal();
  selectDay(dayNum);
  if (typeof syncItinerary === 'function') syncItinerary();
  showToast('活动已添加 ✓');
}

// ====================================================
// 行程管理：添加/删除天数、编辑主题、清空行程
// ====================================================

// 添加新的一天
function addNewDay() {
  const lastDay = tripData.itinerary[tripData.itinerary.length - 1];
  const lastDate = lastDay ? new Date(lastDay.date) : new Date(tripData.meta.startDate);
  const newDate = new Date(lastDate);
  newDate.setDate(newDate.getDate() + 1);
  const dayOfWeekNames = ['周日','周一','周二','周三','周四','周五','周六'];
  const newDayNum = tripData.itinerary.length + 1;
  const dateStr = newDate.toISOString().split('T')[0];

  openModal(`
    <div class="modal-title">📅 添加第 ${newDayNum} 天</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">日期</label>
        <input class="form-input" id="newDayDate" type="date" value="${dateStr}">
      </div>
      <div class="form-group">
        <label class="form-label">主题标题</label>
        <input class="form-input" id="newDayTheme" placeholder="如：亚龙湾休闲日">
      </div>
      <div class="form-group">
        <label class="form-label">Emoji图标</label>
        <input class="form-input" id="newDayEmoji" placeholder="如 🏖️" maxlength="2" value="🌴">
      </div>
      <div class="form-group">
        <label class="form-label">今日亮点</label>
        <input class="form-input" id="newDayHighlight" placeholder="简单描述今天的亮点活动">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewDay()">添加</button>
      </div>
    </div>`);
}

function saveNewDay() {
  const dateInput = document.getElementById('newDayDate').value;
  const theme = document.getElementById('newDayTheme').value || '自由行程';
  const emoji = document.getElementById('newDayEmoji').value || '🌴';
  const highlight = document.getElementById('newDayHighlight').value || '待定';
  const dayOfWeekNames = ['周日','周一','周二','周三','周四','周五','周六'];
  const d = new Date(dateInput || tripData.meta.startDate);
  const dayOfWeek = dayOfWeekNames[d.getDay()];
  const newDayNum = tripData.itinerary.length + 1;

  tripData.itinerary.push({
    day: newDayNum,
    date: dateInput || d.toISOString().split('T')[0],
    dayOfWeek: dayOfWeek,
    emoji: emoji,
    theme: theme,
    highlight: highlight,
    weather: { icon: '☀️', high: 32, low: 26, desc: '晴' },
    activities: []
  });

  closeModal();
  renderDayList();
  selectDay(newDayNum);
  if (typeof syncItinerary === 'function') syncItinerary();
  showToast(`Day ${newDayNum} 已添加 ✓`);
}

// 删除某天
function deleteDay(dayNum) {
  showConfirm(`确认删除 Day ${dayNum} 的全部行程？`, function() {
    tripData.itinerary.splice(dayNum - 1, 1);
    // 重新编号
    tripData.itinerary.forEach((d, i) => { d.day = i + 1; });
    if (typeof syncItinerary === 'function') syncItinerary();
    renderDayList();
    if (tripData.itinerary.length > 0) {
      selectDay(Math.min(dayNum, tripData.itinerary.length));
    } else {
      document.getElementById('dayDetail').innerHTML = '<div class="day-detail-loading">点击左侧「添加天数」开始规划</div>';
    }
    showToast('已删除 ✓');
  });
}

// 编辑天数标题/主题
function editDayInfo(dayNum) {
  const day = tripData.itinerary[dayNum - 1];
  if (!day) return;
  openModal(`
    <div class="modal-title">✏️ 编辑 Day ${dayNum} 信息</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">日期</label>
        <input class="form-input" id="editDayDate" type="date" value="${day.date}">
      </div>
      <div class="form-group">
        <label class="form-label">主题标题</label>
        <input class="form-input" id="editDayTheme" value="${day.theme}">
      </div>
      <div class="form-group">
        <label class="form-label">Emoji图标</label>
        <input class="form-input" id="editDayEmoji" maxlength="2" value="${day.emoji}">
      </div>
      <div class="form-group">
        <label class="form-label">今日亮点</label>
        <input class="form-input" id="editDayHighlight" value="${day.highlight || ''}">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveDayInfo(${dayNum})">保存</button>
      </div>
    </div>`);
}

function saveDayInfo(dayNum) {
  const day = tripData.itinerary[dayNum - 1];
  const dayOfWeekNames = ['周日','周一','周二','周三','周四','周五','周六'];
  day.date = document.getElementById('editDayDate').value || day.date;
  day.theme = document.getElementById('editDayTheme').value || day.theme;
  day.emoji = document.getElementById('editDayEmoji').value || day.emoji;
  day.highlight = document.getElementById('editDayHighlight').value || day.highlight;
  const d = new Date(day.date);
  day.dayOfWeek = dayOfWeekNames[d.getDay()];
  closeModal();
  renderDayList();
  selectDay(dayNum);
  if (typeof syncItinerary === 'function') syncItinerary();
  showToast('已保存 ✓');
}

// 清空全部行程
function clearAllItinerary() {
  showConfirm('确认清空所有行程？此操作不可撤销！', function() {
    tripData.itinerary = [];
    if (typeof syncItinerary === 'function') syncItinerary();
    renderDayList();
    document.getElementById('dayDetail').innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:var(--text-light)">
        <div style="font-size:48px;margin-bottom:16px">📋</div>
        <div style="font-size:16px;font-weight:600;margin-bottom:8px">行程已清空</div>
        <div style="font-size:13px;margin-bottom:20px">点击左侧「添加天数」开始规划你们的旅程</div>
        <button class="btn-primary" onclick="addNewDay()">📅 添加第一天</button>
      </div>`;
    showToast('行程已清空');
  });
}

// ====================================================
// 工具函数
// ====================================================
function formatMoney(num) {
  if (!num && num !== 0) return '¥0';
  return '¥' + num.toLocaleString();
}

function showToast(msg) {
  const existing = document.getElementById('toast-msg');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'toast-msg';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(0);
    background:#2D3436;color:white;padding:10px 24px;border-radius:24px;
    font-size:14px;font-weight:600;z-index:9999;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    animation:toastIn 0.3s ease;
  `;
  document.head.insertAdjacentHTML('beforeend',
    '<style>@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}</style>');
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// 自定义确认弹窗（替代 confirm()，移动端兼容）
function showConfirm(msg, onConfirm) {
  // 如果已有确认框，先移除
  const old = document.getElementById('confirm-dialog');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'confirm-dialog';
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:10000;
    display:flex;align-items:center;justify-content:center;
  `;
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:16px;padding:28px 24px 20px;max-width:320px;width:88%;text-align:center;box-shadow:0 8px 32px rgba(0,0,0,0.18);">
      <div style="font-size:32px;margin-bottom:12px;">🗑️</div>
      <div style="font-size:16px;font-weight:600;color:#2d3436;margin-bottom:20px;">${msg}</div>
      <div style="display:flex;gap:10px;">
        <button id="confirm-no"  style="flex:1;padding:12px;border:1.5px solid #ddd;background:#f8f9fa;border-radius:10px;font-size:15px;font-weight:600;cursor:pointer;color:#636e72;">取消</button>
        <button id="confirm-yes" style="flex:2;padding:12px;border:none;background:#e74c3c;border-radius:10px;font-size:15px;font-weight:700;cursor:pointer;color:#fff;">确认删除</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById('confirm-yes').onclick = function() {
    overlay.remove();
    onConfirm();
  };
  document.getElementById('confirm-no').onclick = function() {
    overlay.remove();
  };
  // 点遮罩也关闭
  overlay.onclick = function(e) {
    if (e.target === overlay) overlay.remove();
  };
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleFab() {
  appState.fabOpen = !appState.fabOpen;
  const items = document.getElementById('fabItems');
  if (items) items.classList.toggle('open', appState.fabOpen);
}

function exportPDF() {
  showToast('正在准备打印...');
  setTimeout(() => window.print(), 500);
}

function shareTrip() {
  const text = `🌴 海南七日慢游行程\n时间：2026年5月11日–17日\n人员：9人独栋别墅\n出发：珠海直飞三亚\n\n行程详情已在旅行规划软件中完成！`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast('行程摘要已复制到剪贴板 📋'));
  } else {
    showToast('复制功能在此环境暂不支持');
  }
}

// 打开地图搜索（高德地图）
function openMap(query) {
  const encodedQ = encodeURIComponent(query + ' 三亚');
  const url = `https://uri.amap.com/search?keyword=${encodedQ}&src=hainan-trip&callnative=0`;
  window.open(url, '_blank');
}

function quickAddActivity() {
  addActivity(appState.selectedDay);
}

function printDay() {
  window.print();
}

// ====================================================
// 身份选择 & 用户系统
// ====================================================

// 9位成员配置（与 data.js 中的成员对应，颜色/头像可自定义）
const TRIP_MEMBERS = [
  { name: '小雅', avatar: '👩', color: '#FF6B9D' },
  { name: '小敏', avatar: '👩‍🦰', color: '#FF9F43' },
  { name: '小林', avatar: '👩‍🦱', color: '#A29BFE' },
  { name: '小婷', avatar: '👩‍🦳', color: '#00CEC9' },
  { name: '小慧', avatar: '👩‍🦲', color: '#00B894' },
  { name: '阿明', avatar: '👨', color: '#0099FF' },
  { name: '阿强', avatar: '👨‍🦰', color: '#6C5CE7' },
  { name: '阿杰', avatar: '👨‍🦱', color: '#E17055' },
  { name: '阿伟', avatar: '👨‍🦳', color: '#FDCB6E' },
];

function renderIdentityScreen() {
  const container = document.getElementById('identityMembers');
  if (!container) return;
  // 优先用 tripData.members（Firebase同步的），无则用 TRIP_MEMBERS
  const members = (tripData.members && tripData.members.length > 0) ? tripData.members : TRIP_MEMBERS;
  container.innerHTML = members.map(m => `
    <button class="identity-member-btn" onclick="selectIdentity('${m.name}')">
      <span class="identity-member-avatar">${m.emoji || m.avatar || '👤'}</span>
      <span>${m.name}</span>
      ${m.role ? `<span style="font-size:10px;color:#aaa;display:block;margin-top:2px">${m.role}</span>` : ''}
    </button>
  `).join('');
}

function selectIdentity(name) {
  // 先从 tripData.members 找，再从 TRIP_MEMBERS 找
  const allMembers = (tripData.members && tripData.members.length > 0) ? tripData.members : TRIP_MEMBERS;
  const member = allMembers.find(m => m.name === name) || { name, avatar: '👤', emoji: '👤', color: '#0099FF' };
  const userData = {
    name: member.name,
    avatar: member.emoji || member.avatar || '👤',
    color: member.color || '#0099FF',
    gender: member.gender || ''
  };
  localStorage.setItem('hainan_user', JSON.stringify(userData));
  if (typeof setSyncUser === 'function') setSyncUser(userData);
  updateUserBadge(userData);
  const screen = document.getElementById('identityScreen');
  if (screen) screen.style.display = 'none';
  if (typeof setOnlineStatus === 'function') setOnlineStatus(userData);
  showToast(`欢迎，${userData.avatar} ${userData.name}！`);
}

function updateUserBadge(member) {
  const avatarEl = document.getElementById('userAvatarTop');
  const nameEl = document.getElementById('userNameTop');
  if (avatarEl) avatarEl.textContent = member.avatar;
  if (nameEl) nameEl.textContent = member.name;
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem('hainan_user');
    return raw ? JSON.parse(raw) : null;
  } catch(e) { return null; }
}

function showUserSwitch() {
  const currentUser = getCurrentUser();
  const allMembers = (tripData.members && tripData.members.length > 0) ? tripData.members : TRIP_MEMBERS;
  const html = `
    <div class="modal-header" style="padding-bottom:12px;border-bottom:1px solid #f0f0f0;margin-bottom:12px">
      <h3 style="margin:0;font-size:17px;font-weight:700">👤 切换身份</h3>
      ${currentUser ? `<div style="font-size:12px;color:#aaa;margin-top:4px">当前：${currentUser.avatar} ${currentUser.name}</div>` : ''}
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-height:55vh;overflow-y:auto">
      ${allMembers.map(m => {
        const isMe = currentUser && currentUser.name === m.name;
        const avatar = m.emoji || m.avatar || '👤';
        const color = m.color || '#0099FF';
        return `
        <button onclick="selectIdentity('${m.name}');closeModal()"
          style="border:2px solid ${isMe ? color : '#eee'};border-radius:14px;padding:12px 8px;background:${isMe ? color+'10' : '#fafafa'};cursor:pointer;position:relative;transition:all .2s"
          onmouseover="this.style.borderColor='${color}'" onmouseout="this.style.borderColor='${isMe ? color : '#eee'}'">
          ${isMe ? `<div style="position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%;background:${color}"></div>` : ''}
          <div style="font-size:28px;margin-bottom:6px">${avatar}</div>
          <div style="font-size:13px;font-weight:700;color:#222">${m.name}${isMe ? ' ✓' : ''}</div>
          ${m.role ? `<div style="font-size:10px;color:#aaa;margin-top:2px">${m.role}</div>` : ''}
        </button>`;
      }).join('')}
    </div>
    <div style="margin-top:14px;display:flex;gap:8px">
      <button class="btn-cancel" onclick="closeModal()" style="flex:1">取消</button>
      ${currentUser ? `<button onclick="logoutUser()" style="flex:1;padding:10px;border-radius:10px;border:none;background:#fff0f0;color:#e74c3c;font-size:14px;font-weight:600;cursor:pointer">🚪 退出登录</button>` : ''}
    </div>
  `;
  const modalBox = document.getElementById('modalBox');
  if (modalBox) modalBox.innerHTML = html;
  openModal();
}

function logoutUser() {
  localStorage.removeItem('hainan_user');
  syncState.currentUser = null;
  closeModal();
  // 重新显示身份选择蒙层
  renderIdentityScreen();
  const screen = document.getElementById('identityScreen');
  if (screen) screen.style.display = 'flex';
  showToast('已退出登录');
}

// ====================================================
// 编辑资料
// ====================================================

const AVATAR_OPTIONS = {
  female: ['👩','👩‍🦰','👩‍🦱','👩‍🦳','👩‍🦲','🧕','👸','🧝‍♀️','🧜‍♀️','🧚‍♀️','🙋‍♀️','💁‍♀️','🙆‍♀️','🤷‍♀️','🧘‍♀️'],
  male:   ['👨','👨‍🦰','👨‍🦱','👨‍🦳','👨‍🦲','🧔','🤵','🧙‍♂️','🧛‍♂️','🦸‍♂️','🙋‍♂️','💁‍♂️','🙆‍♂️','🤷‍♂️','🧘‍♂️'],
  neutral:['🧑','🧑‍🦰','🧑‍🦱','🧑‍🦳','🧑‍🦲','🥷','🧑‍🎤','🧑‍🚀','🧑‍🍳','🤖']
};

function showEditProfile(memberName) {
  const member = TRIP_MEMBERS.find(m => m.name === memberName);
  const storedUser = getCurrentUser();
  // 合并：以 TRIP_MEMBERS 为基础，再用 localStorage 覆盖
  const user = { ...member, ...storedUser };
  const gender = user.gender || '';

  const html = `
    <div class="modal-header"><h3>✏️ 编辑资料</h3></div>
    <div style="padding:12px 4px;max-height:70vh;overflow-y:auto">

      <!-- 修改名字 -->
      <div style="margin-bottom:16px">
        <label style="font-size:13px;font-weight:600;color:var(--text-secondary);display:block;margin-bottom:6px">昵称</label>
        <input id="editProfileName" type="text" value="${user.name}" maxlength="10"
          style="width:100%;padding:10px 14px;border:2px solid var(--border);border-radius:12px;font-size:15px;outline:none;transition:border-color .2s"
          onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='var(--border)'" />
      </div>

      <!-- 选择性别 -->
      <div style="margin-bottom:16px">
        <label style="font-size:13px;font-weight:600;color:var(--text-secondary);display:block;margin-bottom:8px">性别</label>
        <div style="display:flex;gap:8px">
          ${['男','女','不透露'].map(g => `
            <button onclick="selectEditGender(this,'${g}')" class="gender-btn"
              data-gender="${g}"
              style="flex:1;padding:8px 0;border-radius:10px;border:2px solid ${gender===g ? 'var(--primary)' : 'var(--border)'};
                background:${gender===g ? 'var(--primary)' : 'transparent'};
                color:${gender===g ? '#fff' : 'var(--text)'};font-size:14px;font-weight:600;cursor:pointer;transition:all .2s">
              ${g === '男' ? '♂️ ' : g === '女' ? '♀️ ' : '🙈 '} ${g}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- 选择头像 -->
      <div style="margin-bottom:16px">
        <label style="font-size:13px;font-weight:600;color:var(--text-secondary);display:block;margin-bottom:8px">选择头像</label>

        <!-- 当前头像预览 -->
        <div style="text-align:center;margin-bottom:10px">
          <span id="editAvatarPreview" style="font-size:48px;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.15))">${user.avatar}</span>
        </div>

        <!-- 女生头像 -->
        <div style="margin-bottom:6px">
          <span style="font-size:11px;color:var(--text-light);font-weight:600">♀️ 女生</span>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">
            ${AVATAR_OPTIONS.female.map(e => `
              <button onclick="selectEditAvatar(this,'${e}')" class="avatar-pick-btn"
                data-avatar="${e}"
                style="width:38px;height:38px;border-radius:10px;border:2px solid ${user.avatar===e ? 'var(--primary)' : 'transparent'};
                  background:${user.avatar===e ? 'var(--bg-card,#f0f0f0)' : 'transparent'};font-size:22px;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center">
                ${e}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- 男生头像 -->
        <div style="margin-bottom:6px">
          <span style="font-size:11px;color:var(--text-light);font-weight:600">♂️ 男生</span>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">
            ${AVATAR_OPTIONS.male.map(e => `
              <button onclick="selectEditAvatar(this,'${e}')" class="avatar-pick-btn"
                data-avatar="${e}"
                style="width:38px;height:38px;border-radius:10px;border:2px solid ${user.avatar===e ? 'var(--primary)' : 'transparent'};
                  background:${user.avatar===e ? 'var(--bg-card,#f0f0f0)' : 'transparent'};font-size:22px;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center">
                ${e}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- 中性头像 -->
        <div>
          <span style="font-size:11px;color:var(--text-light);font-weight:600">🌟 其他</span>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">
            ${AVATAR_OPTIONS.neutral.map(e => `
              <button onclick="selectEditAvatar(this,'${e}')" class="avatar-pick-btn"
                data-avatar="${e}"
                style="width:38px;height:38px;border-radius:10px;border:2px solid ${user.avatar===e ? 'var(--primary)' : 'transparent'};
                  background:${user.avatar===e ? 'var(--bg-card,#f0f0f0)' : 'transparent'};font-size:22px;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center">
                ${e}
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div style="display:flex;gap:10px;margin-top:8px">
        <button class="btn-cancel" onclick="closeModal()" style="flex:1">取消</button>
        <button onclick="saveProfile('${memberName}')" style="flex:1;padding:10px 0;border-radius:12px;border:none;
          background:var(--primary);color:#fff;font-size:15px;font-weight:600;cursor:pointer">保存</button>
      </div>
    </div>
  `;
  const modalBox = document.getElementById('modalBox');
  if (modalBox) modalBox.innerHTML = html;
  openModal();
}

function selectEditGender(btn, gender) {
  document.querySelectorAll('.gender-btn').forEach(b => {
    b.style.borderColor = 'var(--border)';
    b.style.background = 'transparent';
    b.style.color = 'var(--text)';
  });
  btn.style.borderColor = 'var(--primary)';
  btn.style.background = 'var(--primary)';
  btn.style.color = '#fff';
  btn.dataset.selected = 'true';
}

function selectEditAvatar(btn, avatar) {
  document.querySelectorAll('.avatar-pick-btn').forEach(b => {
    b.style.borderColor = 'transparent';
    b.style.background = 'transparent';
  });
  btn.style.borderColor = 'var(--primary)';
  btn.style.background = 'var(--bg-card,#f0f0f0)';
  const preview = document.getElementById('editAvatarPreview');
  if (preview) preview.textContent = avatar;
}

function saveProfile(originalName) {
  const nameInput = document.getElementById('editProfileName');
  const newName = (nameInput ? nameInput.value.trim() : '').replace(/['"<>]/g, '');
  if (!newName) { showToast('昵称不能为空'); return; }

  // 获取选中的性别
  const genderBtn = document.querySelector('.gender-btn[data-selected="true"]') || document.querySelector('.gender-btn[data-gender]');
  const gender = genderBtn ? genderBtn.dataset.gender : '';

  // 获取选中的头像
  const avatarBtn = document.querySelector('.avatar-pick-btn[style*="border-color: var(--primary)"], .avatar-pick-btn[style*="border-color:var(--primary)"]');
  let newAvatar;
  if (avatarBtn) {
    newAvatar = avatarBtn.dataset.avatar;
  } else {
    const preview = document.getElementById('editAvatarPreview');
    newAvatar = preview ? preview.textContent : '👤';
  }

  // 更新 TRIP_MEMBERS（按原名匹配）
  const idx = TRIP_MEMBERS.findIndex(m => m.name === originalName);
  if (idx >= 0) {
    TRIP_MEMBERS[idx].name = newName;
    TRIP_MEMBERS[idx].avatar = newAvatar;
    TRIP_MEMBERS[idx].gender = gender;
  }

  // 保存到 localStorage
  const userData = { name: newName, avatar: newAvatar, color: idx >= 0 ? TRIP_MEMBERS[idx].color : '#0099FF', gender };
  localStorage.setItem('hainan_user', JSON.stringify(userData));

  // 同步到 cloud/sync 层
  if (typeof setSyncUser === 'function') setSyncUser(userData);

  // 更新顶部头像和名字
  updateUserBadge(userData);

  // 更新在线状态
  if (typeof setOnlineStatus === 'function') setOnlineStatus(userData);

  closeModal();
  showToast('✅ 资料已更新');
}

// ====================================================
// Tab 切换（同步顶部导航 + 底部导航高亮）
// ====================================================
function switchTab(tabName) {
  // 调用原有逻辑（此处直接内联，避免引用丢失）
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
  const content = document.getElementById('tab-' + tabName);
  if (content) content.classList.add('active');
  const btn = document.querySelector('.nav-btn[data-tab="' + tabName + '"]');
  if (btn) btn.classList.add('active');
  appState.activeTab = tabName;

  // 同步底部导航
  document.querySelectorAll('.bnav-btn').forEach(el => el.classList.remove('active'));
  const bBtn = document.querySelector('.bnav-btn[data-tab="' + tabName + '"]');
  if (bBtn) bBtn.classList.add('active');

  // 按需渲染各Tab
  if (tabName === 'members') {
    if (typeof _showSyncBanner === 'function') _showSyncBanner(syncState && !syncState.useLocal ? 'online' : 'local');
    if (typeof renderMembers === 'function') renderMembers();
    if (typeof renderRolesTable === 'function') renderRolesTable();
    if (typeof renderSeatingPlan === 'function') renderSeatingPlan();
  }
  if (tabName === 'budget') {
    if (typeof renderBudget === 'function') renderBudget();
  }
  if (tabName === 'packing') {
    if (typeof renderPacking === 'function') renderPacking();
  }
  if (tabName === 'villa') {
    if (typeof renderVilla === 'function') renderVilla();
    if (typeof renderRoomAssignment === 'function') renderRoomAssignment();
    if (typeof renderVillaRules === 'function') renderVillaRules();
    if (typeof renderShoppingList === 'function') renderShoppingList();
  }
  if (tabName === 'food') {
    if (typeof renderFood === 'function') renderFood('all');
  }
  if (tabName === 'notes') {
    if (typeof renderNotes === 'function') renderNotes();
    if (typeof renderTips === 'function') renderTips();
    if (typeof renderEmergencyContacts === 'function') renderEmergencyContacts();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 更多菜单
function showMoreMenu() {
  document.getElementById('moreMenuOverlay')?.classList.add('open');
  document.getElementById('moreMenu')?.classList.add('open');
}
function hideMoreMenu() {
  document.getElementById('moreMenuOverlay')?.classList.remove('open');
  document.getElementById('moreMenu')?.classList.remove('open');
}

// ====================================================
// ====================================================
// 初始化
// ====================================================
function initApp() {
  const screen = document.getElementById('identityScreen');
  const app = document.getElementById('app');

  // 初始化实时同步（sync.js）
  if (typeof initSync === 'function') initSync();

  // 检查是否已有存储的用户身份
  const storedUser = typeof getSyncUser === 'function' ? getSyncUser() : null;
  if (storedUser) {
    if (typeof setSyncUser === 'function') setSyncUser(storedUser);
    updateUserBadge(storedUser);
    if (screen) screen.style.display = 'none';
    if (app) app.classList.remove('app-hidden');
    if (typeof setOnlineStatus === 'function') setOnlineStatus(storedUser);
  } else {
    renderIdentityScreen();
    if (app) app.classList.remove('app-hidden');
    if (screen) screen.style.display = 'flex';
    // Firebase 连接后重新渲染成员列表（以便身份选择页显示 Firebase 里的成员）
    setTimeout(() => {
      if (!syncState.useLocal && tripData.members && tripData.members.length > 0) {
        renderIdentityScreen();
      }
    }, 1500);
  }

  // 渲染主内容
  renderOverview();
  renderItinerary();

  // 更新顶部天气mini
  if (tripData.weather && tripData.weather[0]) {
    const tempEl = document.getElementById('tempMini');
    if (tempEl) tempEl.textContent = tripData.weather[0].high + '°C';
  }

  // 同步状态提示
  if (typeof updateSyncBar === 'function') updateSyncBar();
}

document.addEventListener('DOMContentLoaded', initApp);
