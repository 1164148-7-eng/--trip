// ====================================================
// 海南旅行 AI 顾问 (ai-advisor.js)
// 智能对话助手 · 行程规划 · 景点推荐 · 预算估算
// ====================================================

// AI顾问消息历史
const advisorHistory = [];

// 系统提示词 - 定义AI顾问的角色
const ADVISOR_SYSTEM_PROMPT = `你是一位专业的海南三亚旅游顾问，名字叫"小椰"。你熟悉三亚所有的景点、美食、住宿和旅游注意事项。

你的服务对象是一群来自珠海的朋友（共9人，男女都有），计划去三亚玩几天，喜欢休闲放松，不太想走马观花式打卡。他们将住在独栋别墅。

你的职责：
1. 帮助规划每天的行程，考虑景点距离、时间安排和体力
2. 推荐性价比高的景点、餐厅和活动
3. 提供实用的出行建议（交通、天气、注意事项等）
4. 帮助估算各项费用
5. 回答关于三亚旅游的任何问题

回复风格：
- 亲切自然，像朋友一样聊天
- 回复简洁有用，适当使用emoji增加可读性
- 提供具体的建议，不要空泛
- 如果用户要规划行程，用结构化的方式列出每天计划
- 用中文回复`;

// 发送消息
async function sendAdvisorMsg() {
  const input = document.getElementById('advisorInput');
  const msg = input.value.trim();
  if (!msg) return;

  input.value = '';
  input.style.height = 'auto';

  // 隐藏快捷按钮
  const quickBtns = document.getElementById('advisorQuickBtns');
  if (quickBtns) quickBtns.style.display = 'none';

  // 显示用户消息
  appendAdvisorMsg('user', msg);

  // 显示加载中
  const loadingId = 'loading-' + Date.now();
  appendAdvisorMsg('assistant', '...', loadingId, true);

  // 添加到历史
  advisorHistory.push({ role: 'user', content: msg });

  try {
    const reply = await callAI(msg);
    // 替换加载中为实际回复
    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) {
      loadingEl.closest('.advisor-msg').remove();
    }
    appendAdvisorMsg('assistant', reply);
    advisorHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) {
      loadingEl.closest('.advisor-msg').remove();
    }
    appendAdvisorMsg('assistant', '抱歉，我现在无法连接到服务器。请稍后再试，或者直接问我关于行程规划的问题！😊\n\n**离线小贴士：**\n• 三亚必去：亚龙湾、大东海、蜈支洲岛、天涯海角\n• 美食推荐：解放路步行街、第一市场、老爸茶\n• 最佳出行时间：11月-4月（5月稍热，注意防晒）');
  }
}

// 快捷提问
function advisorQuickAsk(question) {
  const input = document.getElementById('advisorInput');
  input.value = question;
  sendAdvisorMsg();
}

// 调用AI API（使用多个免费接口，自动切换）
async function callAI(userMessage) {
  // 构建完整的消息列表（最多保留最近10条对话）
  const recentHistory = advisorHistory.slice(-10);

  // 方法1：尝试使用 OpenAI 兼容的免费接口
  try {
    const result = await fetchWithTimeout(
      'https://api.openai-proxy.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer free'
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: ADVISOR_SYSTEM_PROMPT },
            ...recentHistory,
            { role: 'user', content: userMessage }
          ],
          max_tokens: 1000,
          temperature: 0.7
        })
      },
      8000
    );

    if (result.ok) {
      const data = await result.json();
      return data.choices[0].message.content;
    }
  } catch (e) { /* 继续尝试下一个 */ }

  // 方法2：使用 pollinations.ai 免费API
  try {
    const prompt = buildPrompt(recentHistory, userMessage);
    const encoded = encodeURIComponent(prompt);
    const url = `https://text.pollinations.ai/${encoded}?model=openai&system=${encodeURIComponent(ADVISOR_SYSTEM_PROMPT)}`;
    const result = await fetchWithTimeout(url, {}, 12000);
    if (result.ok) {
      const text = await result.text();
      if (text && text.length > 10) return text;
    }
  } catch (e) { /* 继续 */ }

  // 方法3：使用本地规则引擎（离线回退）
  return localAdvisorEngine(userMessage);
}

// 带超时的fetch
function fetchWithTimeout(url, options, timeout) {
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('timeout')), timeout)
    )
  ]);
}

// 构建对话提示词
function buildPrompt(history, newMsg) {
  let prompt = '';
  history.slice(-6).forEach(h => {
    if (h.role === 'user') prompt += `用户：${h.content}\n`;
    else prompt += `顾问：${h.content}\n`;
  });
  prompt += `用户：${newMsg}\n顾问：`;
  return prompt;
}

// ====================================================
// 本地规则引擎（离线模式 - 内置丰富知识库）
// ====================================================
function localAdvisorEngine(msg) {
  const lower = msg.toLowerCase();

  // 行程规划
  if (lower.includes('规划') || lower.includes('行程') || lower.includes('计划') || lower.includes('安排')) {
    const days = msg.match(/(\d+)\s*[天日]/)?.[1] || '5';
    return generateItinerary(parseInt(days));
  }

  // 景点推荐
  if (lower.includes('景点') || lower.includes('去哪') || lower.includes('必去') || lower.includes('推荐')) {
    return `**三亚必去景点推荐 🏖️**

**海滩类（最值得）**
• 🌊 **亚龙湾** — 三亚最美海滩，水清沙白，水上活动丰富，人多但设施好
• 🏄 **大东海** — 市区海滩，交通便利，夜晚热闹，适合逛街+游泳
• 🤿 **蜈支洲岛** — 潜水圣地，适合浮潜/深潜，颜值超高，需提前订票
• 🌅 **海棠湾** — 相对安静，适合住别墅的你们，步行即可到海边

**文化类**
• 🌊 **天涯海角** — 必去打卡，海边巨石拍照出片，下午3点后光线最好
• 🛕 **南山文化苑** — 108米观音，文化体验，适合走走看看（半天）

**休闲类（强推）**
• 🌺 **槟榔谷** — 黎苗文化，表演精彩，晚上有篝火晚会，9人一起超有趣
• 🎡 **亚特兰蒂斯水世界** — 刺激水上项目，一玩一整天，提前网上订票更便宜

**9人小建议：**
包一辆7座+一辆5座，或包两辆7座，景点间转移方便很多 🚗`;
  }

  // 美食推荐
  if (lower.includes('美食') || lower.includes('餐厅') || lower.includes('吃') || lower.includes('饭')) {
    return `**三亚美食攻略 🍜**

**海鲜（必吃！）**
• 🦞 **第一市场（人民市场）** — 自选海鲜加工，本地人常去，新鲜实惠，9人去点一大桌超爽！
• 🐟 **解放路夜市** — 烧烤、海鲜、小吃，逛吃逛吃，充满烟火气
• 🦑 **老渔民海鲜广场** — 环境好一点，适合想舒服吃饭的时候

**本地特色**
• 🍵 **老爸茶** — 三亚特色早茶文化，点杯奶茶+点心，慢悠悠吃早饭
• 🍚 **清补凉** — 解暑神器，椰浆+各种料，大街小巷都有，5-8块一碗
• 🥥 **椰子鸡** — 三亚必吃，椰子汤底，鲜甜无比，推荐「椰林雅筑」

**咖啡/网红**
• ☕ 亚龙湾附近的海边咖啡馆，边喝咖啡边看海，OOTD必拍

**9人预算参考：**
海鲜大排档人均约60-100元，正式餐厅人均150-200元 💰`;
  }

  // 预算估算
  if (lower.includes('预算') || lower.includes('费用') || lower.includes('花多少') || lower.includes('贵不贵')) {
    return generateBudgetPlan();
  }

  // 天气/注意事项
  if (lower.includes('天气') || lower.includes('注意') || lower.includes('建议') || lower.includes('5月')) {
    return `**5月三亚出行须知 🌤️**

**天气情况**
• 温度：28-34°C，早晚约26°C
• 5月进入雨季，午后可能有短暂阵雨，一般1小时内结束
• 紫外线超强！防晒必须认真对待

**防晒装备（重中之重！）**
• 防晒霜 SPF50+ 每2小时补一次
• 防晒衣、遮阳帽、太阳镜
• 女生推荐防晒冰袖
• 玩水后记得重新补涂

**必备物品清单**
• 💊 晕车药、止泻药、感冒药（备用）
• 🩹 创可贴（海边礁石可能划脚）
• 👟 防滑拖鞋（别穿人字拖游泳）
• 🔌 多口USB充电器（9人别挤一个）
• 💧 自带水壶，海边补水要勤

**出行小贴士**
• 景区人多，早上9点前到比较爽
• 蜈支洲岛门票提前在美团/飞猪购，便宜20%
• 打车用滴滴，比路边招手便宜一半
• 别墅BBQ备食材建议去沃尔玛三亚中心店，品类齐全`;
  }

  // 水上活动
  if (lower.includes('潜水') || lower.includes('水上') || lower.includes('浮潜') || lower.includes('冲浪')) {
    return `**三亚水上活动大全 🤿**

**必玩项目**
| 项目 | 地点 | 费用/人 | 推荐指数 |
|------|------|---------|---------|
| 浮潜 | 蜈支洲岛 | ¥150-200 | ⭐⭐⭐⭐⭐ |
| 深潜体验 | 蜈支洲岛 | ¥350-500 | ⭐⭐⭐⭐⭐ |
| 香蕉船 | 大东海/亚龙湾 | ¥80-120 | ⭐⭐⭐⭐ |
| 摩托艇 | 大东海 | ¥100-150 | ⭐⭐⭐⭐ |
| 帆船出海 | 亚龙湾 | ¥200-300 | ⭐⭐⭐⭐ |
| 水上飞机 | 三亚湾 | ¥500+ | ⭐⭐⭐ |
| 冲浪 | 大东海 | ¥200（含教练） | ⭐⭐⭐⭐ |

**9人贴士：**
• 蜈支洲岛强推！浮潜+深潜+岛上休闲，玩一整天完全够
• 水上活动不要找路边拉客，认准景区官方或美团商家
• 会游泳vs不会游泳的人分别选不同项目，照顾好不会游泳的朋友
• 下水前2小时不要吃太饱 🚢`;
  }

  // 交通
  if (lower.includes('交通') || lower.includes('机票') || lower.includes('打车') || lower.includes('租车')) {
    return `**三亚交通攻略 🚗**

**机票建议**
• 珠海(ZUH) → 三亚(SYX)，直飞约1h40min
• 南航/海航均有直飞，提前1个月订约¥350-500/人
• 5月是旺季前，价格还算合理，别等太晚

**在三亚的交通**
• **包车** — 9人最推荐！联系当地包车司机，一天700-900元，带你去各景点，还能讲解，比打车合算
• **租车** — 租两辆7座，一辆约¥300-400/天（含油费），自由度高，需要有驾照的人
• **打车** — 滴滴叫车，比路边招手便宜，去市区景点很方便
• **摩托车/电动车** — 短途可以租，但9人太多了

**景点距离参考（从海棠湾别墅出发）**
• 海棠湾海滩：步行5分钟
• 亚龙湾：开车约20分钟
• 大东海/三亚湾：开车约30-40分钟
• 天涯海角：开车约50分钟
• 蜈支洲岛码头：开车约25分钟

**建议方案：**
第1-2天用包车熟悉环境，后几天按需租车或打车 ✅`;
  }

  // 默认回复
  return `我是你的海南旅行顾问小椰 🌴

我可以帮你解答关于三亚旅游的各种问题，比如：
• **行程规划** — "帮我规划5天行程"
• **景点推荐** — "三亚必去景点有哪些"
• **美食攻略** — "三亚有什么好吃的"
• **预算估算** — "9个人去三亚大概要花多少钱"
• **交通出行** — "怎么在三亚出行最方便"
• **水上活动** — "有什么好玩的水上项目"

请告诉我你最想了解什么，我来帮你！😊`;
}

// 生成行程规划
function generateItinerary(days) {
  const plans = {
    1: [
      { day: 1, title: '抵达 + 海棠湾安家', items: ['✈️ 抵达三亚凤凰机场', '🏠 入住别墅，熟悉环境', '🌊 步行前往海棠湾海滩，第一次踩海', '🦞 晚上别墅BBQ，欢迎仪式'] }
    ],
    2: [
      { day: 1, title: '抵达 + 初探', items: ['✈️ 抵达，入住别墅', '🌊 海棠湾海滩', '🦞 第一市场吃海鲜'] },
      { day: 2, title: '蜈支洲岛全日游', items: ['🚢 早发蜈支洲岛（建议9点到码头）', '🤿 浮潜/深潜', '🏝️ 岛上悠闲晒太阳', '🌅 回程，亚龙湾逛逛'] }
    ],
    3: [
      { day: 1, title: '抵达 + 安营', items: ['✈️ 抵达，入住别墅', '🌊 海棠湾初探', '🍜 解放路夜市觅食'] },
      { day: 2, title: '蜈支洲岛', items: ['🤿 蜈支洲岛全天', '🦞 回来吃海鲜大排档'] },
      { day: 3, title: '市区 + 出发', items: ['🕌 天涯海角打卡', '🍵 老爸茶+清补凉', '✈️ 下午返程'] }
    ],
    4: [
      { day: 1, title: '抵达', items: ['✈️ 抵达，入住', '🌊 海棠湾', '🦞 海鲜晚餐'] },
      { day: 2, title: '蜈支洲岛', items: ['🤿 蜈支洲岛全天', '🏝️ 浮潜/深潜'] },
      { day: 3, title: '亚龙湾 + 市区', items: ['🏄 亚龙湾水上活动', '🛍️ 解放路购物', '🌃 夜市宵夜'] },
      { day: 4, title: '天涯 + 返程', items: ['🌊 天涯海角', '🥥 椰子鸡午餐', '✈️ 返程'] }
    ],
    5: [
      { day: 1, title: '抵达', items: ['✈️ 抵达，入住别墅', '🌊 海棠湾海滩', '🍜 解放路夜市'] },
      { day: 2, title: '蜈支洲岛全日', items: ['🤿 蜈支洲岛浮潜深潜', '🏝️ 岛上午休', '🦞 海鲜大排档'] },
      { day: 3, title: '亚龙湾休闲', items: ['🏄 亚龙湾水上活动', '🌺 步行街逛街', '🎡 别墅BBQ+篝火'] },
      { day: 4, title: '文化体验日', items: ['🕌 南山文化苑', '🌊 天涯海角', '🍵 老爸茶下午茶'] },
      { day: 5, title: '自由购物 + 返程', items: ['🛍️ 解放路扫货伴手礼', '🥥 椰子鸡收尾饭', '✈️ 返程'] }
    ]
  };

  const plan = plans[Math.min(days, 5)] || plans[5];
  let result = `**${days}天三亚行程规划 🌴（专为你们9人定制）**\n\n`;

  // 补充天数
  const template = plans[5];
  while (plan.length < days) {
    const extra = plan.length + 1;
    plan.push({ day: extra, title: `自由活动日`, items: ['🌊 海边自由游泳', '💆 别墅休闲', '🎲 桌游/BBQ'] });
  }

  plan.slice(0, days).forEach(p => {
    result += `**Day ${p.day}：${p.title}**\n`;
    p.items.forEach(item => result += `${item}\n`);
    result += '\n';
  });

  result += `---\n**💡 9人团建议**\n`;
  result += `• 交通：包一辆商务车或租2辆7座，灵活出行\n`;
  result += `• 住宿：海棠湾独栋别墅，价格4000-6000元/晚\n`;
  result += `• 蜈支洲岛务必提前1-2天在美团买票（会便宜20%）\n`;
  result += `• 安排1个人统一管账，出发前AA收好预备金\n\n`;
  result += `需要调整哪天的安排，或者想了解某个景点的详情？😊`;

  return result;
}

// 生成预算方案
function generateBudgetPlan() {
  return `**9人三亚7天旅行预算估算 💰**

| 费用项目 | 总计 | 人均 | 说明 |
|---------|------|------|------|
| ✈️ 机票（往返） | ¥7,200-10,800 | ¥800-1,200 | 珠海直飞，提前1个月订 |
| 🏠 别墅住宿（6晚） | ¥24,000-36,000 | ¥2,667-4,000 | 海棠湾独栋，4000-6000/晚 |
| 🍜 餐饮（7天） | ¥13,500-18,000 | ¥1,500-2,000 | 早点+午餐+晚餐，含海鲜 |
| 🎡 景点门票 | ¥4,500-6,300 | ¥500-700 | 蜈支洲岛+南山+天涯等 |
| 🤿 水上活动 | ¥4,500-9,000 | ¥500-1,000 | 浮潜/深潜/摩托艇等 |
| 🚗 交通（含包车） | ¥4,500-6,300 | ¥500-700 | 机场接送+包车+打车 |
| 🛍️ 购物伴手礼 | ¥2,700-5,400 | ¥300-600 | 因人而异 |
| 🎲 其他/意外 | ¥1,800-2,700 | ¥200-300 | 备用 |

**合计**
| | 总计 | 人均 |
|--|------|------|
| 💚 省钱版 | **¥62,700** | **¥6,967** |
| 💛 舒适版 | **¥94,500** | **¥10,500** |

**省钱小妙招 💡**
• 机票提前1个月订，可省¥200-400/人
• 景点票在美团/飞猪提前买，便宜15-25%
• 超市买食材自己在别墅做几顿，省餐饮费
• 包车比打车景区间转移更划算（9人摊下来很便宜）

建议出发前每人收¥8,000预备金，多退少补，轻松出行 ✅`;
}

// ====================================================
// 界面辅助函数
// ====================================================

// 追加消息到聊天界面
function appendAdvisorMsg(role, content, id, isLoading) {
  const container = document.getElementById('advisorMessages');
  if (!container) return;

  const div = document.createElement('div');
  div.className = `advisor-msg ${role}`;
  if (id) div.id = id;

  const avatar = role === 'user'
    ? (window.appState && appState.currentUser ? appState.currentUser.avatar : '👤')
    : '🤖';

  let bubbleContent = '';
  if (isLoading) {
    bubbleContent = '<span class="advisor-typing"><span></span><span></span><span></span></span>';
  } else {
    bubbleContent = formatAdvisorContent(content);
  }

  div.innerHTML = `
    <div class="advisor-avatar">${avatar}</div>
    <div class="advisor-bubble" ${id ? `id="${id}"` : ''}>${bubbleContent}</div>
  `;

  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// 格式化消息内容（简单Markdown渲染）
function formatAdvisorContent(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^#{1,3}\s+(.+)$/gm, '<h4>$1</h4>')
    .replace(/^•\s+(.+)$/gm, '<li>$1</li>')
    .replace(/^[-*]\s+(.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    .replace(/\|(.+)\|/g, m => {
      const cells = m.split('|').filter(c => c.trim() && !c.trim().match(/^[-:]+$/));
      if (!cells.length) return '';
      return `<tr>${cells.map(c => `<td>${c.trim()}</td>`).join('')}</tr>`;
    })
    .replace(/(<tr>.*<\/tr>\n?)+/g, m => `<table>${m}</table>`)
    .replace(/^---$/gm, '<hr>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^(.+)$/, '<p>$1</p>');
}

// 清空对话记录
function clearAdvisorChat() {
  const container = document.getElementById('advisorMessages');
  if (!container) return;
  advisorHistory.length = 0;
  container.innerHTML = `
    <div class="advisor-msg assistant">
      <div class="advisor-avatar">🤖</div>
      <div class="advisor-bubble">
        对话已清空！有什么新问题直接说吧 😊🌴
      </div>
    </div>`;

  // 重新显示快捷按钮
  const quickBtns = document.getElementById('advisorQuickBtns');
  if (quickBtns) quickBtns.style.display = 'flex';
}
