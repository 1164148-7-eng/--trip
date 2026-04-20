// ====================================================
// Lucky Draw · 抽签转盘
// 随机决定谁做什么事情、选谁、分配任务等
// ====================================================

(function() {
  'use strict';

  // 预设选项模板
  const LUCKY_TEMPLATES = {
    who: {
      label: '🤚 谁来决定',
      options: () => {
        const members = (tripData.members && tripData.members.length > 0)
          ? tripData.members.map(m => m.name)
          : ['成员1', '成员2', '成员3', '成员4', '成员5'];
        return members;
      }
    },
    who_pays: {
      label: '💰 谁来买单',
      options: () => {
        const members = (tripData.members && tripData.members.length > 0)
          ? tripData.members.map(m => m.name)
          : ['成员1', '成员2', '成员3', '成员4', '成员5'];
        return members;
      }
    },
    who_cooks: {
      label: '🍳 谁来做饭',
      options: () => {
        const members = (tripData.members && tripData.members.length > 0)
          ? tripData.members.map(m => m.name)
          : ['成员1', '成员2', '成员3', '成员4', '成员5'];
        return members;
      }
    },
    seat: {
      label: '🚗 座位顺序',
      options: () => {
        const members = (tripData.members && tripData.members.length > 0)
          ? tripData.members.map(m => m.name)
          : ['成员1', '成员2', '成员3', '成员4', '成员5'];
        return members;
      }
    },
    room: {
      label: '🛏️ 房间分配',
      options: () => {
        const members = (tripData.members && tripData.members.length > 0)
          ? tripData.members.map(m => m.name)
          : ['成员1', '成员2', '成员3', '成员4', '成员5'];
        return members;
      }
    },
    activity: {
      label: '🎯 下午活动',
      options: () => ['游泳', '冲浪', '打牌', '海边散步', '泡温泉', '逛街', '睡午觉', '拍照打卡', '喝下午茶', '打球']
    },
    dinner: {
      label: '🍽️ 今晚吃什么',
      options: () => ['海鲜大排档', '海南鸡饭', '椰子鸡火锅', '烧烤', '清补凉', '糟粕醋火锅', '文昌鸡', '和乐蟹', '自己做饭', '外卖']
    },
    truth: {
      label: '🤔 真心话',
      options: () => [
        '说出手机里最 embarrassing 的聊天记录',
        '模仿一个在座的人',
        '说出对旅行最期待的事',
        '分享一件从没告诉别人的事',
        '用三个词形容自己',
        '对左边的人说一句真心话',
        '即兴唱一首歌的副歌',
        '说出你觉得最好笑的瞬间'
      ]
    },
    dare: {
      label: '🔥 大冒险',
      options: () => [
        '做10个俯卧撑',
        '学猫叫30秒',
        '用搞笑表情自拍发群',
        '说出手机相册第5张照片',
        '表演一段即兴舞蹈',
        '给一个人发一条语音说"我想你了"',
        '蒙眼猜食物',
        '模仿一个表情包动作'
      ]
    },
    number: {
      label: '🎲 随机数字',
      options: () => null // 特殊处理，不显示选项
    }
  };

  // 历史记录
  const drawHistory = [];

  // 滚动动画状态
  let isSpinning = false;
  let spinInterval = null;

  // ========== 渲染主界面 ==========
  function renderLuckyDraw() {
    const container = document.getElementById('tab-luckydraw');
    if (!container) return;

    container.innerHTML = `
      <div class="luckydraw-container">
        <!-- 头部 -->
        <div class="luckydraw-header">
          <div class="luckydraw-title">🎰 抽签转盘</div>
          <p class="luckydraw-subtitle">让命运来做决定吧！</p>
        </div>

        <!-- 快速模板 -->
        <div class="luckydraw-templates">
          <div class="luckydraw-templates-label">快速选择</div>
          <div class="luckydraw-templates-grid">
            ${Object.entries(LUCKY_TEMPLATES).map(([key, tpl]) => `
              <button class="luckydraw-tpl-btn" onclick="luckyDraw.selectTemplate('${key}')">
                ${tpl.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- 转盘区域 -->
        <div class="luckydraw-wheel-section">
          <div class="luckydraw-wheel" id="luckyWheel">
            <div class="luckydraw-wheel-inner" id="luckyWheelInner">
              <span class="luckydraw-wheel-text" id="luckyWheelText">？</span>
            </div>
          </div>
          <button class="luckydraw-spin-btn" id="luckySpinBtn" onclick="luckyDraw.spin()">
            抽！
          </button>
        </div>

        <!-- 结果显示 -->
        <div class="luckydraw-result" id="luckyResult" style="display:none">
          <div class="luckydraw-result-card">
            <div class="luckydraw-result-emoji">🎉</div>
            <div class="luckydraw-result-text" id="luckyResultText"></div>
          </div>
        </div>

        <!-- 自定义选项 -->
        <div class="luckydraw-custom">
          <div class="card-header">
            <h3>✏️ 自定义选项</h3>
          </div>
          <div class="luckydraw-custom-inputs" id="luckyCustomInputs">
            <div class="luckydraw-custom-row">
              <input type="text" class="luckydraw-input" placeholder="输入选项（回车添加）" id="luckyInputField" onkeydown="luckyDraw.handleInputKey(event)">
              <button class="btn-primary btn-sm" onclick="luckyDraw.addCustomOption()" style="white-space:nowrap">+ 添加</button>
            </div>
            <div class="luckydraw-options-tags" id="luckyOptionsTags"></div>
          </div>
        </div>

        <!-- 历史记录 -->
        <div class="luckydraw-history" id="luckyHistory" style="display:none">
          <div class="card-header">
            <h3>📜 抽签历史</h3>
            <button class="btn-sm" onclick="luckyDraw.clearHistory()">清空</button>
          </div>
          <div class="luckydraw-history-list" id="luckyHistoryList"></div>
        </div>
      </div>
    `;

    // 默认选中"谁来决定"
    selectTemplate('who');
  }

  // ========== 模板选择 ==========
  function selectTemplate(key) {
    const tpl = LUCKY_TEMPLATES[key];
    if (!tpl) return;

    window._luckyDrawOptions = tpl.options();

    // 高亮选中按钮
    document.querySelectorAll('.luckydraw-tpl-btn').forEach(btn => btn.classList.remove('active'));
    const btn = document.querySelector(`.luckydraw-tpl-btn[onclick="luckyDraw.selectTemplate('${key}')"]`);
    if (btn) btn.classList.add('active');

    // 如果是随机数字，显示数字输入
    if (key === 'number') {
      const tagsContainer = document.getElementById('luckyOptionsTags');
      if (tagsContainer) {
        tagsContainer.innerHTML = `
          <div class="luckydraw-number-config">
            <label>范围：</label>
            <input type="number" id="luckyMinNum" value="1" min="0" style="width:60px;padding:6px 8px;border:1px solid #ddd;border-radius:8px;font-size:14px">
            <span>~</span>
            <input type="number" id="luckyMaxNum" value="100" min="1" style="width:60px;padding:6px 8px;border:1px solid #ddd;border-radius:8px;font-size:14px">
          </div>
        `;
      }
      window._luckyDrawMode = 'number';
    } else {
      window._luckyDrawMode = 'options';
      renderOptionsTags();
    }

    // 隐藏结果
    const resultEl = document.getElementById('luckyResult');
    if (resultEl) resultEl.style.display = 'none';
  }

  // ========== 自定义选项 ==========
  function addCustomOption() {
    const input = document.getElementById('luckyInputField');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;

    if (!window._luckyDrawOptions) window._luckyDrawOptions = [];
    window._luckyDrawOptions.push(val);
    input.value = '';
    window._luckyDrawMode = 'options';
    renderOptionsTags();

    // 取消模板高亮
    document.querySelectorAll('.luckydraw-tpl-btn').forEach(btn => btn.classList.remove('active'));
  }

  function removeOption(index) {
    if (!window._luckyDrawOptions) return;
    window._luckyDrawOptions.splice(index, 1);
    renderOptionsTags();
  }

  function handleInputKey(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomOption();
    }
  }

  function renderOptionsTags() {
    const tagsContainer = document.getElementById('luckyOptionsTags');
    if (!tagsContainer || !window._luckyDrawOptions) return;
    tagsContainer.innerHTML = window._luckyDrawOptions.map((opt, i) => `
      <span class="luckydraw-tag">
        ${opt}
        <span class="luckydraw-tag-remove" onclick="luckyDraw.removeOption(${i})">×</span>
      </span>
    `).join('');
  }

  // ========== 转盘动画 ==========
  function spin() {
    if (isSpinning) return;

    const options = window._luckyDrawOptions;
    const mode = window._luckyDrawMode;

    if (mode === 'number') {
      const minEl = document.getElementById('luckyMinNum');
      const maxEl = document.getElementById('luckyMaxNum');
      const min = parseInt(minEl?.value) || 1;
      const max = parseInt(maxEl?.value) || 100;
      if (min >= max) {
        showToast('最小值必须小于最大值');
        return;
      }
    }

    if (mode !== 'number' && (!options || options.length < 2)) {
      showToast('至少需要2个选项才能抽签！');
      return;
    }

    isSpinning = true;
    const btn = document.getElementById('luckySpinBtn');
    if (btn) { btn.textContent = '...'; btn.classList.add('spinning'); }

    const wheelText = document.getElementById('luckyWheelText');
    const wheelInner = document.getElementById('luckyWheelInner');
    const resultEl = document.getElementById('luckyResult');
    if (resultEl) resultEl.style.display = 'none';

    // 生成最终结果
    let finalResult;
    if (mode === 'number') {
      const minEl = document.getElementById('luckyMinNum');
      const maxEl = document.getElementById('luckyMaxNum');
      const min = parseInt(minEl?.value) || 1;
      const max = parseInt(maxEl?.value) || 100;
      finalResult = Math.floor(Math.random() * (max - min + 1)) + min;
    } else {
      finalResult = options[Math.floor(Math.random() * options.length)];
    }

    // 滚动动画：快速切换显示不同选项
    let count = 0;
    const totalSpins = 20 + Math.floor(Math.random() * 10); // 20-30次滚动
    let delay = 50; // 起始速度

    function animate() {
      count++;
      if (count >= totalSpins) {
        // 最终结果
        if (wheelText) wheelText.textContent = finalResult;
        if (wheelInner) wheelInner.classList.add('final-pulse');
        setTimeout(() => {
          if (wheelInner) wheelInner.classList.remove('final-pulse');
        }, 600);
        showResult(finalResult, mode);
        isSpinning = false;
        if (btn) { btn.textContent = '抽！'; btn.classList.remove('spinning'); }
        return;
      }

      // 随机显示
      if (mode === 'number') {
        const minEl = document.getElementById('luckyMinNum');
        const maxEl = document.getElementById('luckyMaxNum');
        const min = parseInt(minEl?.value) || 1;
        const max = parseInt(maxEl?.value) || 100;
        if (wheelText) wheelText.textContent = Math.floor(Math.random() * (max - min + 1)) + min;
      } else {
        if (wheelText) wheelText.textContent = options[Math.floor(Math.random() * options.length)];
      }

      // 逐渐减速
      if (count > totalSpins * 0.6) {
        delay += 30;
      } else if (count > totalSpins * 0.4) {
        delay += 10;
      }

      setTimeout(animate, delay);
    }

    animate();
  }

  // ========== 显示结果 ==========
  function showResult(result, mode) {
    const resultEl = document.getElementById('luckyResult');
    const resultText = document.getElementById('luckyResultText');

    if (!resultEl || !resultText) return;

    const displayResult = mode === 'number' ? `随机数字：${result}` : result;
    resultText.innerHTML = displayResult;

    resultEl.style.display = 'flex';
    resultEl.style.animation = 'none';
    resultEl.offsetHeight; // reflow
    resultEl.style.animation = 'luckydrawPop 0.5s ease-out';

    // 记录历史
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
    drawHistory.unshift({ result: displayResult, time: timeStr, date: now.toLocaleDateString('zh-CN') });
    if (drawHistory.length > 50) drawHistory.pop();
    renderHistory();

    // 播放简单的粒子效果
    createConfetti();
  }

  // ========== 粒子效果 ==========
  function createConfetti() {
    const wheelSection = document.querySelector('.luckydraw-wheel-section');
    if (!wheelSection) return;

    const colors = ['#FF6B9D', '#A29BFE', '#00CEC9', '#FF9F43', '#00B894', '#6C5CE7', '#FDCB6E', '#E17055'];
    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'luckydraw-confetti';
      confetti.style.cssText = `
        position: absolute;
        width: ${4 + Math.random() * 8}px;
        height: ${4 + Math.random() * 8}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        left: ${40 + Math.random() * 20}%;
        top: 50%;
        opacity: 1;
        pointer-events: none;
        z-index: 100;
      `;
      wheelSection.style.position = 'relative';
      wheelSection.appendChild(confetti);

      const angle = Math.random() * Math.PI * 2;
      const velocity = 80 + Math.random() * 120;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity - 100;

      let x = 0, y = 0, opacity = 1, rotation = 0;
      const rotSpeed = (Math.random() - 0.5) * 720;

      function animConfetti() {
        x += vx * 0.02;
        y += vy * 0.02 + 2; // gravity
        opacity -= 0.02;
        rotation += rotSpeed * 0.02;

        confetti.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
        confetti.style.opacity = opacity;

        if (opacity > 0) {
          requestAnimationFrame(animConfetti);
        } else {
          confetti.remove();
        }
      }
      requestAnimationFrame(animConfetti);
    }
  }

  // ========== 历史记录 ==========
  function renderHistory() {
    const container = document.getElementById('luckyHistory');
    const list = document.getElementById('luckyHistoryList');
    if (!container || !list) return;

    if (drawHistory.length === 0) {
      container.style.display = 'none';
      return;
    }

    container.style.display = 'block';
    list.innerHTML = drawHistory.map((h, i) => `
      <div class="luckydraw-history-item">
        <span class="luckydraw-history-result">${h.result}</span>
        <span class="luckydraw-history-time">${h.date} ${h.time}</span>
      </div>
    `).join('');
  }

  function clearHistory() {
    drawHistory.length = 0;
    renderHistory();
  }

  // ========== Toast 提示 ==========
  function showToast(msg) {
    let toast = document.getElementById('luckyToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'luckyToast';
      toast.style.cssText = `
        position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
        background: rgba(0,0,0,0.8); color: #fff; padding: 10px 20px;
        border-radius: 20px; font-size: 14px; z-index: 9999;
        transition: opacity 0.3s;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 2000);
  }

  // ========== 注册到全局 ==========
  window.luckyDraw = {
    renderLuckyDraw,
    selectTemplate,
    addCustomOption,
    removeOption,
    handleInputKey,
    spin,
    clearHistory
  };

})();
