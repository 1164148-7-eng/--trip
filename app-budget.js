// ====================================================
// 海南七日旅行 · 预算成员模块
// app-budget.js
// ====================================================

// ====================================================
// 成员管理函数
// ====================================================

/**
 * 渲染成员卡片网格
 * 每人一个 .member-card，包含头像、名字、角色、性别emoji
 */
function renderMembers() {
  const grid = document.getElementById('membersGrid');
  if (!grid) return;
  
  grid.innerHTML = tripData.members.map(member => {
    const genderEmoji = member.gender === 'female' ? '👩' : '👨';
    return `
      <div class="member-card" style="border-color: ${member.color};" onclick="showMemberDetail(${member.id})">
        <div class="member-avatar" style="background: ${member.color}20;">${member.emoji}</div>
        <div class="member-name">${member.name}</div>
        <div class="member-role">${member.role}</div>
        <div class="member-gender">${genderEmoji}</div>
      </div>
    `;
  }).join('');
}

/**
 * 显示成员详情模态框
 * @param {number} memberId - 成员ID
 */
function showMemberDetail(memberId) {
  const member = tripData.members.find(m => m.id === memberId);
  if (!member) return;
  
  const genderEmoji = member.gender === 'female' ? '👩' : '👨';
  const tasksHtml = member.tasks.map(task => 
    `<span class="task-tag">${task}</span>`
  ).join('');
  
  const modalBox = document.getElementById('modalBox');
  modalBox.innerHTML = `
    <div class="modal-title">👤 ${member.name}</div>
    <div class="modal-form">
      <div style="text-align: center; margin-bottom: 16px;">
        <div class="member-avatar" style="background: ${member.color}20; width: 80px; height: 80px; font-size: 40px; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; border-radius: 50%;">${member.emoji}</div>
        <div style="font-size: 18px; font-weight: 700;">${member.name}</div>
        <div style="color: var(--text-light); font-size: 13px;">${member.role} ${genderEmoji}</div>
      </div>
      
      <div class="form-group">
        <div class="form-label">🗂️ 任务分工</div>
        <div style="display: flex; gap: 6px; flex-wrap: wrap;">
          ${tasksHtml}
        </div>
      </div>
      
      <div class="form-group">
        <div class="form-label">🛏️ 室友安排</div>
        <div style="padding: 10px 14px; background: var(--bg); border-radius: 10px; font-size: 14px;">
          ${member.roommate === '独住' ? '🏠 独住' : `与 ${member.roommate} 同住`}
        </div>
      </div>
      
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">关闭</button>
        <button class="btn-primary" onclick="editMember(${member.id})">编辑</button>
      </div>
    </div>
  `;
  
  openModal();
}

/**
 * 编辑成员
 * @param {number} memberId - 成员ID
 */
function editMember(memberId) {
  const member = tripData.members.find(m => m.id === memberId);
  if (!member) return;
  addMember(member); // 复用添加成员的模态框
}

/**
 * 渲染角色分工表
 * 人物emoji+名字 | 角色标签 | 任务标签列表
 */
function renderRolesTable() {
  const table = document.getElementById('rolesTable');
  if (!table) return;
  
  table.innerHTML = tripData.members.map(member => {
    const tasksHtml = member.tasks.map(task => 
      `<span class="task-tag">${task}</span>`
    ).join('');
    
    return `
      <div class="role-row">
        <div class="role-person">
          <span class="role-person-emoji">${member.emoji}</span>
          <span class="role-person-name">${member.name}</span>
        </div>
        <span class="role-tag" style="border-color: ${member.color}; color: ${member.color};">${member.role}</span>
        <div class="role-tasks">${tasksHtml}</div>
      </div>
    `;
  }).join('');
}

/**
 * 渲染座位安排图
 * 9个座位：司机位阿凯，副驾阿涛，其余7人后排
 */
function renderSeatingPlan() {
  const plan = document.getElementById('seatingPlan');
  if (!plan) return;
  
  // 座位配置：1=司机, 2=副驾, 3-9=后排
  const seatConfig = [
    { seat: 'driver', label: '司机位', member: tripData.members.find(m => m.name === '阿凯') },
    { seat: 'co-pilot', label: '副驾', member: tripData.members.find(m => m.name === '阿涛') },
    { seat: 'back-left', label: '后排左1', member: tripData.members.find(m => m.name === '小雅') },
    { seat: 'back-left-2', label: '后排左2', member: tripData.members.find(m => m.name === '小琪') },
    { seat: 'back-center', label: '后排中1', member: tripData.members.find(m => m.name === '小慧') },
    { seat: 'back-center-2', label: '后排中2', member: tripData.members.find(m => m.name === '小宁') },
    { seat: 'back-right', label: '后排右1', member: tripData.members.find(m => m.name === '小月') },
    { seat: 'back-right-2', label: '后排右2', member: tripData.members.find(m => m.name === '阿明') },
    { seat: 'back-right-3', label: '后排右3', member: tripData.members.find(m => m.name === '阿浩') }
  ];
  
  const seatIcons = {
    'driver': '🚗',
    'co-pilot': '🪑',
    'back-left': '🪑',
    'back-left-2': '🪑',
    'back-center': '🪑',
    'back-center-2': '🪑',
    'back-right': '🪑',
    'back-right-2': '🪑',
    'back-right-3': '🪑'
  };
  
  plan.innerHTML = seatConfig.map(seat => {
    const member = seat.member;
    if (!member) return '';
    
    return `
      <div class="seat-card" style="border-color: ${member.color};">
        <div class="seat-icon">${seatIcons[seat.seat]}</div>
        <div class="seat-name" style="color: ${member.color};">${member.name}</div>
        <div class="seat-role">${seat.label}</div>
      </div>
    `;
  }).join('');
}

/**
 * 添加新成员
 * 弹出模态框让用户输入成员信息
 */
function addMember(existingMember = null) {
  const isEdit = existingMember !== null;
  const modalBox = document.getElementById('modalBox');
  
  const memberNames = tripData.members.map(m => `<option value="${m.name}">${m.name}</option>`).join('');
  const roles = ['行程总策划', '财务管家', '美食侦探', '摄影官', '购物达人', '司机队长', '技术支持', '后勤保障', '气氛担当', '普通成员'];
  const roleOptions = roles.map(r => `<option value="${r}">${r}</option>`).join('');
  
  modalBox.innerHTML = `
    <div class="modal-title">${isEdit ? '✏️ 编辑成员' : '➕ 添加成员'}</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">姓名</label>
        <input type="text" id="newMemberName" class="form-input" placeholder="输入成员姓名" value="${isEdit ? existingMember.name : ''}" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">性别</label>
        <select id="newMemberGender" class="form-select">
          <option value="female" ${isEdit && existingMember.gender === 'female' ? 'selected' : ''}>👩 女性</option>
          <option value="male" ${isEdit && existingMember.gender === 'male' ? 'selected' : ''}>👨 男性</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">角色</label>
        <select id="newMemberRole" class="form-select">
          ${roleOptions}
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Emoji头像</label>
        <input type="text" id="newMemberEmoji" class="form-input" placeholder="例如: 👸" value="${isEdit ? existingMember.emoji : ''}" maxlength="2">
      </div>
      
      <div class="form-group">
        <label class="form-label">室友</label>
        <select id="newMemberRoommate" class="form-select">
          <option value="独住">独住</option>
          ${memberNames}
        </select>
      </div>
      
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveMember(${isEdit ? existingMember.id : 'null'})">${isEdit ? '保存' : '添加'}</button>
      </div>
    </div>
  `;
  
  openModal();
}

/**
 * 保存成员（添加或更新）
 * @param {number|null} memberId - 成员ID，null表示新增
 */
function saveMember(memberId) {
  const name = document.getElementById('newMemberName').value.trim();
  const gender = document.getElementById('newMemberGender').value;
  const role = document.getElementById('newMemberRole').value;
  const emoji = document.getElementById('newMemberEmoji').value.trim() || '👤';
  const roommate = document.getElementById('newMemberRoommate').value;
  
  if (!name) {
    alert('请输入成员姓名');
    return;
  }
  
  // 生成随机颜色
  const colors = ['#FF6B9D', '#FF9F43', '#EE5A24', '#A29BFE', '#FD79A8', '#00B894', '#0984E3', '#6C5CE7', '#FDCB6E'];
  const color = colors[tripData.members.length % colors.length];
  
  if (memberId === null) {
    // 新增成员
    const newId = Math.max(...tripData.members.map(m => m.id)) + 1;
    tripData.members.push({
      id: newId,
      name,
      gender,
      role,
      emoji,
      color,
      tasks: [],
      roommate
    });
  } else {
    // 更新成员
    const index = tripData.members.findIndex(m => m.id === memberId);
    if (index !== -1) {
      tripData.members[index] = {
        ...tripData.members[index],
        name,
        gender,
        role,
        emoji,
        roommate
      };
    }
  }
  
  closeModal();
  renderMembers();
  renderRolesTable();
  renderSeatingPlan();
}


// ====================================================
// 预算管理函数
// ====================================================

/**
 * 渲染整个预算Tab
 * 调用所有预算相关的渲染函数
 */
function renderBudget() {
  renderBudgetCharts();
  renderBudgetSummary();
  renderBudgetChart();
  renderBudgetLegend();
  renderExpenseList();
  renderSplitCalculator();
}

/**
 * 渲染预算图表区域（分类饼图 + 人均费用柱状图）
 * 使用纯CSS+JS实现，不引入第三方库
 */
function renderBudgetCharts() {
  const container = document.getElementById('budgetCharts');
  if (!container) return;
  
  // 计算各分类实际支出（基于appState.budgetData）
  const categoryTotals = {};
  const categoryColors = {};
  const categoryIcons = {};
  
  // 初始化分类数据
  tripData.budget.categories.forEach(cat => {
    categoryTotals[cat.name] = 0;
    categoryColors[cat.name] = cat.color;
    categoryIcons[cat.name] = cat.icon;
  });
  
  // 汇总实际支出
  appState.budgetData.forEach(expense => {
    if (categoryTotals[expense.category] !== undefined) {
      categoryTotals[expense.category] += expense.amount;
    }
  });
  
  // 计算总支出
  const totalExpense = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);
  
  // 构建饼图conic-gradient
  let gradientParts = [];
  let currentAngle = 0;
  const categoriesWithData = [];
  
  Object.entries(categoryTotals).forEach(([name, amount]) => {
    if (amount > 0) {
      const percentage = amount / totalExpense;
      const angle = percentage * 360;
      categoriesWithData.push({
        name,
        amount,
        percentage,
        color: categoryColors[name],
        icon: categoryIcons[name]
      });
      gradientParts.push(`${categoryColors[name]} ${currentAngle}deg ${currentAngle + angle}deg`);
      currentAngle += angle;
    }
  });
  
  const pieGradient = gradientParts.length > 0 ? `conic-gradient(${gradientParts.join(', ')})` : 'conic-gradient(#ddd 0deg 360deg)';
  
  // 计算人均费用（按成员分组）
  const memberTotals = {};
  tripData.members.forEach(m => {
    memberTotals[m.name] = { amount: 0, color: m.color, emoji: m.emoji };
  });
  
  appState.budgetData.forEach(expense => {
    if (memberTotals[expense.paidBy]) {
      memberTotals[expense.paidBy].amount += expense.amount;
    }
  });
  
  // 找出最大金额用于计算柱子高度
  const maxAmount = Math.max(...Object.values(memberTotals).map(m => m.amount), 1);
  
  // 构建人均柱状图HTML
  const barChartHtml = Object.entries(memberTotals).map(([name, data]) => {
    const height = data.amount > 0 ? (data.amount / maxAmount * 100) : 4;
    const displayAmount = data.amount > 0 ? `¥${data.amount.toLocaleString()}` : '¥0';
    return `
      <div class="chart-bar-item">
        <div class="chart-bar-wrapper">
          <div class="chart-bar" style="height: ${height}%; background: ${data.color};">
            <span class="chart-bar-value">${displayAmount}</span>
          </div>
        </div>
        <div class="chart-bar-label">${data.emoji} ${name}</div>
      </div>
    `;
  }).join('');
  
  // 构建饼图图例HTML
  const pieLegendHtml = categoriesWithData.map(cat => `
    <div class="chart-legend-item">
      <div class="chart-legend-color" style="background: ${cat.color};"></div>
      <span class="chart-legend-name">${cat.icon} ${cat.name}</span>
      <span class="chart-legend-amount">¥${cat.amount.toLocaleString()}</span>
      <span class="chart-legend-pct">${(cat.percentage * 100).toFixed(1)}%</span>
    </div>
  `).join('');
  
  // 组合完整HTML
  container.innerHTML = `
    <div class="budget-charts-container">
      <div class="chart-section">
        <div class="chart-title">📊 费用分类占比</div>
        <div class="chart-pie-wrapper">
          <div class="chart-pie" style="background: ${pieGradient};">
            <div class="chart-pie-center">
              <span class="pie-center-label">总支出</span>
              <span class="pie-center-value">¥${totalExpense.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div class="chart-legend">
          ${pieLegendHtml || '<div class="chart-empty">暂无支出数据</div>'}
        </div>
      </div>
      <div class="chart-section">
        <div class="chart-title">👥 人均费用支出</div>
        <div class="chart-bars-container">
          ${barChartHtml}
        </div>
      </div>
    </div>
  `;
}

/**
 * 渲染预算概览统计卡片
 * 4个卡片：总预算、人均费用、已支出、剩余预算
 */
function renderBudgetSummary() {
  const container = document.getElementById('budgetSummary');
  if (!container) return;
  
  // 计算已记录支出总额
  const totalRecorded = appState.budgetData.reduce((sum, expense) => sum + expense.amount, 0);
  
  // 剩余预算
  const remaining = tripData.budget.total - totalRecorded;
  
  // 人均已付 = 总支出 / 9
  const perPersonPaid = (totalRecorded / tripData.meta.totalPeople).toFixed(0);
  
  container.innerHTML = `
    <div class="budget-stat" style="border-left: 4px solid #FF9F43;">
      <div class="budget-stat-label">总预算</div>
      <div class="budget-stat-value" style="color: #FF9F43;">¥${tripData.budget.total.toLocaleString()}</div>
      <div class="budget-stat-sub">9人7天</div>
    </div>
    <div class="budget-stat" style="border-left: 4px solid #0984E3;">
      <div class="budget-stat-label">人均预算</div>
      <div class="budget-stat-value" style="color: #0984E3;">¥${tripData.budget.perPerson.toLocaleString()}</div>
      <div class="budget-stat-sub">每人分摊</div>
    </div>
    <div class="budget-stat" style="border-left: 4px solid #00B894;">
      <div class="budget-stat-label">已记录支出</div>
      <div class="budget-stat-value" style="color: #00B894;">¥${totalRecorded.toLocaleString()}</div>
      <div class="budget-stat-sub">${appState.budgetData.length}笔记录</div>
    </div>
    <div class="budget-stat" style="border-left: 4px solid #A29BFE;">
      <div class="budget-stat-label">剩余预算</div>
      <div class="budget-stat-value" style="color: #A29BFE;">¥${remaining.toLocaleString()}</div>
      <div class="budget-stat-sub">人均应付 ¥${perPersonPaid}</div>
    </div>
  `;
}

/**
 * 使用Canvas API绘制预算分类饼图（圆环图）
 * 根据 tripData.budget.categories 数据绘制
 */
function renderBudgetChart() {
  const canvas = document.getElementById('budgetChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const categories = tripData.budget.categories;
  
  // 设置Canvas尺寸
  const size = 280;
  canvas.width = size;
  canvas.height = size;
  
  // 清除画布
  ctx.clearRect(0, 0, size, size);
  
  const centerX = size / 2;
  const centerY = size / 2;
  const outerRadius = size / 2 - 10;
  const innerRadius = outerRadius * 0.55; // 圆环内半径
  
  // 计算总金额
  const total = categories.reduce((sum, cat) => sum + cat.amount, 0);
  
  // 绘制扇形
  let startAngle = -Math.PI / 2; // 从顶部开始
  
  categories.forEach(category => {
    const sliceAngle = (category.amount / total) * 2 * Math.PI;
    
    // 绘制扇形
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, outerRadius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = category.color;
    ctx.fill();
    
    startAngle += sliceAngle;
  });
  
  // 绘制中心白色圆（形成圆环效果）
  ctx.beginPath();
  ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  
  // 绘制中心文字
  ctx.fillStyle = '#2D3436';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // 第一行：总预算
  ctx.font = '14px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('总预算', centerX, centerY - 12);
  
  // 第二行：金额
  ctx.font = 'bold 22px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillStyle = '#FF9F43';
  ctx.fillText('¥' + total.toLocaleString(), centerX, centerY + 14);
}

/**
 * 渲染预算分类图例
 * 每行：色块 | 分类名 | 金额 | 百分比
 */
function renderBudgetLegend() {
  const container = document.getElementById('budgetLegend');
  if (!container) return;
  
  const total = tripData.budget.total;
  
  container.innerHTML = tripData.budget.categories.map(category => {
    const percentage = ((category.amount / total) * 100).toFixed(1);
    
    // 获取该分类在appState.budgetData中的icon
    const expense = appState.budgetData.find(e => e.category === category.name);
    const icon = expense ? getCategoryIcon(expense.category) : category.icon;
    
    return `
      <div class="legend-item">
        <div class="legend-dot" style="background: ${category.color};"></div>
        <span class="legend-name">${category.icon} ${category.name}</span>
        <span class="legend-amount">¥${category.amount.toLocaleString()}</span>
        <span class="legend-pct">${percentage}%</span>
      </div>
    `;
  }).join('');
}

/**
 * 根据分类名获取对应的icon
 * @param {string} categoryName - 分类名称
 * @returns {string} emoji图标
 */
function getCategoryIcon(categoryName) {
  const category = tripData.budget.categories.find(c => c.name === categoryName);
  return category ? category.icon : '📦';
}

/**
 * 渲染费用记录列表
 * 每条记录：分类icon | 项目名+日期+付款人 | 金额 | 删除按钮
 */
function renderExpenseList() {
  const container = document.getElementById('expenseList');
  if (!container) return;
  
  if (appState.budgetData.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">💸</div>
        <div>暂无费用记录</div>
        <div style="margin-top: 8px;">点击上方"记录费用"按钮添加</div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = appState.budgetData.map((expense, index) => {
    const icon = getCategoryIcon(expense.category);
    
    return `
      <div class="expense-item">
        <span class="expense-cat">${icon}</span>
        <div class="expense-info">
          <div class="expense-name">${expense.item}</div>
          <div class="expense-meta">${expense.date} · ${expense.paidBy}</div>
        </div>
        <span class="expense-amount">-¥${expense.amount.toLocaleString()}</span>
        <button class="expense-delete" onclick="deleteExpense(${index})" title="删除">🗑️</button>
      </div>
    `;
  }).join('');
}

/**
 * 添加费用记录
 * 弹出模态框让用户输入费用信息
 */
function addExpense() {
  const modalBox = document.getElementById('modalBox');
  
  // 生成日期选项（旅行期间的日期）
  const dateOptions = tripData.itinerary.map(day => 
    `<option value="${day.date}">${day.date} (${day.dayOfWeek})</option>`
  ).join('');
  
  // 分类选项
  const categoryOptions = tripData.budget.categories.map(cat => 
    `<option value="${cat.name}">${cat.icon} ${cat.name}</option>`
  ).join('');
  
  // 成员选项
  const memberOptions = tripData.members.map(m => 
    `<option value="${m.name}">${m.emoji} ${m.name}</option>`
  ).join('');
  
  modalBox.innerHTML = `
    <div class="modal-title">💰 记录费用</div>
    <div class="modal-form">
      <div class="form-group">
        <label class="form-label">日期</label>
        <select id="expenseDate" class="form-select">
          <option value="">选择日期</option>
          ${dateOptions}
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">分类</label>
        <select id="expenseCategory" class="form-select">
          <option value="">选择分类</option>
          ${categoryOptions}
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">项目名称</label>
        <input type="text" id="expenseItem" class="form-input" placeholder="例如：海鲜晚餐">
      </div>
      
      <div class="form-group">
        <label class="form-label">金额 (¥)</label>
        <input type="number" id="expenseAmount" class="form-input" placeholder="0.00" min="0" step="0.01">
      </div>
      
      <div class="form-group">
        <label class="form-label">付款人</label>
        <select id="expensePaidBy" class="form-select">
          <option value="">选择付款人</option>
          ${memberOptions}
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">备注</label>
        <textarea id="expenseNote" class="form-textarea" placeholder="可选：备注信息"></textarea>
      </div>
      
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="saveExpense()">保存</button>
      </div>
    </div>
  `;
  
  openModal();
}

/**
 * 保存费用记录
 */
function saveExpense() {
  const date = document.getElementById('expenseDate').value;
  const category = document.getElementById('expenseCategory').value;
  const item = document.getElementById('expenseItem').value.trim();
  const amount = parseFloat(document.getElementById('expenseAmount').value);
  const paidBy = document.getElementById('expensePaidBy').value;
  const note = document.getElementById('expenseNote').value.trim();
  
  // 验证必填项
  if (!date || !category || !item || isNaN(amount) || amount <= 0) {
    alert('请填写所有必填项');
    return;
  }
  
  if (!paidBy) {
    alert('请选择付款人');
    return;
  }
  
  // 生成新ID
  const newId = Math.max(...appState.budgetData.map(e => e.id), 0) + 1;
  
  // 添加到预算数据
  appState.budgetData.push({
    id: newId,
    date,
    category,
    item,
    amount,
    paidBy,
    splitWith: '全体',
    note
  });
  
  closeModal();
  if (typeof syncExpenses === 'function') syncExpenses();
  renderBudget();
  if (typeof showToast === 'function') showToast('费用已记录 ✓');
}

/**
 * 删除费用记录
 * @param {number} index - 费用记录索引
 */
function deleteExpense(index) {
  showConfirm('确定要删除这条费用记录吗？', function() {
    appState.budgetData.splice(index, 1);
    if (typeof syncExpenses === 'function') syncExpenses();
    renderBudget();
    if (typeof showToast === 'function') showToast('已删除 ✓');
  });
}

/**
 * 渲染AA分摊计算器
 * 计算每人应付金额 = 总支出 / 9
 * 显示9人各自应付金额的网格
 */
function renderSplitCalculator() {
  const container = document.getElementById('splitCalculator');
  if (!container) return;
  
  // 计算总支出
  const totalSpent = appState.budgetData.reduce((sum, expense) => sum + expense.amount, 0);
  
  // 计算每人应付
  const perPersonOwe = totalSpent / tripData.meta.totalPeople;
  
  // 计算每人已付
  const paidByPerson = {};
  tripData.members.forEach(m => paidByPerson[m.name] = 0);
  appState.budgetData.forEach(expense => {
    if (paidByPerson[expense.paidBy] !== undefined) {
      paidByPerson[expense.paidBy] += expense.amount;
    }
  });
  
  container.innerHTML = `
    <div class="split-header">
      总支出 ¥${totalSpent.toLocaleString()} ÷ ${tripData.meta.totalPeople}人 = <strong style="color: var(--primary);">¥${perPersonOwe.toFixed(0)}/人</strong>
    </div>
    <div class="split-grid">
      ${tripData.members.map(member => {
        const paid = paidByPerson[member.name] || 0;
        const owe = perPersonOwe;
        const balance = paid - owe; // 正数表示多付，负数表示少付
        
        let balanceText = '';
        let balanceClass = '';
        if (balance > 0) {
          balanceText = `+¥${balance.toFixed(0)}`;
          balanceClass = 'color: #00B894;'; // 多付显示绿色
        } else if (balance < 0) {
          balanceText = `-¥${Math.abs(balance).toFixed(0)}`;
          balanceClass = 'color: #FF6B9D;'; // 少付显示粉色
        } else {
          balanceText = '已结清';
          balanceClass = 'color: #A29BFE;';
        }
        
        return `
          <div class="split-item" style="border-left: 3px solid ${member.color};">
            <div class="split-name">${member.emoji} ${member.name}</div>
            <div class="split-amount">¥${owe.toFixed(0)}</div>
            <div style="font-size: 11px; margin-top: 4px; color: var(--text-light);">
              已付: ¥${paid.toFixed(0)}
            </div>
            <div style="font-size: 12px; margin-top: 4px; font-weight: 600; ${balanceClass}">
              ${balanceText}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}


// ====================================================
// 导出函数供外部调用
// ====================================================

// 将函数挂载到全局，供 app-core.js 的 switchTab 调用
window.renderMembers = renderMembers;
window.renderRolesTable = renderRolesTable;
window.renderSeatingPlan = renderSeatingPlan;
window.addMember = addMember;
window.saveMember = saveMember;
window.showMemberDetail = showMemberDetail;
window.editMember = editMember;

window.renderBudget = renderBudget;
window.renderBudgetSummary = renderBudgetSummary;
window.renderBudgetChart = renderBudgetChart;
window.renderBudgetLegend = renderBudgetLegend;
window.renderExpenseList = renderExpenseList;
window.addExpense = addExpense;
window.saveExpense = saveExpense;
window.deleteExpense = deleteExpense;
window.renderSplitCalculator = renderSplitCalculator;
window.getCategoryIcon = getCategoryIcon;
