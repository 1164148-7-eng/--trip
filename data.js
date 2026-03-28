// ====================================================
// 海南七日旅行数据 · 多智能体生成
// 时间: 2026年5月11日-17日 | 珠海 → 三亚 | 9人
// ====================================================

const tripData = {
  // 基本信息
  meta: {
    title: "海南七日慢游",
    departure: "珠海",
    destination: "三亚",
    startDate: "2026-05-11",
    endDate: "2026-05-17",
    nights: 6,
    days: 7,
    totalPeople: 9,
    female: 5,
    male: 4,
    theme: "休闲放松，不过分打卡",
    transport: "直飞",
    accommodation: "独栋别墅"
  },

  // 航班信息
  flights: {
    outbound: {
      from: "珠海金湾机场 (ZUH)",
      to: "三亚凤凰机场 T1 (SYX)",
      date: "2026-05-11",
      departTime: "11:20",
      arriveTime: "12:35",
      duration: "1小时15分",
      airline: "南方航空",
      flightNo: "CZ6703",
      aircraft: "波音 737-200",
      price: "HK$1,414/人（含20kg托运）",
      tips: "建议提前2小时到机场；手提1件×8kg，托运20kg；更改费HK$0起"
    },
    return: {
      from: "三亚凤凰机场 T1 (SYX)",
      to: "珠海金湾机场 (ZUH)",
      date: "2026-05-17",
      departTime: "13:40",
      arriveTime: "15:10",
      duration: "1小时30分",
      airline: "南方航空",
      flightNo: "CZ6704",
      aircraft: "波音 737-200",
      price: "HK$1,414/人（含20kg托运）",
      tips: "返程注意行李限重20kg；取消费HK$140起；三亚机场距市区约30分钟"
    }
  },

  // 成员信息
  members: [
    { id: 1, name: "小雅", gender: "female", role: "行程总策划", emoji: "👸", color: "#FF6B9D", tasks: ["预订住宿", "制定行程"], roommate: "小琪" },
    { id: 2, name: "小琪", gender: "female", role: "财务管家", emoji: "💁‍♀️", color: "#FF9F43", tasks: ["收款AA分摊", "记录费用"], roommate: "小雅" },
    { id: 3, name: "小慧", gender: "female", role: "美食侦探", emoji: "🧑‍🍳", color: "#EE5A24", tasks: ["寻找餐厅", "安排饮食"], roommate: "小宁" },
    { id: 4, name: "小宁", gender: "female", role: "摄影官", emoji: "📸", color: "#A29BFE", tasks: ["拍照记录", "后期处理"], roommate: "小慧" },
    { id: 5, name: "小月", gender: "female", role: "购物达人", emoji: "🛍️", color: "#FD79A8", tasks: ["伴手礼采购", "砍价技能"], roommate: "独住" },
    { id: 6, name: "阿凯", gender: "male", role: "司机队长", emoji: "🚗", color: "#00B894", tasks: ["租车驾驶", "路线规划"], roommate: "阿涛" },
    { id: 7, name: "阿涛", gender: "male", role: "技术支持", emoji: "💻", color: "#0984E3", tasks: ["导航定位", "WiFi共享"], roommate: "阿凯" },
    { id: 8, name: "阿明", gender: "male", role: "后勤保障", emoji: "🎒", color: "#6C5CE7", tasks: ["搬运行李", "购买物资"], roommate: "阿浩" },
    { id: 9, name: "阿浩", gender: "male", role: "气氛担当", emoji: "🎵", color: "#FDCB6E", tasks: ["活跃气氛", "拍摄视频"], roommate: "阿明" }
  ],

  // 别墅信息
  villa: {
    name: "三亚海棠湾海居墅民宿",
    address: "海棠区亚特兰蒂斯棠岸小区3号楼2楼201房",
    phone: "0898-XXXXXXXX",
    checkIn: "2026-05-11 14:00",
    checkOut: "2026-05-17 12:00",
    pricePerNight: 3800,
    totalPrice: 22800,
    facilities: ["独栋别墅", "私人泳池", "家庭房", "棋牌室", "咖啡吧", "4室2厅6卫1厨", "4张1.8米大床", "500㎡", "8人入住", "免费取消"],
    rooms: [
      { id: 1, name: "主卧 · 海景房", floor: 2, type: "大床房", size: "40㎡", occupants: ["小雅", "小琪"], features: ["海景", "独立卫浴", "阳台"] },
      { id: 2, name: "次卧A · 园景房", floor: 2, type: "双床房", size: "30㎡", occupants: ["小慧", "小宁"], features: ["园景", "独立卫浴"] },
      { id: 3, name: "次卧B · 花园房", floor: 1, type: "双床房", size: "28㎡", occupants: ["阿凯", "阿涛"], features: ["花园视角", "独立卫浴"] },
      { id: 4, name: "次卧C · 标准间", floor: 1, type: "双床房", size: "25㎡", occupants: ["阿明", "阿浩"], features: ["庭院", "独立卫浴"] },
      { id: 5, name: "阁楼 · 特色房", floor: 3, type: "大床房", size: "22㎡", occupants: ["小月"], features: ["360°景观", "独立卫浴", "小露台"] }
    ],
    rules: [
      "入住须凭本人身份证登记",
      "泳池区域注意安全，不可独自游泳",
      "晚22:00后控制音量，尊重邻里",
      "BBQ后及时清理，烟头不随意丢弃",
      "宠物不可入内",
      "离店时还原家具摆设",
      "垃圾请分类投放",
      "爱护设施，损坏照价赔偿"
    ],
    shopping: [
      { item: "瓶装水×3箱", category: "饮品", checked: false },
      { item: "椰子汽水×2箱", category: "饮品", checked: false },
      { item: "啤酒×2箱", category: "饮品", checked: false },
      { item: "早餐食材（面包、鸡蛋、牛奶）", category: "食品", checked: false },
      { item: "烧烤食材（肉、海鲜、蔬菜）", category: "食品", checked: false },
      { item: "调料（盐、油、烧烤料）", category: "调料", checked: false },
      { item: "一次性碗筷盘", category: "餐具", checked: false },
      { item: "保鲜袋/垃圾袋", category: "日用", checked: false },
      { item: "防晒霜/防蚊液", category: "日用", checked: false },
      { item: "拖鞋×9双", category: "日用", checked: false }
    ]
  },

  // 七天行程
  // 行程数据 - 空白模板，由用户自行添加（点击「行程」Tab → 「添加天数」开始规划）
  itinerary: [],

  // 预算数据
  budget: {
    total: 68000,
    perPerson: 7556,
    categories: [
      { name: "机票", amount: 9000, color: "#FF6B9D", icon: "✈️", items: ["去程9人约4500", "返程9人约4500"] },
      { name: "住宿", amount: 22800, color: "#A29BFE", icon: "🏠", items: ["独栋别墅6晚×3800元"] },
      { name: "餐饮", amount: 14000, color: "#FF9F43", icon: "🍜", items: ["早餐7天约1070", "午餐7天约5040", "晚餐7天约7560", "零食饮料约330"] },
      { name: "景点活动", amount: 9500, color: "#00B894", icon: "🎡", items: ["蜈支洲岛约3600", "西岛深潜约2700", "其他景点约3200"] },
      { name: "购物", amount: 6700, color: "#0984E3", icon: "🛍️", items: ["免税购物约5000", "特产零食约900", "纪念品约800"] },
      { name: "交通（本地）", amount: 3000, color: "#FDCB6E", icon: "🚗", items: ["租车/打车7天约3000"] },
      { name: "杂费", amount: 3000, color: "#6C5CE7", icon: "📦", items: ["烟花约300", "BBQ食材约800", "别墅采购约1000", "其他杂费约900"] }
    ],
    expenses: [
      { id: 1, date: "2026-05-11", category: "机票", item: "去程机票9人", amount: 4500, paidBy: "阿凯", splitWith: "全体" },
      { id: 2, date: "2026-05-11", category: "住宿", item: "别墅6晚定金", amount: 5000, paidBy: "小雅", splitWith: "全体" }
    ]
  },

  // 打包清单
  packingList: [
    {
      category: "证件与证明",
      icon: "🪪",
      color: "#FF6B9D",
      items: [
        { id: 1, name: "身份证（必须）", checked: false, essential: true },
        { id: 2, name: "信用卡/储蓄卡", checked: false, essential: true },
        { id: 3, name: "手机及充电器", checked: false, essential: true },
        { id: 4, name: "行程截图/订单截图", checked: false, essential: true }
      ]
    },
    {
      category: "衣物",
      icon: "👙",
      color: "#A29BFE",
      items: [
        { id: 10, name: "泳衣/泳裤（至少2套）", checked: false, essential: true },
        { id: 11, name: "轻薄短袖 ×4件", checked: false, essential: false },
        { id: 12, name: "防晒外套/薄开衫", checked: false, essential: true },
        { id: 13, name: "沙滩裤/短裙", checked: false, essential: false },
        { id: 14, name: "平底凉鞋/人字拖", checked: false, essential: true },
        { id: 15, name: "运动鞋（远足备用）", checked: false, essential: false },
        { id: 16, name: "晚装一套（告别宴）", checked: false, essential: false }
      ]
    },
    {
      category: "防晒护肤",
      icon: "🧴",
      color: "#FF9F43",
      items: [
        { id: 20, name: "防晒霜 SPF50+ ×2瓶", checked: false, essential: true },
        { id: 21, name: "隔离/BB霜（防晒型）", checked: false, essential: false },
        { id: 22, name: "晒后修复乳", checked: false, essential: true },
        { id: 23, name: "补水面膜 ×5片", checked: false, essential: false },
        { id: 24, name: "防晒帽/遮阳帽", checked: false, essential: true },
        { id: 25, name: "太阳镜", checked: false, essential: true },
        { id: 26, name: "防晒唇膏", checked: false, essential: false }
      ]
    },
    {
      category: "日用品",
      icon: "🪥",
      color: "#00B894",
      items: [
        { id: 30, name: "洗漱用品套装", checked: false, essential: true },
        { id: 31, name: "防蚊喷雾/花露水", checked: false, essential: true },
        { id: 32, name: "晕车药/胃药/退烧药", checked: false, essential: true },
        { id: 33, name: "创可贴/消毒棉片", checked: false, essential: false },
        { id: 34, name: "保温杯", checked: false, essential: false },
        { id: 35, name: "充电宝（10000mAh+）", checked: false, essential: true },
        { id: 36, name: "防水袋（下水用）", checked: false, essential: true }
      ]
    },
    {
      category: "拍摄装备",
      icon: "📷",
      color: "#0984E3",
      items: [
        { id: 40, name: "相机/运动相机", checked: false, essential: false },
        { id: 41, name: "自拍杆/三脚架", checked: false, essential: false },
        { id: 42, name: "防水相机袋", checked: false, essential: false },
        { id: 43, name: "额外内存卡", checked: false, essential: false },
        { id: 44, name: "充电器全套（多接口）", checked: false, essential: true }
      ]
    },
    {
      category: "海岛必备",
      icon: "🏖️",
      color: "#FDCB6E",
      items: [
        { id: 50, name: "浮潜面罩（自备更卫生）", checked: false, essential: false },
        { id: 51, name: "沙滩巾 ×2", checked: false, essential: true },
        { id: 52, name: "防水手机袋", checked: false, essential: true },
        { id: 53, name: "沙滩玩具（水枪等）", checked: false, essential: false },
        { id: 54, name: "凉席（别墅备用）", checked: false, essential: false }
      ]
    }
  ],

  // 美食推荐
  food: [
    { id: 1, name: "海棠湾鲜活海鲜楼", category: "seafood", rating: 4.8, pricePerPerson: 120, address: "海棠湾路XX号", desc: "活海鲜自选现做，波波虾、生蚝、龙虾、象拔蚌", tags: ["必去", "新鲜"], recommended: true },
    { id: 2, name: "三亚大排档·渔港路", category: "seafood", rating: 4.6, pricePerPerson: 80, address: "渔港路夜市", desc: "露天大排档，氛围好，价格实惠", tags: ["性价比", "夜宵"], recommended: true },
    { id: 3, name: "文昌鸡专门店", category: "local", rating: 4.7, pricePerPerson: 60, address: "三亚市区", desc: "正宗文昌鸡，鸡皮滑嫩，配椰汁饭堪称绝配", tags: ["必吃", "本地"], recommended: true },
    { id: 4, name: "椰汁发糕早餐铺", category: "local", rating: 4.5, pricePerPerson: 25, address: "解放路老街", desc: "海南特色早餐，椰汁发糕、猪脚饭、海南粉", tags: ["早餐", "平价"], recommended: false },
    { id: 5, name: "BBQ烤虾王", category: "bbq", rating: 4.6, pricePerPerson: 90, address: "大东海夜市", desc: "炭烤金鲳鱼、生蚝、虾，现烤现吃", tags: ["夜宵", "烧烤"], recommended: true },
    { id: 6, name: "椰子树下咖啡", category: "cafe", rating: 4.7, pricePerPerson: 45, address: "三亚湾路", desc: "海景咖啡馆，招牌椰青咖啡，网红拍照圣地", tags: ["咖啡", "拍照"], recommended: true },
    { id: 7, name: "海南现摘热带水果店", category: "fruit", rating: 4.9, pricePerPerson: 30, address: "农贸市场", desc: "芒果、火龙果、莲雾、菠萝蜜，9块9随便吃", tags: ["水果", "便宜"], recommended: true },
    { id: 8, name: "三亚老字号·琼菜馆", category: "local", rating: 4.5, pricePerPerson: 70, address: "金鸡岭路", desc: "正宗琼菜，苦瓜炒牛肉、冬阴功、椰汁炖老鸡", tags: ["地道", "本地菜"], recommended: false },
    { id: 9, name: "碳治日料", category: "seafood", rating: 4.6, pricePerPerson: 150, address: "海棠湾购物中心", desc: "新鲜刺身，海胆、三文鱼、北极贝，品质高端", tags: ["日料", "刺身"], recommended: false },
    { id: 10, name: "热带鲜果冰沙摊", category: "fruit", rating: 4.8, pricePerPerson: 15, address: "各大海滩入口", desc: "现榨芒果冰沙、椰子汁，炎热天气消暑神器", tags: ["解暑", "小吃"], recommended: true }
  ],

  // 天气数据
  weather: [
    { date: "05/11", day: "周一", icon: "☀️", high: 34, low: 27, desc: "晴热", uvIndex: "极强", seaCondition: "浪高0.5-1.0m" },
    { date: "05/12", day: "周二", icon: "⛅", high: 33, low: 27, desc: "多云转晴", uvIndex: "强", seaCondition: "浪高0.5-1.0m" },
    { date: "05/13", day: "周三", icon: "☀️", high: 35, low: 28, desc: "晴热", uvIndex: "极强", seaCondition: "浪高0.3-0.5m" },
    { date: "05/14", day: "周四", icon: "☀️", high: 34, low: 27, desc: "晴", uvIndex: "极强", seaCondition: "浪高0.5-1.0m" },
    { date: "05/15", day: "周五", icon: "⛅", high: 32, low: 26, desc: "多云", uvIndex: "强", seaCondition: "浪高0.5-1.0m" },
    { date: "05/16", day: "周六", icon: "☀️", high: 35, low: 28, desc: "晴热", uvIndex: "极强", seaCondition: "浪高0.3-0.5m" },
    { date: "05/17", day: "周日", icon: "☀️", high: 34, low: 27, desc: "晴", uvIndex: "强", seaCondition: "浪高0.5-1.0m" }
  ],

  // 出行提醒
  reminders: [
    { icon: "🛂", title: "证件检查", desc: "所有人须携带身份证原件，未满18岁需护照", priority: "high" },
    { icon: "🌡️", title: "防暑防晒", desc: "5月三亚紫外线极强，SPF50+防晒必备，每2小时补涂", priority: "high" },
    { icon: "🦟", title: "防蚊防虫", desc: "热带地区蚊虫多，必备防蚊喷雾，尤其傍晚户外", priority: "high" },
    { icon: "💊", title: "常备药物", desc: "晕车药、胃肠药、创可贴、退烧药需随身携带", priority: "medium" },
    { icon: "📱", title: "手机流量", desc: "开通流量包或购买海南本地流量卡，导航需要大量流量", priority: "medium" },
    { icon: "💳", title: "现金备用", desc: "小摊小贩部分不支持微信支付，备500-1000元现金", priority: "medium" },
    { icon: "🌊", title: "海泳安全", desc: "游泳须在有救生员区域，不独自下水，注意离岸流", priority: "high" },
    { icon: "🚗", title: "租车提前", desc: "9人需租用7座或9座商务车，提前3天以上预订", priority: "high" }
  ],

  // 准备清单
  prepChecklist: [
    { id: "p1", text: "购买去程机票 CZ6703（珠海→三亚）✓ 已购", done: true, deadline: "出发前30天" },
    { id: "p2", text: "购买返程机票 CZ6704（三亚→珠海）✓ 已购", done: true, deadline: "出发前30天" },
    { id: "p3", text: "预订独栋别墅（三亚海棠湾海居墅民宿）✓ 已订", done: true, deadline: "出发前21天" },
    { id: "p4", text: "预订蜈支洲岛船票", done: false, deadline: "出发前7天" },
    { id: "p5", text: "租车（9座或两辆5座）", done: false, deadline: "出发前7天" },
    { id: "p6", text: "海棠湾免税店APP预约", done: false, deadline: "出发前7天" },
    { id: "p7", text: "购买防晒霜（SPF50+×2人均）", done: false, deadline: "出发前3天" },
    { id: "p8", text: "购买晒后修复霜", done: false, deadline: "出发前3天" },
    { id: "p9", text: "规划各日餐厅并预约", done: false, deadline: "出发前3天" },
    { id: "p10", text: "9人建立旅行微信群", done: false, deadline: "立即" }
  ],

  // 旅行贴士
  tips: [
    { icon: "🌡️", title: "5月气候", content: "三亚5月均温34°C，湿热，紫外线极强（UV指数9-11）。每天防晒至少涂3次。" },
    { icon: "🕐", title: "最佳出行时间", content: "建议上午9点前、下午16点后外出活动，正午时分在室内或别墅泳池休息。" },
    { icon: "💰", title: "砍价技巧", content: "解放路等市场价格虚高，开口价通常是心理价2-3倍，大胆砍价至4-5折。" },
    { icon: "🦑", title: "海鲜选购", content: "选活海鲜须确认重量和价格再下锅，按斤计价务必亲眼称重，谨防缺斤少两。" },
    { icon: "🚨", title: "防骗指南", content: "警惕三轮车司机强推所谓「内部价格」景点，坚决不上不明旅行社大巴。" },
    { icon: "🌊", title: "海泳须知", content: "必须在有救生员岗亭的海滩游泳，看红旗禁止下水，黄旗谨慎，绿旗安全。" },
    { icon: "📦", title: "行李限重", content: "国内航班经济舱通常托运20kg，手提8kg。海鲜不可托运（液体），可买干货。" },
    { icon: "🛒", title: "伴手礼推荐", content: "沉香工艺品、海南椰子糖、鹿龟酒、热带水果干、珍珠饰品、精油产品。" }
  ],

  // 紧急联系
  emergency: [
    { name: "三亚市急救中心", phone: "120", icon: "🚑" },
    { name: "三亚市公安局", phone: "110", icon: "👮" },
    { name: "三亚旅游投诉热线", phone: "12345", icon: "📞" },
    { name: "三亚凤凰机场", phone: "0898-88278000", icon: "✈️" },
    { name: "别墅房东联系", phone: "（别墅预订后填入）", icon: "🏠" },
    { name: "租车公司", phone: "（租车后填入）", icon: "🚗" }
  ]
};

// 全局状态
let appState = {
  activeTab: 'overview',
  selectedDay: 1,
  fabOpen: false,
  budgetData: [...tripData.budget.expenses],
  packingData: JSON.parse(JSON.stringify(tripData.packingList)),
  prepData: [...tripData.prepChecklist],
  villaShoppingData: [...tripData.villa.shopping],
  notes: [
    { id: 1, title: "旅行期待", content: "想在海棠湾看日落，一定要拍超美的照片！期待蜈支洲岛的浮潜，第一次看珊瑚礁～", date: "2026-05-01", author: "小宁", color: "#FF6B9D" },
    { id: 2, title: "提醒自己", content: "多喝水！防晒一定要认真涂！不要因为贪玩忘记保护皮肤。记得买几瓶好用的防晒带回去。", date: "2026-05-05", author: "小雅", color: "#A29BFE" }
  ],
  editingDay: null
};
