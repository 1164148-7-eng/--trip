// ====================================================
// 海南七日旅行 - 功能模块 (app-features.js)
// 包含：打包清单、别墅、美食、笔记Tab的渲染逻辑
// ====================================================

// ====================================================
// 打包清单 Tab
// ====================================================

/**
 * 渲染打包清单 - 按分类展示所有物品
 */
function renderPacking() {
  const grid = document.getElementById('packingGrid');
  if (!grid) return;

  let html = '';

  appState.packingData.forEach((category, categoryIdx) => {
    const checkedCount = category.items.filter(item => item.checked).length;
    const totalCount = category.items.length;

    html += `
      <div class="packing-category">
        <div class="pack-cat-header">
          <div class="pack-cat-title">
            <span class="pack-cat-icon">${category.icon}</span>
            <span>${category.category}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="pack-cat-count" style="color: ${category.color}">${checkedCount}/${totalCount}</span>
            <button onclick="deletePackingCategory(${categoryIdx})" title="删除分类" style="font-size:11px;padding:2px 7px;border-radius:8px;border:none;background:#ffe4e4;cursor:pointer;color:#e55;opacity:.7">🗑️</button>
          </div>
        </div>
        <div class="pack-items">
          ${category.items.map((item, itemIdx) => `
            <div class="pack-item ${item.checked ? 'checked' : ''}" style="position:relative;padding-right:32px">
              <div onclick="togglePackItem(${categoryIdx}, ${itemIdx})" style="display:flex;align-items:center;gap:8px;flex:1;cursor:pointer">
                <div class="pack-checkbox">${item.checked ? '✓' : ''}</div>
                <span class="pack-item-name">${item.name}</span>
                ${item.essential ? '<span class="essential-badge">必备</span>' : ''}
              </div>
              <button onclick="deletePackingItem(${categoryIdx},${itemIdx})" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:11px;padding:1px 6px;border-radius:6px;border:none;background:transparent;cursor:pointer;color:#ccc;opacity:.6" title="删除">×</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
  updatePackingProgress();
}

/**
 * 切换物品勾选状态
 */
function togglePackItem(categoryIdx, itemIdx) {
  const item = appState.packingData[categoryIdx].items[itemIdx];
  item.checked = !item.checked;
  if (typeof syncPacking === 'function') syncPacking();
  renderPacking();
}

/**
 * 更新打包进度条
 */
function updatePackingProgress() {
  let totalItems = 0;
  let checkedItems = 0;

  appState.packingData.forEach(category => {
    totalItems += category.items.length;
    checkedItems += category.items.filter(item => item.checked).length;
  });

  const percentage = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;
  const packingFill = document.getElementById('packingFill');
  const packingCount = document.getElementById('packingCount');

  if (packingFill) {
    packingFill.style.width = percentage + '%';
  }
  if (packingCount) {
    packingCount.textContent = `${checkedItems}/${totalItems}`;
  }
}

/**
 * 添加打包物品
 */
function addPackingItem() {
  // 构建分类选择选项
  const categoryOptions = appState.packingData.map((cat, idx) => 
    `<option value="${idx}">${cat.icon} ${cat.category}</option>`
  ).join('');

  const html = `
    <div class="modal-title">添加打包物品</div>
    <form class="modal-form" onsubmit="saveNewPackingItem(event)">
      <div class="form-group">
        <label class="form-label">选择分类</label>
        <select class="form-select" id="newPackingCategory" required>
          ${categoryOptions}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">物品名称</label>
        <input type="text" class="form-input" id="newPackingName" placeholder="请输入物品名称" required>
      </div>
      <div class="form-group">
        <label class="form-label">是否为必备物品</label>
        <div style="display: flex; gap: 12px; align-items: center;">
          <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
            <input type="checkbox" id="newPackingEssential" style="width: 16px; height: 16px;">
            <span style="font-size: 13px;">必备物品</span>
          </label>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-cancel" onclick="closeModal()">取消</button>
        <button type="submit" class="btn-primary">添加</button>
      </div>
    </form>
  `;

  openModal(html);
}

/**
 * 保存新添加的打包物品
 */
function saveNewPackingItem(event) {
  event.preventDefault();
  
  const categoryIdx = parseInt(document.getElementById('newPackingCategory').value);
  const name = document.getElementById('newPackingName').value.trim();
  const essential = document.getElementById('newPackingEssential').checked;

  if (!name) return;

  const newItem = {
    id: Date.now(),
    name: name,
    checked: false,
    essential: essential
  };

  appState.packingData[categoryIdx].items.push(newItem);
  if (typeof syncPacking === 'function') syncPacking();
  closeModal();
  renderPacking();
  if (typeof showToast === 'function') showToast('已添加 ✓');
}


// ====================================================
// 别墅 Tab
// ====================================================

/**
 * 渲染别墅信息
 */
function renderVilla() {
  const container = document.getElementById('villaInfo');
  if (!container) return;

  const villa = tripData.villa;
  
  const html = `
    <div class="villa-name">${villa.name}</div>
    <div class="villa-address">📍 ${villa.address}</div>
    <div class="villa-meta">
      <span class="villa-tag">🏷️ 入住: ${villa.checkIn}</span>
      <span class="villa-tag">🏷️ 退房: ${villa.checkOut}</span>
      <span class="villa-tag">💰 每晚 ¥${villa.pricePerNight.toLocaleString()}</span>
      <span class="villa-tag">💵 总价 ¥${villa.totalPrice.toLocaleString()}</span>
    </div>
    <div class="villa-facilities">
      ${villa.facilities.map(f => `<span class="facility-tag">${f}</span>`).join('')}
    </div>
  `;

  container.innerHTML = html;
}

/**
 * 渲染房间分配（可编辑版）
 */
function renderRoomAssignment() {
  const container = document.getElementById('roomAssignment');
  if (!container) return;

  const rooms = tripData.villa.rooms;

  if (!rooms || rooms.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:40px 20px;color:#aaa">
        <div style="font-size:40px;margin-bottom:12px">🛏️</div>
        <div style="font-size:14px;margin-bottom:16px">还没有房间，点击「+ 添加房间」开始分配</div>
      </div>`;
    return;
  }

  const html = rooms.map((room, idx) => `
    <div class="room-card" style="position:relative">
      <div style="position:absolute;top:10px;right:10px;display:flex;gap:6px">
        <button onclick="editRoom(${idx})" style="font-size:11px;padding:3px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#555">✏️ 编辑</button>
        <button onclick="deleteRoom(${idx})" style="font-size:11px;padding:3px 8px;border-radius:10px;border:none;background:#ffe4e4;cursor:pointer;color:#e55">🗑️</button>
      </div>
      <div class="room-icon">🛏️</div>
      <div class="room-info">
        <div class="room-name">${room.name}</div>
        <div class="room-type">${room.type}${room.size ? ' · ' + room.size : ''}${room.floor ? ' · ' + room.floor + 'F' : ''}</div>
        ${room.features && room.features.length > 0 ? `
        <div class="room-features" style="margin-bottom: 8px;">
          ${room.features.map(f => `<span style="background:var(--bg);padding:2px 8px;border-radius:4px;font-size:11px;margin-right:4px">${f}</span>`).join('')}
        </div>` : ''}
        <div class="room-people" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px">
          ${(room.occupants || []).map((name, pIdx) => {
            const m = (tripData.members || []).find(x => x.name === name);
            const color = m ? m.color : '#888';
            const emoji = m ? (m.emoji || m.avatar || '👤') : '👤';
            return `<span style="background:${color}18;color:${color};padding:3px 10px;border-radius:10px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:4px">
              ${emoji} ${name}
              <span onclick="removePerson(${idx},${pIdx})" style="cursor:pointer;opacity:.5;font-size:14px;line-height:1;margin-left:2px">×</span>
            </span>`;
          }).join('')}
          <button onclick="addPersonToRoom(${idx})" style="font-size:11px;padding:3px 10px;border-radius:10px;border:1px dashed #ccc;background:transparent;cursor:pointer;color:#888">+ 加人</button>
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = html;
}

/**
 * 添加房间
 */
function addRoom() {
  const html = `
    <div class="modal-title">🛏️ 添加房间</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">房间名称</label>
        <input class="form-input" id="newRoomName" placeholder="如：主卧·海景房">
      </div>
      <div class="form-group">
        <label class="form-label">房间类型</label>
        <input class="form-input" id="newRoomType" placeholder="如：大床房、双床房" list="roomTypeList">
        <datalist id="roomTypeList">
          <option value="大床房"><option value="双床房"><option value="单人间"><option value="上下铺">
        </datalist>
      </div>
      <div class="form-group">
        <label class="form-label">面积（可选）</label>
        <input class="form-input" id="newRoomSize" placeholder="如：30㎡">
      </div>
      <div class="form-group">
        <label class="form-label">楼层（可选）</label>
        <input class="form-input" id="newRoomFloor" placeholder="如：2（2楼）" type="number" min="1">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewRoom()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function saveNewRoom() {
  const name = document.getElementById('newRoomName').value.trim();
  if (!name) { showToast('请输入房间名称'); return; }
  const room = {
    name,
    type: document.getElementById('newRoomType').value.trim() || '标准间',
    size: document.getElementById('newRoomSize').value.trim(),
    floor: document.getElementById('newRoomFloor').value.trim(),
    features: [],
    occupants: []
  };
  tripData.villa.rooms.push(room);
  if (typeof syncVilla === 'function') syncVilla();
  closeModal();
  renderRoomAssignment();
  showToast('房间已添加 ✓');
}

/**
 * 编辑房间
 */
function editRoom(idx) {
  const room = tripData.villa.rooms[idx];
  if (!room) return;
  const html = `
    <div class="modal-title">✏️ 编辑房间</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">房间名称</label>
        <input class="form-input" id="editRoomName" value="${room.name}">
      </div>
      <div class="form-group">
        <label class="form-label">房间类型</label>
        <input class="form-input" id="editRoomType" value="${room.type || ''}" placeholder="大床房、双床房…">
      </div>
      <div class="form-group">
        <label class="form-label">面积</label>
        <input class="form-input" id="editRoomSize" value="${room.size || ''}">
      </div>
      <div class="form-group">
        <label class="form-label">楼层</label>
        <input class="form-input" id="editRoomFloor" value="${room.floor || ''}" type="number" min="1">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveEditRoom(${idx})">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveEditRoom(idx) {
  const room = tripData.villa.rooms[idx];
  room.name = document.getElementById('editRoomName').value.trim() || room.name;
  room.type = document.getElementById('editRoomType').value.trim() || room.type;
  room.size = document.getElementById('editRoomSize').value.trim();
  room.floor = document.getElementById('editRoomFloor').value.trim();
  if (typeof syncVilla === 'function') syncVilla();
  closeModal();
  renderRoomAssignment();
  showToast('已保存 ✓');
}

/**
 * 删除房间
 */
function deleteRoom(idx) {
  showConfirm(`确认删除「${tripData.villa.rooms[idx].name}」？`, function() {
    tripData.villa.rooms.splice(idx, 1);
    if (typeof syncVilla === 'function') syncVilla();
    renderRoomAssignment();
    showToast('已删除');
  });
}

/**
 * 给房间加人
 */
function addPersonToRoom(roomIdx) {
  const room = tripData.villa.rooms[roomIdx];
  const allMembers = tripData.members || [];
  const available = allMembers.filter(m => !(room.occupants || []).includes(m.name));

  if (available.length === 0) {
    showToast('所有成员都已分配到该房间了');
    return;
  }

  const html = `
    <div class="modal-title">➕ 添加人员到「${room.name}」</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:12px 0;max-height:60vh;overflow-y:auto">
      ${available.map(m => `
        <button onclick="confirmAddPerson(${roomIdx},'${m.name}');closeModal()"
          style="border:2px solid ${m.color}30;border-radius:12px;padding:12px 8px;background:#fafafa;cursor:pointer;transition:all .2s"
          onmouseover="this.style.borderColor='${m.color}'" onmouseout="this.style.borderColor='${m.color}30'">
          <div style="font-size:26px;margin-bottom:6px">${m.emoji || m.avatar || '👤'}</div>
          <div style="font-size:13px;font-weight:700;color:#222">${m.name}</div>
          ${m.role ? `<div style="font-size:10px;color:#aaa;margin-top:2px">${m.role}</div>` : ''}
        </button>
      `).join('')}
    </div>
    <button class="btn-cancel" onclick="closeModal()" style="width:100%;margin-top:8px">取消</button>
  `;
  openModal(html);
}

function confirmAddPerson(roomIdx, personName) {
  const room = tripData.villa.rooms[roomIdx];
  if (!room.occupants) room.occupants = [];
  if (!room.occupants.includes(personName)) {
    room.occupants.push(personName);
    if (typeof syncVilla === 'function') syncVilla();
    renderRoomAssignment();
    showToast(`${personName} 已加入 ${room.name} ✓`);
  }
}

function removePerson(roomIdx, personIdx) {
  const room = tripData.villa.rooms[roomIdx];
  const name = room.occupants[personIdx];
  room.occupants.splice(personIdx, 1);
  if (typeof syncVilla === 'function') syncVilla();
  renderRoomAssignment();
  showToast(`${name} 已移出`);
}

/**
 * 编辑别墅规则
 */
function editVillaRules() {
  const rules = tripData.villa.rules || [];
  const html = `
    <div class="modal-title">📋 编辑别墅规则</div>
    <div class="modal-form">
      <div id="rulesEditList" style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow-y:auto;margin-bottom:12px">
        ${rules.map((r, i) => `
          <div style="display:flex;gap:8px;align-items:center">
            <input class="form-input" value="${r}" id="rule_${i}" style="flex:1;margin:0">
            <button onclick="removeRuleInput(${i})" style="padding:6px 10px;border:none;background:#ffe4e4;border-radius:8px;cursor:pointer;color:#e55;font-size:14px;flex-shrink:0">×</button>
          </div>
        `).join('')}
      </div>
      <button onclick="addRuleInput()" style="width:100%;padding:10px;border:1px dashed #ccc;border-radius:10px;background:transparent;cursor:pointer;color:#888;font-size:13px">+ 添加规则</button>
      <div class="modal-actions" style="margin-top:14px">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveVillaRules()">保存</button>
      </div>
    </div>`;
  openModal(html);
  window._ruleCount = rules.length;
}

function addRuleInput() {
  const list = document.getElementById('rulesEditList');
  if (!list) return;
  const idx = window._ruleCount || list.children.length;
  const div = document.createElement('div');
  div.style.cssText = 'display:flex;gap:8px;align-items:center';
  div.innerHTML = `
    <input class="form-input" placeholder="输入规则内容" id="rule_${idx}" style="flex:1;margin:0">
    <button onclick="this.parentElement.remove()" style="padding:6px 10px;border:none;background:#ffe4e4;border-radius:8px;cursor:pointer;color:#e55;font-size:14px;flex-shrink:0">×</button>
  `;
  list.appendChild(div);
  window._ruleCount = idx + 1;
}

function removeRuleInput(idx) {
  const input = document.getElementById('rule_' + idx);
  if (input) input.parentElement.remove();
}

function saveVillaRules() {
  const inputs = document.querySelectorAll('#rulesEditList input');
  const rules = Array.from(inputs).map(i => i.value.trim()).filter(Boolean);
  tripData.villa.rules = rules;
  if (typeof syncVilla === 'function') syncVilla();
  closeModal();
  renderVillaRules();
  showToast('规则已保存 ✓');
}

/**
 * 渲染别墅规则
 */
function renderVillaRules() {
  const container = document.getElementById('villaRules');
  if (!container) return;

  const rules = tripData.villa.rules;

  const html = rules.map((rule, idx) => `
    <div class="rule-item">
      <span class="rule-num">${idx + 1}.</span>
      <span>${rule}</span>
    </div>
  `).join('');

  container.innerHTML = html;
}

/**
 * 渲染采购清单
 */
function renderShoppingList() {
  const container = document.getElementById('shoppingList');
  if (!container) return;

  const items = appState.villaShoppingData;

  if (items.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🛒</div>暂无采购清单</div>';
    return;
  }

  // 按分类分组显示
  const groupedItems = {};
  items.forEach((item, idx) => {
    const cat = item.category || '其他';
    if (!groupedItems[cat]) groupedItems[cat] = [];
    groupedItems[cat].push({ ...item, idx });
  });

  let html = '';
  Object.keys(groupedItems).forEach(cat => {
    const catItems = groupedItems[cat];
    const checkedCount = catItems.filter(i => i.checked).length;
    
    html += `
      <div style="grid-column: 1 / -1; font-size: 13px; font-weight: 600; color: var(--text-light); margin-top: 8px;">
        ${cat} (${checkedCount}/${catItems.length})
      </div>
    `;
    
    catItems.forEach(item => {
      html += `
        <div class="shop-item ${item.checked ? 'checked' : ''}" onclick="toggleShopItem(${item.idx})">
          <div class="shop-check">${item.checked ? '✓' : ''}</div>
          <span class="shop-name">${item.item}</span>
        </div>
      `;
    });
  });

  container.innerHTML = html;
}

/**
 * 切换采购项勾选状态
 */
function toggleShopItem(idx) {
  appState.villaShoppingData[idx].checked = !appState.villaShoppingData[idx].checked;
  if (typeof syncShopping === 'function') syncShopping();
  renderShoppingList();
}

/**
 * 添加采购项
 */
function addShoppingItem() {
  const html = `
    <div class="modal-title">添加采购项</div>
    <form class="modal-form" onsubmit="saveNewShoppingItem(event)">
      <div class="form-group">
        <label class="form-label">物品名称</label>
        <input type="text" class="form-input" id="newShopItem" placeholder="请输入物品名称" required>
      </div>
      <div class="form-group">
        <label class="form-label">分类</label>
        <select class="form-select" id="newShopCategory">
          <option value="饮品">饮品</option>
          <option value="食品">食品</option>
          <option value="调料">调料</option>
          <option value="餐具">餐具</option>
          <option value="日用">日用</option>
          <option value="其他">其他</option>
        </select>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-cancel" onclick="closeModal()">取消</button>
        <button type="submit" class="btn-primary">添加</button>
      </div>
    </form>
  `;

  openModal(html);
}

/**
 * 保存新添加的采购项
 */
function saveNewShoppingItem(event) {
  event.preventDefault();
  
  const item = document.getElementById('newShopItem').value.trim();
  const category = document.getElementById('newShopCategory').value;

  if (!item) return;

  appState.villaShoppingData.push({
    item: item,
    category: category,
    checked: false
  });

  if (typeof syncShopping === 'function') syncShopping();
  closeModal();
  renderShoppingList();
}


// ====================================================
// 美食 Tab
// ====================================================

let currentFoodCategory = 'all';

/**
 * 筛选美食分类
 */
function filterFood(category, btn) {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderFood(category);
}

/**
 * 渲染美食列表
 * @param {string} category - 筛选分类，默认'all'
 */
function renderFood(category = 'all') {
  const grid = document.getElementById('foodGrid');
  if (!grid) return;

  currentFoodCategory = category;

  let filteredFood = tripData.food;
  if (category !== 'all') {
    filteredFood = tripData.food.filter(item => item.category === category);
  }

  if (filteredFood.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🍜</div>
        <div style="margin-bottom:14px">暂无该分类美食</div>
        <button class="btn-primary" onclick="addFoodItem()">+ 添加美食</button>
      </div>`;
    return;
  }

  const html = filteredFood.map(item => {
    // 找出在 tripData.food 中的真实索引（用于删除/编辑）
    const realIdx = tripData.food.indexOf(item);
    return `
    <div class="food-card" onclick="showFoodDetail(${item.id})">
      <div class="food-card-header">
        <span class="food-name">${item.name}</span>
        <span class="food-rating">⭐ ${item.rating}</span>
      </div>
      <div class="food-desc">${item.desc}</div>
      <div class="food-address" style="cursor:pointer" onclick="event.stopPropagation();openMap('${item.name} ${item.address}')">
        📍 ${item.address} <span style="font-size:11px;color:var(--primary)">🗺️ 地图</span>
      </div>
      <div class="food-footer">
        <span class="food-price">人均 ¥${item.pricePerPerson}</span>
        <div class="food-tags">
          ${item.tags.map(tag => `
            <span class="food-tag ${item.recommended ? 'recommended' : ''}">${tag}</span>
          `).join('')}
        </div>
      </div>
    </div>
  `}).join('');

  grid.innerHTML = html;
}

/**
 * 显示美食详情弹窗（加入地图和删除按钮）
 */
function showFoodDetail(foodId) {
  const food = tripData.food.find(f => f.id === foodId);
  if (!food) return;
  const realIdx = tripData.food.indexOf(food);

  const categoryNames = {
    seafood: '🦞 海鲜',
    local: '🍚 本地菜',
    bbq: '🔥 烧烤',
    cafe: '☕ 咖啡',
    fruit: '🍉 水果'
  };

  const html = `
    <div class="modal-title" style="margin-bottom: 16px;">${food.name}</div>
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 24px; font-weight: 700; color: var(--accent);">⭐ ${food.rating}</span>
        <span style="background: var(--primary); color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">
          ${categoryNames[food.category] || food.category}
        </span>
      </div>
      <div style="background: var(--bg); padding: 14px; border-radius: 12px;">
        <div style="font-size: 12px; color: var(--text-light); margin-bottom: 4px;">店铺介绍</div>
        <div style="font-size: 14px; line-height: 1.6;">${food.desc}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;cursor:pointer" onclick="openMap('${food.name} ${food.address}')">
        <span style="font-size:18px">📍</span>
        <span style="font-size:14px;flex:1">${food.address}</span>
        <span style="font-size:12px;color:var(--primary);font-weight:600;border:1px solid var(--primary);padding:3px 10px;border-radius:8px">🗺️ 地图</span>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 18px;">💰</span>
        <span style="font-size: 16px; font-weight: 700; color: var(--primary);">人均 ¥${food.pricePerPerson}</span>
      </div>
      <div style="display: flex; gap: 6px; flex-wrap: wrap;">
        ${food.tags.map(tag => `
          <span class="food-tag ${food.recommended ? 'recommended' : ''}" style="font-size: 13px; padding: 4px 12px;">
            ${tag}
          </span>
        `).join('')}
      </div>
      ${food.recommended ? `
        <div style="background: linear-gradient(135deg, rgba(0,184,148,0.1), rgba(0,206,201,0.1)); padding: 12px; border-radius: 12px; text-align: center;">
          <span style="font-size: 14px; font-weight: 600; color: var(--green);">🏆 强烈推荐</span>
        </div>
      ` : ''}
    </div>
    <div class="modal-actions" style="margin-top: 20px;">
      ${food._userAdded ? `<button onclick="deleteFoodItem(${realIdx})" style="padding:10px 16px;border:none;background:#ffe4e4;color:#e55;border-radius:10px;font-size:14px;cursor:pointer">🗑️ 删除</button>` : ''}
      <button class="btn-primary" onclick="addFoodToItinerary(${foodId})">📅 加入行程</button>
      <button class="btn-cancel" onclick="closeModal()">关闭</button>
    </div>
  `;

  openModal(html);
}

/**
 * 打开地图（高德/Google Maps）
 */
function openMap(query) {
  // 尝试高德地图，失败则 Google Maps
  const encodedQ = encodeURIComponent(query + ' 三亚');
  const url = `https://uri.amap.com/search?keyword=${encodedQ}&src=hainan-trip&callnative=0`;
  window.open(url, '_blank');
}

/**
 * 添加美食到行程
 */
function addFoodToItinerary(foodId) {
  const food = tripData.food.find(f => f.id === foodId);
  if (!food) return;
  if (tripData.itinerary.length === 0) {
    showToast('请先在「行程」中添加天数');
    closeModal();
    switchTab('itinerary');
    return;
  }
  const dayOptions = tripData.itinerary.map(d =>
    `<option value="${d.day}">Day ${d.day} · ${d.theme}</option>`
  ).join('');
  openModal(`
    <div class="modal-title">📅 加入行程</div>
    <div class="modal-form">
      <div style="background:#f8f9fa;border-radius:12px;padding:12px;margin-bottom:16px;font-size:14px;font-weight:600">${food.name}</div>
      <div class="form-group">
        <label class="form-label">选择哪一天</label>
        <select class="form-select" id="foodAddDay">${dayOptions}</select>
      </div>
      <div class="form-group">
        <label class="form-label">时间</label>
        <input class="form-input" id="foodAddTime" placeholder="如 12:00" value="12:00">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveFoodToItinerary(${foodId})">确认添加</button>
      </div>
    </div>`);
}

function saveFoodToItinerary(foodId) {
  const food = tripData.food.find(f => f.id === foodId);
  const dayNum = parseInt(document.getElementById('foodAddDay').value);
  const time = document.getElementById('foodAddTime').value || '12:00';
  const day = tripData.itinerary[dayNum - 1];
  if (!day) return;
  day.activities.push({
    time,
    type: 'food',
    icon: '🍜',
    title: food.name,
    desc: food.desc + ` · 人均¥${food.pricePerPerson}`,
    tips: food.address,
    cost: food.pricePerPerson * (tripData.meta.totalPeople || 1),
    duration: ''
  });
  day.activities.sort((a, b) => a.time.localeCompare(b.time));
  if (typeof syncItinerary === 'function') syncItinerary();
  closeModal();
  showToast(`${food.name} 已加入 Day ${dayNum} ✓`);
}

/**
 * 添加新美食
 */
function addFoodItem() {
  const html = `
    <div class="modal-title">🍜 添加美食/餐厅</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">名称</label>
        <input class="form-input" id="newFoodName" placeholder="餐厅或美食名称">
      </div>
      <div class="form-group">
        <label class="form-label">分类</label>
        <select class="form-select" id="newFoodCategory">
          <option value="seafood">🦞 海鲜</option>
          <option value="local">🍚 本地菜</option>
          <option value="bbq">🔥 烧烤</option>
          <option value="cafe">☕ 咖啡/甜品</option>
          <option value="fruit">🍉 水果</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">简介</label>
        <textarea class="form-textarea" id="newFoodDesc" placeholder="简单描述这家店…" rows="2"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">地址</label>
        <input class="form-input" id="newFoodAddress" placeholder="三亚市…">
      </div>
      <div class="form-group">
        <label class="form-label">人均消费 (¥)</label>
        <input class="form-input" type="number" id="newFoodPrice" placeholder="如 80" min="0">
      </div>
      <div class="form-group">
        <label class="form-label">评分 (1-5)</label>
        <input class="form-input" type="number" id="newFoodRating" placeholder="如 4.8" min="1" max="5" step="0.1">
      </div>
      <div class="form-group">
        <label class="form-label">标签（用逗号分隔）</label>
        <input class="form-input" id="newFoodTags" placeholder="如 必吃,新鲜,性价比高">
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewFoodItem()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function saveNewFoodItem() {
  const name = document.getElementById('newFoodName').value.trim();
  if (!name) { showToast('请输入名称'); return; }
  const tagsRaw = document.getElementById('newFoodTags').value;
  const tags = tagsRaw ? tagsRaw.split(/[,，]/).map(t => t.trim()).filter(Boolean) : ['推荐'];
  const newFood = {
    id: Date.now(),
    name,
    category: document.getElementById('newFoodCategory').value,
    desc: document.getElementById('newFoodDesc').value.trim() || '当地特色美食',
    address: document.getElementById('newFoodAddress').value.trim() || '三亚',
    pricePerPerson: parseInt(document.getElementById('newFoodPrice').value) || 0,
    rating: parseFloat(document.getElementById('newFoodRating').value) || 4.5,
    tags,
    recommended: false,
    _userAdded: true
  };
  tripData.food.push(newFood);
  if (typeof syncFood === 'function') syncFood();
  closeModal();
  filterFood(currentFoodCategory, document.querySelector('.filter-btn.active'));
  showToast(`${name} 已添加 ✓`);
}

function deleteFoodItem(idx) {
  showConfirm(`确认删除「${tripData.food[idx].name}」？`, function() {
    tripData.food.splice(idx, 1);
    if (typeof syncFood === 'function') syncFood();
    closeModal();
    renderFood(currentFoodCategory);
    showToast('已删除');
  });
}


// ====================================================
// 笔记 Tab
// ====================================================

/**
 * 渲染旅行笔记
 */
function renderNotes() {
  const container = document.getElementById('notesList');
  if (!container) return;

  const notes = appState.notes;

  if (notes.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📝</div>暂无笔记<br><span style="font-size: 12px;">点击上方"新建笔记"开始记录</span></div>';
    return;
  }

  const html = notes.map((note, idx) => {
    const bgColor = note.color + '20'; // 添加透明度
    return `
      <div class="note-card" style="background: ${bgColor}; border-color: ${note.color};" onclick="editNote(${idx})">
        <div class="note-title" style="color: ${note.color};">${note.title}</div>
        <div class="note-content">${note.content}</div>
        <div class="note-meta">
          <span>${note.author}</span>
          <span>${note.date}</span>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

/**
 * 渲染实用贴士（可编辑）
 */
function renderTips() {
  if (typeof renderTipsEditable === 'function') {
    renderTipsEditable();
  }
}

/**
 * 渲染紧急联系（可编辑）
 */
function renderEmergencyContacts() {
  if (typeof renderEmergencyContactsEditable === 'function') {
    renderEmergencyContactsEditable();
  }
}

/**
 * 新建笔记
 */
function addNote() {
  const colorOptions = [
    { value: '#FF6B9D', label: '粉红' },
    { value: '#A29BFE', label: '紫色' },
    { value: '#FF9F43', label: '橙色' },
    { value: '#00B894', label: '绿色' },
    { value: '#00CEC9', label: '青色' },
    { value: '#0984E3', label: '蓝色' },
    { value: '#FDCB6E', label: '黄色' }
  ];

  const colorSwatches = colorOptions.map(c => `
    <label style="cursor: pointer;">
      <input type="radio" name="noteColor" value="${c.value}" style="display: none;" 
             ${c.value === '#FF6B9D' ? 'checked' : ''}>
      <span style="
        display: inline-block;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: ${c.value};
        margin-right: 8px;
        border: 3px solid transparent;
        transition: all 0.2s;
      " data-color="${c.value}" onclick="this.parentElement.querySelector('input').checked = true; updateColorPreview('${c.value}')"></span>
    </label>
  `).join('');

  const html = `
    <div class="modal-title">新建笔记</div>
    <form class="modal-form" onsubmit="saveNewNote(event)">
      <div class="form-group">
        <label class="form-label">标题</label>
        <input type="text" class="form-input" id="noteTitle" placeholder="笔记标题" required>
      </div>
      <div class="form-group">
        <label class="form-label">内容</label>
        <textarea class="form-textarea" id="noteContent" placeholder="写下你的旅行笔记..." required></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">作者</label>
        <input type="text" class="form-input" id="noteAuthor" placeholder="你的名字" required>
      </div>
      <div class="form-group">
        <label class="form-label">选择颜色</label>
        <div style="display: flex; gap: 4px; flex-wrap: wrap;" id="colorSwatches">
          ${colorSwatches}
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-cancel" onclick="closeModal()">取消</button>
        <button type="submit" class="btn-primary">保存</button>
      </div>
    </form>
  `;

  openModal(html);
}

/**
 * 保存新笔记
 */
function saveNewNote(event) {
  event.preventDefault();

  const title = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteContent').value.trim();
  const author = document.getElementById('noteAuthor').value.trim();
  const colorInput = document.querySelector('input[name="noteColor"]:checked');
  const color = colorInput ? colorInput.value : '#FF6B9D';

  if (!title || !content || !author) return;

  const newNote = {
    id: Date.now(),
    title: title,
    content: content,
    author: author,
    date: new Date().toISOString().split('T')[0],
    color: color
  };

  appState.notes.push(newNote);
  if (typeof syncNotes === 'function') syncNotes();
  closeModal();
  renderNotes();
  if (typeof showToast === 'function') showToast('笔记已保存 ✓');
}

/**
 * 编辑/查看笔记
 */
function editNote(idx) {
  const note = appState.notes[idx];
  if (!note) return;

  const colorOptions = [
    { value: '#FF6B9D', label: '粉红' },
    { value: '#A29BFE', label: '紫色' },
    { value: '#FF9F43', label: '橙色' },
    { value: '#00B894', label: '绿色' },
    { value: '#00CEC9', label: '青色' },
    { value: '#0984E3', label: '蓝色' },
    { value: '#FDCB6E', label: '黄色' }
  ];

  const colorSwatches = colorOptions.map(c => `
    <label style="cursor: pointer;">
      <input type="radio" name="noteColor" value="${c.value}" style="display: none;"
             ${c.value === note.color ? 'checked' : ''}>
      <span style="
        display: inline-block;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: ${c.value};
        margin-right: 8px;
        border: ${c.value === note.color ? '3px solid var(--text)' : '3px solid transparent'};
        transition: all 0.2s;
      " data-color="${c.value}" onclick="this.parentElement.querySelector('input').checked = true; this.parentElement.parentElement.querySelectorAll('span[data-color]').forEach(s => s.style.border = '3px solid transparent'); this.style.border = '3px solid var(--text)'"></span>
    </label>
  `).join('');

  const html = `
    <div class="modal-title">编辑笔记</div>
    <form class="modal-form" onsubmit="saveEditedNote(event, ${idx})">
      <div class="form-group">
        <label class="form-label">标题</label>
        <input type="text" class="form-input" id="editNoteTitle" value="${note.title}" required>
      </div>
      <div class="form-group">
        <label class="form-label">内容</label>
        <textarea class="form-textarea" id="editNoteContent" required>${note.content}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">作者</label>
        <input type="text" class="form-input" id="editNoteAuthor" value="${note.author}" required>
      </div>
      <div class="form-group">
        <label class="form-label">选择颜色</label>
        <div style="display: flex; gap: 4px; flex-wrap: wrap;" id="editColorSwatches">
          ${colorSwatches}
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-cancel" style="background: #ff4757; color: white;" onclick="deleteNote(${idx})">删除</button>
        <button type="button" class="btn-cancel" onclick="closeModal()">取消</button>
        <button type="submit" class="btn-primary">保存</button>
      </div>
    </form>
  `;

  openModal(html);
}

/**
 * 保存编辑后的笔记
 */
function saveEditedNote(event, idx) {
  event.preventDefault();

  const title = document.getElementById('editNoteTitle').value.trim();
  const content = document.getElementById('editNoteContent').value.trim();
  const author = document.getElementById('editNoteAuthor').value.trim();
  const colorInput = document.querySelector('input[name="noteColor"]:checked');
  const color = colorInput ? colorInput.value : appState.notes[idx].color;

  if (!title || !content || !author) return;

  appState.notes[idx] = {
    ...appState.notes[idx],
    title: title,
    content: content,
    author: author,
    color: color
  };

  if (typeof syncNotes === 'function') syncNotes();
  closeModal();
  renderNotes();
  if (typeof showToast === 'function') showToast('笔记已保存 ✓');
}

/**
 * 删除笔记
 */
function deleteNote(idx) {
  showConfirm('确定要删除这条笔记吗？', function() {
    appState.notes.splice(idx, 1);
    if (typeof syncNotes === 'function') syncNotes();
    closeModal();
    renderNotes();
    if (typeof showToast === 'function') showToast('笔记已删除');
  });
}


// ====================================================
// Tab 渲染整合
// ====================================================

/**
 * 渲染所有功能Tab的内容
 * 该函数由 switchTab 在切换到对应tab时调用
 */
function renderAllFeatureTabs() {
  // 各Tab的渲染在首次切换时触发即可
  // 此函数用于预渲染或批量更新
  console.log('功能模块已加载');
}

// 导出模块（供 app-core.js 的 switchTab 调用）
// 这些函数需要在全局作用域中可用

// ====================================================
// 成员管理 Tab
// ====================================================

// 成员颜色选项
const MEMBER_COLORS = [
  '#FF6B9D','#FF9F43','#EE5A24','#A29BFE','#FD79A8',
  '#00B894','#0984E3','#6C5CE7','#FDCB6E','#00CEC9',
  '#E17055','#74B9FF','#55EFC4','#FAB1A0','#81ECEC'
];

// 角色/职能预设
const ROLE_PRESETS = [
  '行程总策划','财务管家','美食侦探','摄影官','购物达人',
  '司机队长','技术支持','后勤保障','气氛担当','导游向导',
  '医疗急救','翻译官','DJ音乐','纪录片导演'
];

/**
 * 渲染出行成员卡片
 */
function renderMembers() {
  const grid = document.getElementById('membersGrid');
  if (!grid) return;
  const members = tripData.members;

  if (!members || members.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;padding:40px;text-align:center;color:#aaa">
        <div style="font-size:48px;margin-bottom:12px">👥</div>
        <div>还没有成员，点击「+ 添加成员」开始</div>
      </div>`;
    return;
  }

  grid.innerHTML = members.map((m, idx) => `
    <div class="member-card" style="border-color:${m.color}40;position:relative">
      <div class="member-avatar" style="background:${m.color}18;font-size:32px;width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 10px">
        ${m.emoji || m.avatar || '👤'}
      </div>
      <div class="member-name" style="font-weight:700;font-size:16px;text-align:center;color:#222">${m.name}</div>
      <div class="member-role" style="font-size:12px;text-align:center;color:${m.color};font-weight:600;margin:4px 0 10px;padding:3px 10px;background:${m.color}15;border-radius:20px;display:inline-block">${m.role || '未设置角色'}</div>
      <div class="member-emoji-row" style="text-align:center;font-size:20px;margin-bottom:6px">
        ${(m.tasks || []).slice(0,3).map(t => `<span title="${t}" style="margin:0 2px">•</span>`).join('') || ''}
      </div>
      <div style="display:flex;gap:6px;justify-content:center;margin-top:8px">
        <button onclick="editMember(${idx})" 
          style="font-size:11px;padding:4px 12px;border-radius:12px;border:1px solid ${m.color};background:transparent;color:${m.color};cursor:pointer;font-weight:600">✏️ 编辑</button>
        <button onclick="deleteMember(${idx})" 
          style="font-size:11px;padding:4px 10px;border-radius:12px;border:none;background:#ffe4e4;color:#e55;cursor:pointer;font-weight:600">🗑️</button>
      </div>
    </div>
  `).join('');
}

/**
 * 渲染分工安排表
 */
function renderRolesTable() {
  const container = document.getElementById('rolesTable');
  if (!container) return;
  const members = tripData.members;

  if (!members || members.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:30px;color:#aaa">添加成员后自动显示分工</div>';
    return;
  }

  container.innerHTML = members.map((m, idx) => `
    <div class="role-row" style="display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid #f0f0f0">
      <div style="display:flex;align-items:center;gap:8px;min-width:90px">
        <span style="font-size:22px">${m.emoji || m.avatar || '👤'}</span>
        <div>
          <div style="font-weight:700;font-size:13px;color:#222">${m.name}</div>
          <div style="font-size:11px;color:${m.color};font-weight:600">${m.role || '—'}</div>
        </div>
      </div>
      <div style="flex:1;display:flex;flex-wrap:wrap;gap:6px;align-items:center">
        ${(m.tasks || []).map((t, tIdx) => `
          <span style="background:${m.color}15;color:${m.color};padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:4px">
            ${t}
            <span onclick="deleteTask(${idx},${tIdx})" style="cursor:pointer;opacity:.6;font-size:14px;line-height:1">×</span>
          </span>
        `).join('')}
        <button onclick="addTaskModal(${idx})" 
          style="font-size:11px;padding:3px 10px;border-radius:20px;border:1px dashed ${m.color};background:transparent;color:${m.color};cursor:pointer">+ 加分工</button>
      </div>
    </div>
  `).join('');
}

/**
 * 渲染座位安排
 */
function renderSeatingPlan() {
  const container = document.getElementById('seatingPlan');
  if (!container) return;
  const rooms = tripData.villa && tripData.villa.rooms;
  if (!rooms || rooms.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:20px;color:#aaa">暂无房间安排</div>';
    return;
  }
  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin-top:8px">
      ${rooms.map(r => `
        <div style="border:1px solid #e8e8e8;border-radius:14px;padding:14px;background:#fafafa">
          <div style="font-weight:700;font-size:13px;color:#333;margin-bottom:6px">${r.name}</div>
          <div style="font-size:11px;color:#888;margin-bottom:8px">${r.type} · ${r.size}</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px">
            ${(r.occupants || []).map(name => {
              const m = (tripData.members || []).find(x => x.name === name);
              return `<span style="background:${m ? m.color+'20' : '#f0f0f0'};color:${m ? m.color : '#888'};padding:2px 8px;border-radius:10px;font-size:12px;font-weight:600">${m ? (m.emoji || '👤') : ''}${name}</span>`;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * 弹出添加成员对话框
 */
function addMember() {
  const colorSwatches = MEMBER_COLORS.map((c, i) => `
    <span onclick="selectMemberColor('${c}',this)" data-color="${c}"
      style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${c};cursor:pointer;border:2px solid transparent;flex-shrink:0"
      title="${c}"></span>
  `).join('');

  const html = `
    <div class="modal-header"><h3>➕ 添加成员</h3></div>
    <div style="padding:4px 0;max-height:70vh;overflow-y:auto">
      <div style="text-align:center;margin-bottom:16px">
        <div id="newMemberAvatarPreview" style="font-size:52px;line-height:1;cursor:pointer" onclick="cycleMemberEmoji()">🙂</div>
        <div style="font-size:12px;color:#aaa;margin-top:4px">点击头像切换</div>
      </div>
      <div class="form-group">
        <label class="form-label">姓名</label>
        <input type="text" class="form-input" id="newMemberName" placeholder="请输入姓名" maxlength="8">
      </div>
      <div class="form-group">
        <label class="form-label">角色/职能</label>
        <input type="text" class="form-input" id="newMemberRole" placeholder="如：行程总策划" list="rolePresets">
        <datalist id="rolePresets">${ROLE_PRESETS.map(r => `<option value="${r}">`).join('')}</datalist>
      </div>
      <div class="form-group">
        <label class="form-label">颜色标识</label>
        <div id="memberColorPicker" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${colorSwatches}</div>
        <input type="hidden" id="newMemberColor" value="${MEMBER_COLORS[0]}">
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-cancel" onclick="closeModal()">取消</button>
        <button type="button" class="btn-primary" onclick="saveMember()">添加</button>
      </div>
    </div>
  `;
  openModal(html);
  // 默认选中第一个颜色
  setTimeout(() => {
    const first = document.querySelector('#memberColorPicker span');
    if (first) first.style.border = '2px solid #333';
  }, 50);
}

// 头像循环切换
const EMOJI_CYCLE = ['🙂','😊','😎','🤩','🥳','😄','🤗','🧑','👩','👨','👸','🤵','🧙','🧚','🦸','🎃','🐼','🐶','🦊','🐱'];
let _emojiCycleIdx = 0;
function cycleMemberEmoji() {
  _emojiCycleIdx = (_emojiCycleIdx + 1) % EMOJI_CYCLE.length;
  const el = document.getElementById('newMemberAvatarPreview');
  if (el) el.textContent = EMOJI_CYCLE[_emojiCycleIdx];
}
const EMOJI_CYCLE_EDIT = [...EMOJI_CYCLE];
let _emojiEditIdx = 0;
function cycleMemberEmojiEdit() {
  _emojiEditIdx = (_emojiEditIdx + 1) % EMOJI_CYCLE_EDIT.length;
  const el = document.getElementById('editMemberAvatarPreview');
  if (el) el.textContent = EMOJI_CYCLE_EDIT[_emojiEditIdx];
}

// 选择颜色
function selectMemberColor(color, el) {
  document.querySelectorAll('#memberColorPicker span').forEach(s => s.style.border = '2px solid transparent');
  if (el) el.style.border = '2px solid #333';
  const inp = document.getElementById('newMemberColor');
  if (inp) inp.value = color;
}
function selectMemberColorEdit(color, el) {
  document.querySelectorAll('#memberColorPickerEdit span').forEach(s => s.style.border = '2px solid transparent');
  if (el) el.style.border = '2px solid #333';
  const inp = document.getElementById('editMemberColor');
  if (inp) inp.value = color;
}

/**
 * 保存新成员
 */
function saveMember() {
  const name = (document.getElementById('newMemberName') || {}).value || '';
  const role = (document.getElementById('newMemberRole') || {}).value || '';
  const color = (document.getElementById('newMemberColor') || {}).value || MEMBER_COLORS[0];
  const emoji = (document.getElementById('newMemberAvatarPreview') || {}).textContent || '🙂';

  if (!name.trim()) { showToast('请输入姓名'); return; }

  const newMember = {
    id: Date.now(),
    name: name.trim(),
    role: role.trim() || '旅行成员',
    emoji,
    color,
    tasks: [],
    gender: ''
  };
  tripData.members.push(newMember);
  if (typeof syncMembers === 'function') syncMembers();
  closeModal();
  renderMembers();
  renderRolesTable();
  showToast(`${emoji} ${name.trim()} 已加入 ✓`);
}

/**
 * 编辑成员
 */
function editMember(idx) {
  const m = tripData.members[idx];
  if (!m) return;
  _emojiEditIdx = EMOJI_CYCLE_EDIT.indexOf(m.emoji);
  if (_emojiEditIdx < 0) _emojiEditIdx = 0;

  const colorSwatches = MEMBER_COLORS.map(c => `
    <span onclick="selectMemberColorEdit('${c}',this)" data-color="${c}"
      style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${c};cursor:pointer;border:${c===m.color?'2px solid #333':'2px solid transparent'};flex-shrink:0"
      title="${c}"></span>
  `).join('');

  const html = `
    <div class="modal-header"><h3>✏️ 编辑成员</h3></div>
    <div style="padding:4px 0;max-height:70vh;overflow-y:auto">
      <div style="text-align:center;margin-bottom:16px">
        <div id="editMemberAvatarPreview" style="font-size:52px;line-height:1;cursor:pointer" onclick="cycleMemberEmojiEdit()">${m.emoji || '🙂'}</div>
        <div style="font-size:12px;color:#aaa;margin-top:4px">点击头像切换</div>
      </div>
      <div class="form-group">
        <label class="form-label">姓名</label>
        <input type="text" class="form-input" id="editMemberName" value="${m.name}" maxlength="8">
      </div>
      <div class="form-group">
        <label class="form-label">角色/职能</label>
        <input type="text" class="form-input" id="editMemberRole" value="${m.role || ''}" placeholder="如：行程总策划" list="rolePresets2">
        <datalist id="rolePresets2">${ROLE_PRESETS.map(r => `<option value="${r}">`).join('')}</datalist>
      </div>
      <div class="form-group">
        <label class="form-label">颜色标识</label>
        <div id="memberColorPickerEdit" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${colorSwatches}</div>
        <input type="hidden" id="editMemberColor" value="${m.color}">
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-cancel" onclick="closeModal()">取消</button>
        <button type="button" class="btn-primary" onclick="saveEditMember(${idx})">保存</button>
      </div>
    </div>
  `;
  openModal(html);
}

/**
 * 保存编辑后的成员
 */
function saveEditMember(idx) {
  const m = tripData.members[idx];
  if (!m) return;
  const name = (document.getElementById('editMemberName') || {}).value || '';
  const role = (document.getElementById('editMemberRole') || {}).value || '';
  const color = (document.getElementById('editMemberColor') || {}).value || m.color;
  const emoji = (document.getElementById('editMemberAvatarPreview') || {}).textContent || m.emoji;

  if (!name.trim()) { showToast('姓名不能为空'); return; }

  m.name = name.trim();
  m.role = role.trim() || '旅行成员';
  m.emoji = emoji;
  m.color = color;

  if (typeof syncMembers === 'function') syncMembers();
  closeModal();
  renderMembers();
  renderRolesTable();
  showToast('已保存 ✓');
}

/**
 * 删除成员
 */
function deleteMember(idx) {
  const m = tripData.members[idx];
  if (!m) return;
  showConfirm(`确认移除「${m.name}」？`, function() {
    tripData.members.splice(idx, 1);
    if (typeof syncMembers === 'function') syncMembers();
    renderMembers();
    renderRolesTable();
    showToast('已移除');
  });
}

/**
 * 弹出添加分工任务对话框
 */
function addTaskModal(memberIdx) {
  const m = tripData.members[memberIdx];
  if (!m) return;

  const html = `
    <div class="modal-header"><h3>➕ 给「${m.name}」加分工</h3></div>
    <div class="form-group" style="padding:8px 0">
      <label class="form-label">分工内容</label>
      <input type="text" class="form-input" id="newTaskInput" placeholder="如：预订餐厅、负责拍照…" maxlength="20">
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
        ${['预订住宿','制定行程','记录费用','AA分摊','寻找餐厅','拍照记录','后期处理','租车驾驶','路线规划','搬运行李','购买物资','导航定位','活跃气氛','伴手礼采购'].map(t =>
          `<button onclick="document.getElementById('newTaskInput').value='${t}'" 
            style="font-size:11px;padding:3px 10px;border-radius:12px;border:1px solid #e0e0e0;background:#fafafa;cursor:pointer">${t}</button>`
        ).join('')}
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="closeModal()">取消</button>
      <button class="btn-primary" onclick="saveTask(${memberIdx})">添加</button>
    </div>
  `;
  openModal(html);
}

/**
 * 保存分工任务
 */
function saveTask(memberIdx) {
  const m = tripData.members[memberIdx];
  if (!m) return;
  const val = (document.getElementById('newTaskInput') || {}).value || '';
  if (!val.trim()) { showToast('请输入分工内容'); return; }
  if (!m.tasks) m.tasks = [];
  m.tasks.push(val.trim());
  if (typeof syncMembers === 'function') syncMembers();
  closeModal();
  renderRolesTable();
  showToast('分工已添加 ✓');
}

/**
 * 删除分工任务
 */
function deleteTask(memberIdx, taskIdx) {
  const m = tripData.members[memberIdx];
  if (!m || !m.tasks) return;
  m.tasks.splice(taskIdx, 1);
  if (typeof syncMembers === 'function') syncMembers();
  renderRolesTable();
  showToast('已删除');
}


// ====================================================
// ✈️ 航班编辑
// ====================================================

function editFlight(type) {
  const f = tripData.flights[type];
  if (!f) return;
  const label = type === 'outbound' ? '✈️ 编辑去程航班' : '✈️ 编辑回程航班';
  const html = `
    <div class="modal-title">${label}</div>
    <div class="modal-form" style="max-height:65vh;overflow-y:auto">
      <div class="form-group"><label class="form-label">出发地</label>
        <input class="form-input" id="flEditFrom" value="${f.from}"></div>
      <div class="form-group"><label class="form-label">目的地</label>
        <input class="form-input" id="flEditTo" value="${f.to}"></div>
      <div class="form-group"><label class="form-label">日期</label>
        <input class="form-input" type="date" id="flEditDate" value="${f.date}"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="form-group"><label class="form-label">出发时间</label>
          <input class="form-input" id="flEditDepart" value="${f.departTime}" placeholder="11:20"></div>
        <div class="form-group"><label class="form-label">到达时间</label>
          <input class="form-input" id="flEditArrive" value="${f.arriveTime}" placeholder="12:35"></div>
      </div>
      <div class="form-group"><label class="form-label">时长</label>
        <input class="form-input" id="flEditDuration" value="${f.duration}" placeholder="1小时15分"></div>
      <div class="form-group"><label class="form-label">航空公司</label>
        <input class="form-input" id="flEditAirline" value="${f.airline || ''}"></div>
      <div class="form-group"><label class="form-label">航班号</label>
        <input class="form-input" id="flEditNo" value="${f.flightNo}"></div>
      <div class="form-group"><label class="form-label">机型（可选）</label>
        <input class="form-input" id="flEditAircraft" value="${f.aircraft || ''}"></div>
      <div class="form-group"><label class="form-label">价格</label>
        <input class="form-input" id="flEditPrice" value="${f.price}"></div>
      <div class="form-group"><label class="form-label">备注提示</label>
        <textarea class="form-textarea" id="flEditTips" rows="2">${f.tips}</textarea></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveEditFlight('${type}')">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveEditFlight(type) {
  const f = tripData.flights[type];
  f.from     = document.getElementById('flEditFrom').value.trim() || f.from;
  f.to       = document.getElementById('flEditTo').value.trim() || f.to;
  f.date     = document.getElementById('flEditDate').value || f.date;
  f.departTime = document.getElementById('flEditDepart').value.trim() || f.departTime;
  f.arriveTime = document.getElementById('flEditArrive').value.trim() || f.arriveTime;
  f.duration = document.getElementById('flEditDuration').value.trim() || f.duration;
  f.airline  = document.getElementById('flEditAirline').value.trim();
  f.flightNo = document.getElementById('flEditNo').value.trim() || f.flightNo;
  f.aircraft = document.getElementById('flEditAircraft').value.trim();
  f.price    = document.getElementById('flEditPrice').value.trim() || f.price;
  f.tips     = document.getElementById('flEditTips').value.trim();
  closeModal();
  if (typeof renderFlightInfo === 'function') renderFlightInfo();
  showToast('航班信息已保存 ✓');
}


// ====================================================
// 🏠 别墅基本信息编辑
// ====================================================

function editVillaInfo() {
  const v = tripData.villa;
  const html = `
    <div class="modal-title">🏠 编辑别墅信息</div>
    <div class="modal-form" style="max-height:65vh;overflow-y:auto">
      <div class="form-group"><label class="form-label">别墅名称</label>
        <input class="form-input" id="viEditName" value="${v.name}"></div>
      <div class="form-group"><label class="form-label">地址</label>
        <input class="form-input" id="viEditAddr" value="${v.address}"></div>
      <div class="form-group"><label class="form-label">联系电话</label>
        <input class="form-input" id="viEditPhone" value="${v.phone || ''}"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="form-group"><label class="form-label">入住时间</label>
          <input class="form-input" id="viEditCheckIn" value="${v.checkIn}"></div>
        <div class="form-group"><label class="form-label">退房时间</label>
          <input class="form-input" id="viEditCheckOut" value="${v.checkOut}"></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="form-group"><label class="form-label">每晚价格(¥)</label>
          <input class="form-input" type="number" id="viEditPerNight" value="${v.pricePerNight}"></div>
        <div class="form-group"><label class="form-label">总价(¥)</label>
          <input class="form-input" type="number" id="viEditTotal" value="${v.totalPrice}"></div>
      </div>
      <div class="form-group"><label class="form-label">设施标签（逗号分隔）</label>
        <textarea class="form-textarea" id="viEditFacilities" rows="2">${(v.facilities || []).join('，')}</textarea></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveVillaInfo()">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveVillaInfo() {
  const v = tripData.villa;
  v.name        = document.getElementById('viEditName').value.trim() || v.name;
  v.address     = document.getElementById('viEditAddr').value.trim() || v.address;
  v.phone       = document.getElementById('viEditPhone').value.trim();
  v.checkIn     = document.getElementById('viEditCheckIn').value.trim() || v.checkIn;
  v.checkOut    = document.getElementById('viEditCheckOut').value.trim() || v.checkOut;
  v.pricePerNight = parseInt(document.getElementById('viEditPerNight').value) || v.pricePerNight;
  v.totalPrice  = parseInt(document.getElementById('viEditTotal').value) || v.totalPrice;
  const facStr  = document.getElementById('viEditFacilities').value;
  v.facilities  = facStr.split(/[,，]/).map(s => s.trim()).filter(Boolean);
  if (typeof syncVilla === 'function') syncVilla();
  closeModal();
  if (typeof renderVilla === 'function') renderVilla();
  showToast('别墅信息已保存 ✓');
}


// ====================================================
// 🚨 出行提醒 增删改
// ====================================================

function addReminder() {
  const html = `
    <div class="modal-title">🔔 添加出行提醒</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">图标 Emoji</label>
        <input class="form-input" id="rmIcon" placeholder="如 🌡️" maxlength="4" value="💡"></div>
      <div class="form-group"><label class="form-label">标题</label>
        <input class="form-input" id="rmTitle" placeholder="提醒标题"></div>
      <div class="form-group"><label class="form-label">内容</label>
        <textarea class="form-textarea" id="rmDesc" rows="2" placeholder="提醒详情…"></textarea></div>
      <div class="form-group"><label class="form-label">优先级</label>
        <select class="form-select" id="rmPriority">
          <option value="high">🔴 高</option>
          <option value="medium" selected>🟡 中</option>
          <option value="low">🟢 低</option>
        </select></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewReminder()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function saveNewReminder() {
  const title = document.getElementById('rmTitle').value.trim();
  if (!title) { showToast('请输入标题'); return; }
  tripData.reminders.push({
    icon: document.getElementById('rmIcon').value.trim() || '💡',
    title,
    desc: document.getElementById('rmDesc').value.trim(),
    priority: document.getElementById('rmPriority').value
  });
  closeModal();
  if (typeof renderReminders === 'function') renderReminders();
  showToast('提醒已添加 ✓');
}

function editReminder(idx) {
  const r = tripData.reminders[idx];
  if (!r) return;
  const html = `
    <div class="modal-title">✏️ 编辑提醒</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">图标 Emoji</label>
        <input class="form-input" id="rmEditIcon" value="${r.icon}" maxlength="4"></div>
      <div class="form-group"><label class="form-label">标题</label>
        <input class="form-input" id="rmEditTitle" value="${r.title}"></div>
      <div class="form-group"><label class="form-label">内容</label>
        <textarea class="form-textarea" id="rmEditDesc" rows="2">${r.desc}</textarea></div>
      <div class="form-group"><label class="form-label">优先级</label>
        <select class="form-select" id="rmEditPriority">
          <option value="high" ${r.priority==='high'?'selected':''}>🔴 高</option>
          <option value="medium" ${r.priority==='medium'?'selected':''}>🟡 中</option>
          <option value="low" ${r.priority==='low'?'selected':''}>🟢 低</option>
        </select></div>
      <div class="modal-actions">
        <button class="btn-cancel" style="background:#ffe4e4;color:#e55" onclick="deleteReminder(${idx})">🗑️ 删除</button>
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveEditReminder(${idx})">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveEditReminder(idx) {
  const r = tripData.reminders[idx];
  r.icon     = document.getElementById('rmEditIcon').value.trim() || r.icon;
  r.title    = document.getElementById('rmEditTitle').value.trim() || r.title;
  r.desc     = document.getElementById('rmEditDesc').value.trim();
  r.priority = document.getElementById('rmEditPriority').value;
  closeModal();
  if (typeof renderReminders === 'function') renderReminders();
  showToast('已保存 ✓');
}

function deleteReminder(idx) {
  showConfirm(`确认删除「${tripData.reminders[idx].title}」？`, function() {
    tripData.reminders.splice(idx, 1);
    closeModal();
    if (typeof renderReminders === 'function') renderReminders();
    showToast('已删除');
  });
}


// ====================================================
// 📞 紧急联系 增删改
// ====================================================

function renderEmergencyContactsEditable() {
  const container = document.getElementById('emergencyContacts');
  if (!container) return;
  const contacts = tripData.emergency;
  container.innerHTML = contacts.map((c, idx) => `
    <div class="ec-card" style="position:relative">
      <div class="ec-icon">${c.icon}</div>
      <div class="ec-info" style="flex:1">
        <div class="ec-name">${c.name}</div>
        <a href="tel:${c.phone}" class="ec-phone" style="text-decoration:none">${c.phone}</a>
      </div>
      <div style="display:flex;gap:4px;flex-shrink:0">
        <button onclick="editEmergency(${idx})" style="font-size:11px;padding:3px 8px;border-radius:8px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#555">✏️</button>
        <button onclick="deleteEmergency(${idx})" style="font-size:11px;padding:3px 8px;border-radius:8px;border:none;background:#ffe4e4;cursor:pointer;color:#e55">×</button>
      </div>
    </div>`).join('')
    + `<div onclick="addEmergency()" class="ec-card" style="border:2px dashed #ddd;background:transparent;cursor:pointer;justify-content:center">
        <span style="font-size:20px;color:#ccc">＋</span>
        <span style="font-size:13px;color:#bbb;margin-left:8px">添加联系人</span>
      </div>`;
}

function addEmergency() {
  const html = `
    <div class="modal-title">📞 添加紧急联系</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">图标 Emoji</label>
        <input class="form-input" id="ecIcon" value="📞" maxlength="4"></div>
      <div class="form-group"><label class="form-label">名称</label>
        <input class="form-input" id="ecName" placeholder="如：民宿房东"></div>
      <div class="form-group"><label class="form-label">电话</label>
        <input class="form-input" id="ecPhone" placeholder="电话号码" type="tel"></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewEmergency()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function saveNewEmergency() {
  const name = document.getElementById('ecName').value.trim();
  if (!name) { showToast('请输入名称'); return; }
  tripData.emergency.push({
    icon: document.getElementById('ecIcon').value.trim() || '📞',
    name,
    phone: document.getElementById('ecPhone').value.trim() || '—'
  });
  closeModal();
  renderEmergencyContactsEditable();
  showToast('联系人已添加 ✓');
}

function editEmergency(idx) {
  const c = tripData.emergency[idx];
  const html = `
    <div class="modal-title">✏️ 编辑联系人</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">图标</label>
        <input class="form-input" id="ecEditIcon" value="${c.icon}" maxlength="4"></div>
      <div class="form-group"><label class="form-label">名称</label>
        <input class="form-input" id="ecEditName" value="${c.name}"></div>
      <div class="form-group"><label class="form-label">电话</label>
        <input class="form-input" id="ecEditPhone" value="${c.phone}" type="tel"></div>
      <div class="modal-actions">
        <button class="btn-cancel" style="background:#ffe4e4;color:#e55" onclick="deleteEmergency(${idx})">🗑️ 删除</button>
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveEditEmergency(${idx})">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveEditEmergency(idx) {
  const c = tripData.emergency[idx];
  c.icon  = document.getElementById('ecEditIcon').value.trim() || c.icon;
  c.name  = document.getElementById('ecEditName').value.trim() || c.name;
  c.phone = document.getElementById('ecEditPhone').value.trim() || c.phone;
  closeModal();
  renderEmergencyContactsEditable();
  showToast('已保存 ✓');
}

function deleteEmergency(idx) {
  showConfirm(`确认删除「${tripData.emergency[idx].name}」？`, function() {
    tripData.emergency.splice(idx, 1);
    closeModal();
    renderEmergencyContactsEditable();
    showToast('已删除');
  });
}


// ====================================================
// ✅ 出发前准备清单 增删改
// ====================================================

function addPrepItem() {
  const html = `
    <div class="modal-title">➕ 添加准备项</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">内容</label>
        <input class="form-input" id="prepNewText" placeholder="如：购买防晒霜"></div>
      <div class="form-group"><label class="form-label">截止时间</label>
        <input class="form-input" id="prepNewDeadline" placeholder="如：出发前7天"></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="savePrepItem()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function savePrepItem() {
  const text = document.getElementById('prepNewText').value.trim();
  if (!text) { showToast('请输入内容'); return; }
  const newItem = {
    id: 'p' + Date.now(),
    text,
    done: false,
    deadline: document.getElementById('prepNewDeadline').value.trim() || '出发前'
  };
  appState.prepData.push(newItem);
  if (typeof syncPrep === 'function') syncPrep();
  closeModal();
  if (typeof renderPrepChecklist === 'function') renderPrepChecklist();
  showToast('已添加 ✓');
}

function editPrepItem(idx) {
  const item = appState.prepData[idx];
  if (!item) return;
  const html = `
    <div class="modal-title">✏️ 编辑准备项</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">内容</label>
        <input class="form-input" id="prepEditText" value="${item.text}"></div>
      <div class="form-group"><label class="form-label">截止时间</label>
        <input class="form-input" id="prepEditDeadline" value="${item.deadline}"></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveEditPrepItem(${idx})">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveEditPrepItem(idx) {
  const item = appState.prepData[idx];
  item.text     = document.getElementById('prepEditText').value.trim() || item.text;
  item.deadline = document.getElementById('prepEditDeadline').value.trim() || item.deadline;
  if (typeof syncPrep === 'function') syncPrep();
  closeModal();
  if (typeof renderPrepChecklist === 'function') renderPrepChecklist();
  showToast('已保存 ✓');
}

function deletePrepItem(idx) {
  showConfirm('确认删除该准备项？', function() {
    appState.prepData.splice(idx, 1);
    if (typeof syncPrep === 'function') syncPrep();
    if (typeof renderPrepChecklist === 'function') renderPrepChecklist();
    showToast('已删除');
  });
}


// ====================================================
// 🎒 打包清单 - 删除物品 + 增删分类
// ====================================================

function deletePackingItem(categoryIdx, itemIdx) {
  showConfirm(`确认删除「${appState.packingData[categoryIdx].items[itemIdx].name}」？`, function() {
    appState.packingData[categoryIdx].items.splice(itemIdx, 1);
    if (typeof syncPacking === 'function') syncPacking();
    renderPacking();
    showToast('已删除');
  });
}

function addPackingCategory() {
  const html = `
    <div class="modal-title">➕ 添加打包分类</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">分类图标 Emoji</label>
        <input class="form-input" id="catIcon" value="🗂️" maxlength="4"></div>
      <div class="form-group"><label class="form-label">分类名称</label>
        <input class="form-input" id="catName" placeholder="如：药品、电子设备"></div>
      <div class="form-group"><label class="form-label">标签颜色</label>
        <input type="color" class="form-input" id="catColor" value="#6C5CE7" style="height:40px;padding:4px"></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="savePackingCategory()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function savePackingCategory() {
  const name = document.getElementById('catName').value.trim();
  if (!name) { showToast('请输入分类名称'); return; }
  appState.packingData.push({
    category: name,
    icon: document.getElementById('catIcon').value.trim() || '🗂️',
    color: document.getElementById('catColor').value || '#6C5CE7',
    items: []
  });
  if (typeof syncPacking === 'function') syncPacking();
  closeModal();
  renderPacking();
  showToast(`「${name}」分类已添加 ✓`);
}

function deletePackingCategory(categoryIdx) {
  const cat = appState.packingData[categoryIdx];
  showConfirm(`确认删除「${cat.category}」整个分类（共${cat.items.length}件物品）？`, function() {
    appState.packingData.splice(categoryIdx, 1);
    if (typeof syncPacking === 'function') syncPacking();
    renderPacking();
    showToast('分类已删除');
  });
}


// ====================================================
// 💡 旅行贴士 增删改
// ====================================================

function renderTipsEditable() {
  const container = document.getElementById('tipsList');
  if (!container) return;
  container.innerHTML = tripData.tips.map((tip, idx) => `
    <div class="tip-item" style="position:relative;padding-right:60px">
      <div class="tip-icon">${tip.icon}</div>
      <div style="flex:1">
        <div class="tip-title">${tip.title}</div>
        <div class="tip-content">${tip.content}</div>
      </div>
      <div style="position:absolute;right:8px;top:50%;transform:translateY(-50%);display:flex;gap:4px">
        <button onclick="editTip(${idx})" style="font-size:10px;padding:2px 7px;border-radius:8px;border:1px solid #ddd;background:#fff;cursor:pointer;color:#777">✏️</button>
        <button onclick="deleteTip(${idx})" style="font-size:10px;padding:2px 7px;border-radius:8px;border:none;background:#ffe4e4;cursor:pointer;color:#e55">×</button>
      </div>
    </div>`).join('')
    + `<div onclick="addTip()" class="tip-item" style="border:2px dashed #ddd;background:transparent;cursor:pointer;justify-content:center">
        <span style="font-size:20px;color:#ccc">＋</span>
        <span style="font-size:13px;color:#bbb;margin-left:8px">添加贴士</span>
      </div>`;
}

function addTip() {
  const html = `
    <div class="modal-title">💡 添加旅行贴士</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">图标 Emoji</label>
        <input class="form-input" id="tipIcon" value="💡" maxlength="4"></div>
      <div class="form-group"><label class="form-label">标题</label>
        <input class="form-input" id="tipTitle" placeholder="贴士标题"></div>
      <div class="form-group"><label class="form-label">内容</label>
        <textarea class="form-textarea" id="tipContent" rows="3" placeholder="贴士详情…"></textarea></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveNewTip()">添加</button>
      </div>
    </div>`;
  openModal(html);
}

function saveNewTip() {
  const title = document.getElementById('tipTitle').value.trim();
  if (!title) { showToast('请输入标题'); return; }
  tripData.tips.push({
    icon: document.getElementById('tipIcon').value.trim() || '💡',
    title,
    content: document.getElementById('tipContent').value.trim()
  });
  closeModal();
  renderTipsEditable();
  showToast('贴士已添加 ✓');
}

function editTip(idx) {
  const t = tripData.tips[idx];
  const html = `
    <div class="modal-title">✏️ 编辑贴士</div>
    <div class="modal-form">
      <div class="form-group"><label class="form-label">图标</label>
        <input class="form-input" id="tipEditIcon" value="${t.icon}" maxlength="4"></div>
      <div class="form-group"><label class="form-label">标题</label>
        <input class="form-input" id="tipEditTitle" value="${t.title}"></div>
      <div class="form-group"><label class="form-label">内容</label>
        <textarea class="form-textarea" id="tipEditContent" rows="3">${t.content}</textarea></div>
      <div class="modal-actions">
        <button class="btn-cancel" style="background:#ffe4e4;color:#e55" onclick="deleteTip(${idx})">🗑️ 删除</button>
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveEditTip(${idx})">保存</button>
      </div>
    </div>`;
  openModal(html);
}

function saveEditTip(idx) {
  const t = tripData.tips[idx];
  t.icon    = document.getElementById('tipEditIcon').value.trim() || t.icon;
  t.title   = document.getElementById('tipEditTitle').value.trim() || t.title;
  t.content = document.getElementById('tipEditContent').value.trim();
  closeModal();
  renderTipsEditable();
  showToast('已保存 ✓');
}

function deleteTip(idx) {
  showConfirm(`确认删除「${tripData.tips[idx].title}」？`, function() {
    tripData.tips.splice(idx, 1);
    closeModal();
    renderTipsEditable();
    showToast('已删除');
  });
}
