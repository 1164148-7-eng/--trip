// ====================================================
// 海南七日旅行数据 · 多智能体生成
// 时间: 2026年5月11日-17日 | 珠海 → 万宁 → 三亚 | 9人
// ====================================================

const tripData = {
  // 基本信息
  meta: {
    title: "海南七日慢游",
    departure: "珠海",
    destination: "万宁 + 三亚",
    startDate: "2026-05-11",
    endDate: "2026-05-17",
    nights: 6,
    days: 7,
    totalPeople: 9,
    female: 5,
    male: 4,
    theme: "万宁两天打卡 + 三亚五天度假",
    transport: "直飞",
    accommodation: "两栋别墅（万宁1晚 + 三亚4晚）"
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

  // 住宿信息（两栋别墅）
  villa: {
    // 万宁别墅（5月11-12日，1晚）
    wanning: {
      name: "万宁半山海崖灯塔泳池别墅（神州半岛坡头港店）",
      address: "万宁市神州半岛坡头港",
      phone: "待确认",
      checkIn: "2026-05-11 14:00",
      checkOut: "2026-05-12 12:00",
      nights: 1,
      pricePerNight: 0,
      totalPrice: 0,
      facilities: ["半山海崖", "灯塔景观", "私人泳池", "神州半岛"],
      rooms: [],
      rules: [
        "入住须凭本人身份证登记",
        "泳池区域注意安全，不可独自游泳",
        "晚22:00后控制音量，尊重邻里",
        "爱护设施，损坏照价赔偿"
      ]
    },
    // 三亚别墅（5月13-17日，4晚）
    sanya: {
      name: "三亚海棠湾海居墅民宿",
      address: "海棠区亚特兰蒂斯棠岸小区3号楼2楼201房",
      phone: "0898-XXXXXXXX",
      checkIn: "2026-05-13 14:00",
      checkOut: "2026-05-17 12:00",
      nights: 4,
      pricePerNight: 3800,
      totalPrice: 15200,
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
      ]
    },
    // 公共采购清单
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

  // 兼容旧代码：将三亚别墅的属性提升到 villa 顶层
  // （旧代码直接读 tripData.villa.name / rooms / rules）
  villaCompat: (function() {
    const v = tripData.villa;
    v.name = v.sanya.name;
    v.address = v.sanya.address;
    v.phone = v.sanya.phone;
    v.checkIn = v.sanya.checkIn;
    v.checkOut = v.sanya.checkOut;
    v.pricePerNight = v.sanya.pricePerNight;
    v.totalPrice = v.sanya.totalPrice;
    v.facilities = v.sanya.facilities;
    v.rooms = v.sanya.rooms;
    v.rules = v.sanya.rules;
  })(),

  // 七天行程（万宁2天 + 三亚5天）
  itinerary: [
    {
      day: 1, date: "2026-05-11", dayOfWeek: "周一",
      emoji: "🏝️", theme: "抵达万宁 · 灯塔别墅",
      weather: { icon: "☀️", high: 34, low: 27 },
      highlight: "神州半岛灯塔日落",
      activities: [
        { time: "07:00", type: "transport", icon: "🚐", title: "集合出发前往珠海金湾机场", desc: "9人集合，提前打包好行李", cost: 0, tips: "提前2小时到机场", duration: "" },
        { time: "09:00", type: "transport", icon: "🛂", title: "机场值机、安检", desc: "CZ6703 南方航空，建议提前2小时到达", cost: 0, tips: "", duration: "" },
        { time: "11:20", type: "transport", icon: "✈️", title: "CZ6703 起飞", desc: "珠海金湾 → 三亚凤凰 T1", cost: 0, tips: "", duration: "1h15m" },
        { time: "12:35", type: "transport", icon: "🛬", title: "抵达三亚凤凰机场", desc: "取行李后出发", cost: 0, tips: "", duration: "" },
        { time: "13:00", type: "food", icon: "🍜", title: "午餐：机场附近简餐", desc: "简单解决，赶路要紧", cost: 50, tips: "", duration: "45min" },
        { time: "14:00", type: "transport", icon: "🚗", title: "包车前往万宁神州半岛", desc: "约1.5小时车程，沿途看海南东线风光", cost: 800, tips: "建议提前预约包车", duration: "1.5h" },
        { time: "15:30", type: "accommodation", icon: "🏠", title: "入住灯塔泳池别墅", desc: "半山海崖灯塔泳池别墅（神州半岛坡头港店）", cost: 0, tips: "带身份证登记", duration: "" },
        { time: "16:00", type: "leisure", icon: "🏖️", title: "别墅泳池 + 神州半岛沙滩", desc: "放好行李后先去沙滩散步", cost: 0, tips: "", duration: "" },
        { time: "17:30", type: "activity", icon: "🌅", title: "神州半岛灯塔日落打卡", desc: "网红灯塔，日落时分最美", cost: 0, tips: "提前15分钟占位", duration: "1h" },
        { time: "18:30", type: "food", icon: "🦐", title: "晚餐：神州半岛海鲜大排档", desc: "入住当晚就近解决，活海鲜现做", cost: 100, tips: "", duration: "1.5h" },
        { time: "20:00", type: "leisure", icon: "🎲", title: "别墅夜聊 + 玩桌游", desc: "第一天轻松收尾", cost: 0, tips: "", duration: "" }
      ]
    },
    {
      day: 2, date: "2026-05-12", dayOfWeek: "周二",
      emoji: "🏄", theme: "万宁冲浪 · 日月湾海岸线",
      weather: { icon: "⛅", high: 33, low: 27 },
      highlight: "日月湾冲浪体验",
      activities: [
        { time: "08:00", type: "food", icon: "☕", title: "别墅早餐", desc: "简单准备后退房", cost: 0, tips: "10:30退房", duration: "" },
        { time: "09:30", type: "transport", icon: "🚗", title: "前往日月湾", desc: "约30分钟车程", cost: 300, tips: "", duration: "30min" },
        { time: "10:00", type: "activity", icon: "🏄", title: "日月湾冲浪体验", desc: "中国冲浪圣地，水温26°C+，新手友好，教练带", cost: 300, tips: "建议提前预约课程，约200-300元/人含装备", duration: "2h" },
        { time: "12:00", type: "food", icon: "🍜", title: "午餐：日月湾网红餐厅", desc: "沿海咖啡馆/冲浪餐厅", cost: 80, tips: "", duration: "1h" },
        { time: "13:30", type: "activity", icon: "🌺", title: "兴隆热带植物园游览", desc: "热带植物科普，拍照好去处", cost: 50, tips: "", duration: "1.5h" },
        { time: "15:00", type: "leisure", icon: "☕", title: "兴隆咖啡体验", desc: "品尝正宗兴隆咖啡，购买咖啡伴手礼", cost: 35, tips: "兴隆咖啡是万宁特产", duration: "1h" },
        { time: "16:30", type: "leisure", icon: "🏖️", title: "石梅湾沙滩自由活动", desc: "碧海蓝天，拍照打卡", cost: 0, tips: "", duration: "1.5h" },
        { time: "18:00", type: "food", icon: "🦀", title: "晚餐：石梅湾海滨餐厅", desc: "海边用餐，万宁糟粕醋火锅（海南非遗美食）", cost: 80, tips: "糟粕醋酸辣鲜香，配海鲜涮煮一绝", duration: "1.5h" },
        { time: "19:30", type: "transport", icon: "🚗", title: "驱车前往三亚海棠湾", desc: "约1.5小时，或万宁站→三亚站高铁30分钟再打车", cost: 500, tips: "建议包车直达海棠湾别墅", duration: "1.5h" },
        { time: "21:00", type: "accommodation", icon: "🏠", title: "入住海棠湾海居墅民宿", desc: "独栋别墅，4室2厅，私人泳池", cost: 0, tips: "", duration: "" }
      ]
    },
    {
      day: 3, date: "2026-05-13", dayOfWeek: "周三",
      emoji: "🌿", theme: "海棠湾 · 别墅休整日",
      weather: { icon: "☀️", high: 35, low: 28 },
      highlight: "免税城购物 + 别墅BBQ",
      activities: [
        { time: "09:00", type: "food", icon: "🥐", title: "睡到自然醒，别墅自制早餐", desc: "面包、鸡蛋、牛奶、水果", cost: 0, tips: "", duration: "" },
        { time: "10:30", type: "leisure", icon: "🏊", title: "别墅泳池休闲", desc: "享受私人泳池时光", cost: 0, tips: "注意防晒", duration: "1.5h" },
        { time: "12:00", type: "food", icon: "🍚", title: "午餐：海棠湾附近本地菜馆", desc: "文昌鸡、椰子饭、清补凉", cost: 60, tips: "", duration: "1h" },
        { time: "14:00", type: "activity", icon: "🛍️", title: "海棠湾免税城购物", desc: "全球最大单体免税店，提前APP预约有优惠", cost: 2000, tips: "带好身份证，提前在APP预约", duration: "3h" },
        { time: "17:00", type: "leisure", icon: "🌅", title: "海棠湾日落沙滩散步", desc: "免税城出来就是海滩", cost: 0, tips: "", duration: "1h" },
        { time: "18:30", type: "food", icon: "🦞", title: "晚餐：海棠湾海鲜市场自选加工", desc: "选好海鲜拿去加工，新鲜又实惠", cost: 120, tips: "按斤称重，亲眼确认", duration: "2h" },
        { time: "20:00", type: "leisure", icon: "🍖", title: "别墅BBQ/桌游之夜", desc: "在别墅泳池边烧烤聊天", cost: 100, tips: "", duration: "" }
      ]
    },
    {
      day: 4, date: "2026-05-14", dayOfWeek: "周四",
      emoji: "🏝️", theme: "蜈支洲岛 · 海上项目日",
      weather: { icon: "☀️", high: 34, low: 27 },
      highlight: "浮潜深潜 + 海上拖伞",
      activities: [
        { time: "07:30", type: "transport", icon: "🚐", title: "早起出发前往蜈支洲岛码头", desc: "建议提前买好船票", cost: 300, tips: "网上提前预订有优惠", duration: "" },
        { time: "08:30", type: "transport", icon: "⛴️", title: "乘船登蜈支洲岛", desc: "船程约20分钟", cost: 0, tips: "带晕船药以防万一", duration: "20min" },
        { time: "09:00", type: "activity", icon: "🗺️", title: "环岛电瓶车观光", desc: "环岛一圈看全貌，约60分钟", cost: 136, tips: "", duration: "1h" },
        { time: "10:30", type: "activity", icon: "🤿", title: "浮潜/深潜 + 海上项目", desc: "拖伞、摩托艇、香蕉船等", cost: 400, tips: "浮潜约260元/人，深潜约600元/人", duration: "2.5h" },
        { time: "12:30", type: "food", icon: "🍜", title: "岛上午餐", desc: "岛上餐厅选择有限，建议自备零食", cost: 60, tips: "", duration: "1h" },
        { time: "14:00", type: "leisure", icon: "📸", title: "沙滩自由活动 + 拍照", desc: "蜈支洲岛水质极佳，拍照圣地", cost: 0, tips: "", duration: "2h" },
        { time: "16:00", type: "transport", icon: "⛴️", title: "乘船返回三亚", desc: "船程约20分钟", cost: 0, tips: "", duration: "20min" },
        { time: "17:00", type: "accommodation", icon: "🏠", title: "回别墅休整", desc: "洗个澡休息一下", cost: 0, tips: "", duration: "" },
        { time: "18:30", type: "food", icon: "🍲", title: "晚餐：海棠湾或市区美食", desc: "回别墅附近解决", cost: 90, tips: "", duration: "1.5h" },
        { time: "20:00", type: "leisure", icon: "🎆", title: "自由活动 / 烟花", desc: "如天气允许可在别墅放烟花", cost: 300, tips: "", duration: "" }
      ]
    },
    {
      day: 5, date: "2026-05-15", dayOfWeek: "周五",
      emoji: "🌳", theme: "亚龙湾 · 热带天堂森林公园",
      weather: { icon: "⛅", high: 32, low: 26 },
      highlight: "玻璃栈道俯瞰亚龙湾",
      activities: [
        { time: "08:30", type: "transport", icon: "🚗", title: "早餐后出发前往亚龙湾", desc: "约40分钟车程", cost: 300, tips: "", duration: "40min" },
        { time: "09:30", type: "activity", icon: "🌳", title: "亚龙湾热带天堂森林公园", desc: "《非诚勿扰2》取景地", cost: 158, tips: "建议走步行道，景色更好", duration: "2.5h" },
        { time: "10:30", type: "activity", icon: "⛰️", title: "登顶看海 · 全景玻璃栈道", desc: "俯瞰整个亚龙湾，绝美海景", cost: 0, tips: "恐高者谨慎", duration: "1h" },
        { time: "12:00", type: "food", icon: "🍜", title: "午餐：亚龙湾附近餐厅", desc: "亚龙湾百花谷商业街", cost: 70, tips: "", duration: "1h" },
        { time: "13:30", type: "leisure", icon: "🏖️", title: "亚龙湾沙滩自由活动", desc: "中国最美海湾，水质清澈", cost: 0, tips: "建议下午3点后再暴晒", duration: "2.5h" },
        { time: "16:00", type: "accommodation", icon: "🏠", title: "回别墅休息", desc: "午休避暑", cost: 0, tips: "", duration: "" },
        { time: "18:00", type: "leisure", icon: "🌅", title: "三亚湾椰梦长廊看日落", desc: "三亚最美日落观赏点", cost: 0, tips: "提前30分钟到", duration: "1h" },
        { time: "19:00", type: "food", icon: "🦐", title: "晚餐：第一市场海鲜加工", desc: "三亚必体验：自选海鲜+加工费模式", cost: 120, tips: "一楼买海鲜，二楼找加工店", duration: "2h" },
        { time: "21:00", type: "leisure", icon: "🌙", title: "回别墅，自由活动", desc: "", cost: 0, tips: "", duration: "" }
      ]
    },
    {
      day: 6, date: "2026-05-16", dayOfWeek: "周六",
      emoji: "🙏", theme: "南山寺 · 天涯海角 · 告别夜",
      weather: { icon: "☀️", high: 35, low: 28 },
      highlight: "108米海上观音 + 告别晚宴",
      activities: [
        { time: "07:30", type: "transport", icon: "🚗", title: "早起出发前往南山文化旅游区", desc: "约50分钟车程，建议早到避人流", cost: 300, tips: "门票提前网上购买", duration: "50min" },
        { time: "08:30", type: "activity", icon: "🙏", title: "南山寺 + 海上观音像", desc: "108米海上观音，世界最高三面观音像", cost: 129, tips: "穿长裤长袖进寺庙", duration: "2.5h" },
        { time: "11:00", type: "activity", icon: "📸", title: "天涯海角景区打卡", desc: "经典地标，必来打卡", cost: 68, tips: "不用待太久，拍照就走", duration: "1h" },
        { time: "12:30", type: "food", icon: "🍜", title: "午餐：南山素斋/天涯镇小吃", desc: "南山寺素斋很有名，或天涯镇粉店", cost: 50, tips: "", duration: "1h" },
        { time: "14:00", type: "accommodation", icon: "😴", title: "回别墅午休", desc: "最后一天行程较累，休息一下", cost: 0, tips: "", duration: "1.5h" },
        { time: "15:30", type: "activity", icon: "🛍️", title: "最后采购：免税店补货", desc: "补买之前没拿下的东西", cost: 500, tips: "免税店积分当天有效", duration: "1.5h" },
        { time: "17:00", type: "leisure", icon: "🏊", title: "别墅泳池最后狂欢", desc: "好好享受最后泳池时光", cost: 0, tips: "", duration: "1h" },
        { time: "19:00", type: "food", icon: "🦞", title: "告别晚宴", desc: "高档海鲜餐厅，好好吃一顿", cost: 150, tips: "", duration: "2h" },
        { time: "21:00", type: "leisure", icon: "🎆", title: "收拾行李 + 纪念活动", desc: "烟花/合影/交换礼物", cost: 0, tips: "", duration: "" }
      ]
    },
    {
      day: 7, date: "2026-05-17", dayOfWeek: "周日",
      emoji: "✈️", theme: "返程日 · 再见海南",
      weather: { icon: "☀️", high: 34, low: 27 },
      highlight: "旅途结束，安全回家",
      activities: [
        { time: "08:00", type: "leisure", icon: "📸", title: "别墅最后拍照留念", desc: "和别墅、泳池、朋友们合影", cost: 0, tips: "", duration: "" },
        { time: "09:00", type: "food", icon: "🥐", title: "别墅自制早餐", desc: "把剩余食材消耗完", cost: 0, tips: "", duration: "" },
        { time: "10:00", type: "accommodation", icon: "🏠", title: "退房", desc: "检查随身物品，12:00前退房", cost: 0, tips: "别忘了充电器", duration: "" },
        { time: "10:30", type: "transport", icon: "🚗", title: "前往三亚凤凰机场", desc: "约30分钟车程，提前出发", cost: 200, tips: "提前2小时到机场", duration: "30min" },
        { time: "11:00", type: "transport", icon: "🛂", title: "机场值机、托运行李", desc: "托运限重20kg", cost: 0, tips: "超重费很贵，提前称重", duration: "" },
        { time: "12:00", type: "food", icon: "🍜", title: "机场午餐", desc: "机场内餐厅选择有限", cost: 60, tips: "", duration: "1h" },
        { time: "13:40", type: "transport", icon: "✈️", title: "CZ6704 起飞，返回珠海", desc: "三亚凤凰 T1 → 珠海金湾", cost: 0, tips: "", duration: "1h30m" },
        { time: "15:10", type: "transport", icon: "🏠", title: "抵达珠海金湾机场", desc: "旅途结束，安全回家！", cost: 0, tips: "别忘了取托运行李", duration: "" }
      ]
    }
  ],

  // 预算数据
  budget: {
    total: 61000,
    perPerson: 6778,
    categories: [
      { name: "机票", amount: 9000, color: "#FF6B9D", icon: "✈️", items: ["去程9人约4500", "返程9人约4500"] },
      { name: "住宿", amount: 15200, color: "#A29BFE", icon: "🏠", items: ["万宁别墅1晚（价格待定）", "三亚别墅4晚×3800元=15200元"] },
      { name: "餐饮", amount: 14000, color: "#FF9F43", icon: "🍜", items: ["早餐7天约1070", "午餐7天约5040", "晚餐7天约7560", "零食饮料约330"] },
      { name: "景点活动", amount: 9500, color: "#00B894", icon: "🎡", items: ["万宁冲浪/灯塔约1500", "蜈支洲岛约3600", "西岛深潜约2700", "其他景点约1700"] },
      { name: "购物", amount: 6700, color: "#0984E3", icon: "🛍️", items: ["免税购物约5000", "特产零食约900", "纪念品约800"] },
      { name: "交通（本地）", amount: 4000, color: "#FDCB6E", icon: "🚗", items: ["万宁→三亚包车/大巴约1000", "租车/打车6天约3000"] },
      { name: "杂费", amount: 2600, color: "#6C5CE7", icon: "📦", items: ["烟花约300", "BBQ食材约800", "别墅采购约1000", "其他杂费约500"] }
    ],
    expenses: [
      { id: 1, date: "2026-05-11", category: "机票", item: "去程机票9人", amount: 4500, paidBy: "阿凯", splitWith: "全体" },
      { id: 2, date: "2026-05-11", category: "住宿", item: "万宁别墅1晚定金", amount: 0, paidBy: "小雅", splitWith: "全体" },
      { id: 3, date: "2026-05-13", category: "住宿", item: "三亚别墅4晚定金", amount: 5000, paidBy: "小雅", splitWith: "全体" }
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

  // 美食推荐（万宁 + 三亚）
  food: [
    // 万宁美食
    { id: 1, name: "南洋风味（兴隆）", category: "local", rating: 4.7, pricePerPerson: 50, address: "兴隆镇", desc: "东南亚风味咖喱、沙爹、椰汁鸡，兴隆华侨特色", tags: ["必吃", "万宁", "南洋风味"], recommended: true },
    { id: 2, name: "兴隆咖啡庄园", category: "cafe", rating: 4.6, pricePerPerson: 35, address: "兴隆镇", desc: "正宗兴隆咖啡，搭配南洋糕点，氛围悠闲", tags: ["咖啡", "万宁", "打卡"], recommended: true },
    { id: 3, name: "日月湾冲浪餐厅", category: "seafood", rating: 4.5, pricePerPerson: 80, address: "日月湾", desc: "冲浪圣地海边餐厅，海鲜+简餐，看浪吃海鲜", tags: ["万宁", "海边", "氛围好"], recommended: true },
    { id: 4, name: "神州半岛海鲜大排档", category: "seafood", rating: 4.4, pricePerPerson: 70, address: "神州半岛", desc: "入住当晚就近解决，活海鲜现做，价格实惠", tags: ["万宁", "海鲜", "夜宵"], recommended: false },
    { id: 5, name: "后安粉（万宁特产）", category: "local", rating: 4.8, pricePerPerson: 20, address: "万宁市区", desc: "万宁特色早餐，猪骨汤粉，鲜甜顺滑，当地人最爱", tags: ["万宁", "早餐", "平价"], recommended: true },
    { id: 6, name: "万宁糟粕醋火锅", category: "local", rating: 4.6, pricePerPerson: 60, address: "万宁市区", desc: "海南非遗美食，酸辣鲜香，配海鲜涮煮一绝", tags: ["万宁", "必吃", "特色"], recommended: true },
    // 三亚美食
    { id: 7, name: "海棠湾鲜活海鲜楼", category: "seafood", rating: 4.8, pricePerPerson: 120, address: "海棠湾路XX号", desc: "活海鲜自选现做，波波虾、生蚝、龙虾、象拔蚌", tags: ["必去", "三亚", "新鲜"], recommended: true },
    { id: 8, name: "三亚大排档·渔港路", category: "seafood", rating: 4.6, pricePerPerson: 80, address: "渔港路夜市", desc: "露天大排档，氛围好，价格实惠", tags: ["性价比", "三亚", "夜宵"], recommended: true },
    { id: 9, name: "文昌鸡专门店", category: "local", rating: 4.7, pricePerPerson: 60, address: "三亚市区", desc: "正宗文昌鸡，鸡皮滑嫩，配椰汁饭堪称绝配", tags: ["必吃", "三亚", "本地"], recommended: true },
    { id: 10, name: "椰汁发糕早餐铺", category: "local", rating: 4.5, pricePerPerson: 25, address: "解放路老街", desc: "海南特色早餐，椰汁发糕、猪脚饭、海南粉", tags: ["早餐", "三亚", "平价"], recommended: false },
    { id: 11, name: "第一市场海鲜加工", category: "seafood", rating: 4.7, pricePerPerson: 100, address: "第一市场", desc: "自选海鲜+加工费模式，三亚最经典的吃法", tags: ["必吃", "三亚", "性价比"], recommended: true },
    { id: 12, name: "BBQ烤虾王", category: "bbq", rating: 4.6, pricePerPerson: 90, address: "大东海夜市", desc: "炭烤金鲳鱼、生蚝、虾，现烤现吃", tags: ["夜宵", "三亚", "烧烤"], recommended: true },
    { id: 13, name: "椰子树下咖啡", category: "cafe", rating: 4.7, pricePerPerson: 45, address: "三亚湾路", desc: "海景咖啡馆，招牌椰青咖啡，网红拍照圣地", tags: ["咖啡", "三亚", "拍照"], recommended: true },
    { id: 14, name: "海南现摘热带水果店", category: "fruit", rating: 4.9, pricePerPerson: 30, address: "农贸市场", desc: "芒果、火龙果、莲雾、菠萝蜜，9块9随便吃", tags: ["水果", "便宜"], recommended: true },
    { id: 15, name: "三亚老字号·琼菜馆", category: "local", rating: 4.5, pricePerPerson: 70, address: "金鸡岭路", desc: "正宗琼菜，苦瓜炒牛肉、冬阴功、椰汁炖老鸡", tags: ["地道", "三亚", "本地菜"], recommended: false },
    { id: 16, name: "热带鲜果冰沙摊", category: "fruit", rating: 4.8, pricePerPerson: 15, address: "各大海滩入口", desc: "现榨芒果冰沙、椰子汁，炎热天气消暑神器", tags: ["解暑", "小吃"], recommended: true }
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
    { id: "p3", text: "预订万宁半山海崖灯塔泳池别墅（神州半岛坡头港店）5/11-12", done: false, deadline: "出发前21天" },
    { id: "p4", text: "三亚海棠湾海居墅民宿改期为5/13-17（原5/11-17）", done: false, deadline: "尽快联系房东" },
    { id: "p5", text: "预订蜈支洲岛船票+海上项目", done: false, deadline: "出发前7天" },
    { id: "p6", text: "安排万宁→三亚交通（包车/大巴）", done: false, deadline: "出发前7天" },
    { id: "p7", text: "租车/包车（三亚本地5天）", done: false, deadline: "出发前7天" },
    { id: "p8", text: "海棠湾免税店APP预约", done: false, deadline: "出发前7天" },
    { id: "p9", text: "预订日月湾冲浪课程（如需）", done: false, deadline: "出发前7天" },
    { id: "p10", text: "购买防晒霜（SPF50+×2人均）", done: false, deadline: "出发前3天" },
    { id: "p11", text: "购买晒后修复霜", done: false, deadline: "出发前3天" },
    { id: "p12", text: "规划各日餐厅并预约", done: false, deadline: "出发前3天" },
    { id: "p13", text: "9人建立旅行微信群", done: false, deadline: "立即" }
  ],

  // 旅行贴士
  tips: [
    { icon: "🌡️", title: "5月气候", content: "海南5月均温32-35°C，湿热，紫外线极强（UV指数9-11）。万宁和三亚都靠海，海风有降温效果。每天防晒至少涂3次。" },
    { icon: "🕐", title: "最佳出行时间", content: "建议上午9点前、下午16点后外出活动，正午时分在室内或别墅泳池休息。" },
    { icon: "🏄", title: "万宁冲浪", content: "日月湾是中国冲浪胜地，水温常年26°C+，5月浪况稳定，新手完全可以学。建议提前预订冲浪课程，约200-300元/人含装备和教练。" },
    { icon: "📍", title: "万宁→三亚交通", content: "神州半岛到海棠湾约100公里，包车约1.5小时（推荐），也可坐高铁万宁站→三亚站约30分钟再打车到海棠湾。" },
    { icon: "💰", title: "砍价技巧", content: "解放路等市场价格虚高，开口价通常是心理价2-3倍，大胆砍价至4-5折。" },
    { icon: "🦑", title: "海鲜选购", content: "选活海鲜须确认重量和价格再下锅，按斤计价务必亲眼称重，谨防缺斤少两。" },
    { icon: "🚨", title: "防骗指南", content: "警惕三轮车司机强推所谓「内部价格」景点，坚决不上不明旅行社大巴。" },
    { icon: "🌊", title: "海泳须知", content: "必须在有救生员岗亭的海滩游泳，看红旗禁止下水，黄旗谨慎，绿旗安全。" },
    { icon: "📦", title: "行李限重", content: "国内航班经济舱通常托运20kg，手提8kg。海鲜不可托运（液体），可买干货。" },
    { icon: "🛒", title: "伴手礼推荐", content: "兴隆咖啡（万宁特产）、海南椰子糖、鹿龟酒、热带水果干、珍珠饰品、精油产品。" }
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
