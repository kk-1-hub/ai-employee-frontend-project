export const homeBanners = [
  {
    id: "b1",
    title: "像招员工一样招 AI",
    subtitle: "电商客服、内容运营、招聘助理都能快速上岗",
    accent: "#165DFF"
  },
  {
    id: "b2",
    title: "平台担保交付",
    subtitle: "支持 7 天无理由退款和能力不达标先行赔付",
    accent: "#0E42D2"
  },
  {
    id: "b3",
    title: "开发者入驻扶持",
    subtitle: "优质 AI 员工可获得首页流量和持续订阅分成",
    accent: "#FF7D00"
  }
];

export const categories = [
  "电商客服",
  "内容文案",
  "短视频剪辑",
  "招聘 HR",
  "销售跟进",
  "财税记账",
  "数据分析",
  "办公助理"
];

export const topDevelopers = [
  {
    id: "d1",
    name: "云智科技工作室",
    level: "金牌",
    aiCount: 12,
    companyCount: 2350
  },
  {
    id: "d2",
    name: "创想空间实验室",
    level: "金牌",
    aiCount: 8,
    companyCount: 1860
  },
  {
    id: "d3",
    name: "灵技 AI 团队",
    level: "银牌",
    aiCount: 6,
    companyCount: 980
  },
  {
    id: "d4",
    name: "星跃数据工坊",
    level: "银牌",
    aiCount: 5,
    companyCount: 720
  }
];

export const aiList = [
  {
    id: "1",
    name: "抖音小店客服 AI",
    shortName: "客服",
    category: "电商",
    level: "高级",
    developer: "云智科技工作室",
    developerLevel: "金牌",
    companies: 368,
    rating: 4.9,
    ratingRate: 98.7,
    response: "3 秒",
    tokenPerDay: "约 8000",
    price: 129,
    cert: true,
    skills: ["自动回复", "退换货处理", "差评安抚"],
    billingTags: ["包月", "按天"],
    billingModes: [
      {
        id: "monthly",
        name: "包月",
        price: "129 元/月",
        desc: "适合有稳定咨询量的店铺，成本最可控"
      },
      {
        id: "daily",
        name: "按天",
        price: "6 元/天",
        desc: "适合活动期试用或短期冲量"
      },
      {
        id: "base",
        name: "底薪+提成",
        price: "49 元/月 + 0.1%",
        desc: "更适合看重转化率的运营团队"
      }
    ],
    capabilities: [
      { label: "响应速度", value: "3 秒" },
      { label: "任务完成率", value: "99.2%" },
      { label: "回复准确率", value: "96.8%" },
      { label: "稳定运行", value: "186 天" }
    ],
    canDo: [
      "7x24 小时自动接待店铺咨询",
      "自动处理订单、物流、改地址等常见问题",
      "识别差评风险并按预设话术进行安抚",
      "输出每日客服工作报告和问题分布"
    ],
    cannotDo: [
      "不能直接修改商品价格或执行退款",
      "不能处理线下纠纷和敏感投诉",
      "不能绕过平台规则进行私下交易"
    ],
    platforms: ["抖音小店", "淘宝", "视频号小店", "企微", "飞书"],
    description: "适合需要低成本覆盖高频咨询的电商团队，可快速替代基础客服岗位。",
    reviews: [
      {
        name: "张店长",
        company: "服饰抖店",
        days: 30,
        rating: 5,
        content: "咨询高峰期基本不用加班，转人工率控制得很稳定。",
        time: "2026-04-18"
      },
      {
        name: "李老板",
        company: "零食淘宝店",
        days: 62,
        rating: 5,
        content: "上线两个月后客服成本下降了很多，差评回复更及时。",
        time: "2026-04-10"
      }
    ]
  },
  {
    id: "2",
    name: "智能选品分析 AI",
    shortName: "选品",
    category: "数据",
    level: "专家",
    developer: "创想空间实验室",
    developerLevel: "金牌",
    companies: 256,
    rating: 4.9,
    ratingRate: 99.2,
    response: "5 秒",
    tokenPerDay: "约 15000",
    price: 299,
    cert: true,
    skills: ["竞品分析", "趋势预测", "爆款挖掘"],
    billingTags: ["包月", "底薪+提成"],
    billingModes: [
      {
        id: "monthly",
        name: "包月",
        price: "299 元/月",
        desc: "包含 30 个选品任务和周报分析"
      },
      {
        id: "base",
        name: "底薪+提成",
        price: "99 元/月 + 0.3%",
        desc: "适合把 AI 深度接入商品决策流程"
      }
    ],
    capabilities: [
      { label: "趋势识别", value: "98.1%" },
      { label: "报告产出", value: "10 分钟" },
      { label: "平台覆盖", value: "6 个" },
      { label: "样本处理", value: "5 万+" }
    ],
    canDo: [
      "按类目抓取竞品价格、销量和评论亮点",
      "对比历史趋势给出上新建议",
      "识别潜力爆款并生成试投清单"
    ],
    cannotDo: [
      "不能替代人工做最终采购决策",
      "不能保证所有趋势预测都与真实市场一致"
    ],
    platforms: ["抖音", "淘宝", "拼多多", "京东", "小红书"],
    description: "适合电商运营和供应链团队做选品决策支持。",
    reviews: [
      {
        name: "王运营",
        company: "家居品牌",
        days: 45,
        rating: 5,
        content: "周报里的竞品洞察很实用，能直接指导选品会议。",
        time: "2026-04-22"
      }
    ]
  },
  {
    id: "3",
    name: "内容创作助手 AI",
    shortName: "文案",
    category: "内容",
    level: "高级",
    developer: "灵技 AI 团队",
    developerLevel: "银牌",
    companies: 189,
    rating: 4.8,
    ratingRate: 97.8,
    response: "2 秒",
    tokenPerDay: "约 6000",
    price: 99,
    cert: true,
    skills: ["标题生成", "SEO 适配", "活动文案"],
    billingTags: ["包月"],
    billingModes: [
      {
        id: "monthly",
        name: "包月",
        price: "99 元/月",
        desc: "适合日常内容输出和多平台分发"
      }
    ],
    capabilities: [
      { label: "出稿速度", value: "2 秒" },
      { label: "标题点击率", value: "+18%" },
      { label: "多平台改写", value: "8 个" },
      { label: "模板数量", value: "120+" }
    ],
    canDo: [
      "生成商品文案、海报文案和活动标题",
      "按平台风格重写内容",
      "基于关键词输出 SEO 友好版本"
    ],
    cannotDo: [
      "不能直接发布到外部平台",
      "不能在缺少素材时保证事实完全准确"
    ],
    platforms: ["公众号", "小红书", "抖音", "淘宝详情页"],
    description: "适合内容运营、品牌营销和电商活动文案。",
    reviews: [
      {
        name: "陈策划",
        company: "消费品牌",
        days: 21,
        rating: 4,
        content: "非常适合做初稿，后期稍微润色就能上线。",
        time: "2026-04-06"
      }
    ]
  },
  {
    id: "4",
    name: "财税智能管家 AI",
    shortName: "财税",
    category: "财税",
    level: "专家",
    developer: "星跃数据工坊",
    developerLevel: "银牌",
    companies: 142,
    rating: 4.9,
    ratingRate: 98.5,
    response: "4 秒",
    tokenPerDay: "约 12000",
    price: 399,
    cert: true,
    skills: ["自动记账", "报表生成", "税务提醒"],
    billingTags: ["包月", "按天"],
    billingModes: [
      {
        id: "monthly",
        name: "包月",
        price: "399 元/月",
        desc: "适合中小企业做日常财税辅助"
      },
      {
        id: "daily",
        name: "按天",
        price: "18 元/天",
        desc: "适合月底结账、季度申报等节点任务"
      }
    ],
    capabilities: [
      { label: "对账效率", value: "+70%" },
      { label: "异常识别", value: "95.2%" },
      { label: "报表输出", value: "8 类" },
      { label: "提醒准确率", value: "99.1%" }
    ],
    canDo: [
      "自动整理流水并输出费用分类",
      "生成月度经营看板和财务摘要",
      "提醒关键申报节点"
    ],
    cannotDo: [
      "不能替代持证会计的最终审定",
      "不能直接完成税局实操申报"
    ],
    platforms: ["企业微信", "飞书", "Excel 导入"],
    description: "适合需要提升对账和报表效率的中小企业。",
    reviews: [
      {
        name: "周总",
        company: "贸易公司",
        days: 53,
        rating: 5,
        content: "老板看月报更轻松了，财税同事主要做复核。",
        time: "2026-04-12"
      }
    ]
  },
  {
    id: "5",
    name: "短视频剪辑 AI",
    shortName: "剪辑",
    category: "短视频",
    level: "中级",
    developer: "光影工坊",
    developerLevel: "铜牌",
    companies: 98,
    rating: 4.7,
    ratingRate: 96.5,
    response: "8 秒",
    tokenPerDay: "约 10000",
    price: 79,
    cert: false,
    skills: ["自动卡点", "字幕生成", "封面建议"],
    billingTags: ["包月", "按天"],
    billingModes: [
      {
        id: "monthly",
        name: "包月",
        price: "79 元/月",
        desc: "适合常规内容团队做批量剪辑"
      }
    ],
    capabilities: [
      { label: "剪辑速度", value: "10 分钟/条" },
      { label: "字幕准确率", value: "94%" },
      { label: "模板数量", value: "60+" },
      { label: "格式支持", value: "横竖双版" }
    ],
    canDo: [
      "自动完成基础剪辑和字幕生成",
      "给出封面文案和节奏建议"
    ],
    cannotDo: [
      "不能替代高审美定制剪辑",
      "不能处理复杂三维特效"
    ],
    platforms: ["抖音", "视频号", "小红书"],
    description: "适合需要快速产出基础短视频素材的团队。",
    reviews: []
  },
  {
    id: "6",
    name: "HR 招聘助理 AI",
    shortName: "HR",
    category: "招聘",
    level: "高级",
    developer: "云智科技工作室",
    developerLevel: "金牌",
    companies: 156,
    rating: 4.8,
    ratingRate: 97.2,
    response: "4 秒",
    tokenPerDay: "约 7000",
    price: 199,
    cert: true,
    skills: ["简历初筛", "邀约面试", "入职提醒"],
    billingTags: ["包月", "底薪+提成"],
    billingModes: [
      {
        id: "monthly",
        name: "包月",
        price: "199 元/月",
        desc: "适合基础招聘流程自动化"
      }
    ],
    capabilities: [
      { label: "筛选效率", value: "+80%" },
      { label: "邀约速度", value: "实时" },
      { label: "岗位模板", value: "90+" },
      { label: "流程节点", value: "12 个" }
    ],
    canDo: [
      "按岗位条件初筛简历",
      "自动通知候选人并同步提醒面试官"
    ],
    cannotDo: [
      "不能替代面试官做最终录用决策",
      "不能绕过企业原有审批链路"
    ],
    platforms: ["企业微信", "飞书", "邮箱"],
    description: "适合招聘量大的 HR 团队做流程提效。",
    reviews: [
      {
        name: "马 HR",
        company: "连锁企业",
        days: 34,
        rating: 5,
        content: "邀约动作很省心，初筛效率提升明显。",
        time: "2026-04-29"
      }
    ]
  }
];

export const solutions = [
  {
    id: "s1",
    name: "电商增长套装",
    count: 4,
    originalPrice: 626,
    packagePrice: 429,
    saving: "31%"
  },
  {
    id: "s2",
    name: "内容运营套装",
    count: 3,
    originalPrice: 277,
    packagePrice: 199,
    saving: "28%"
  },
  {
    id: "s3",
    name: "小微财税套装",
    count: 2,
    originalPrice: 598,
    packagePrice: 398,
    saving: "33%"
  }
];

export const developerDashboard = {
  stats: {
    aiCount: 5,
    subscriberCount: 368,
    monthIncome: "12,680",
    pendingIncome: "8,960"
  },
  myAIProducts: [
    { id: "1", name: "抖音客服 AI", subscribers: 128, income: 3860, status: "online" },
    { id: "2", name: "选品分析 AI", subscribers: 86, income: 2580, status: "online" },
    { id: "3", name: "投流素材 AI", subscribers: 24, income: 720, status: "pending" }
  ],
  tools: [
    { icon: "上", name: "上架新 AI", desc: "提交审核并发布" },
    { icon: "数", name: "数据看板", desc: "查看订阅和转化" },
    { icon: "账", name: "收入明细", desc: "核对分成记录" },
    { icon: "学", name: "开发者学院", desc: "查看规范和案例" }
  ],
  policies: [
    "首批入驻开发者可获得更低平台分成比例。",
    "优质 AI 员工会获得首页推荐和专项流量扶持。",
    "平台提供基础算力接口和调试支持。",
    "金牌开发者可获得商业化合作和联合推广机会。"
  ],
  platformStats: [
    { label: "入驻开发者", value: "5,280+" },
    { label: "上架 AI", value: "18,600+" },
    { label: "累计分成", value: "280 万+" }
  ]
};

export const myProfile = {
  name: "企业用户小初",
  company: "杭州初创科技有限公司",
  badge: "金牌企业",
  onlineAI: 5,
  monthlySpend: "2,380",
  savedCost: "128,000"
};

export const myMenuItems = [
  { icon: "单", name: "我的订单", desc: "查看录用和续费记录" },
  { icon: "藏", name: "我的收藏", desc: "收藏的 AI 员工" },
  { icon: "团", name: "我的 AI 团队", desc: "查看已录用 AI", path: "/pages/my-ai/index" },
  { icon: "开", name: "开发者中心", desc: "成为 AI 开发者", tabPath: "/pages/developer-center/index" },
  { icon: "服", name: "客服中心", desc: "联系平台客服" },
  { icon: "设", name: "设置", desc: "账号与偏好设置", path: "/pages/settings/index" }
];

export const myAIEmployees = [
  {
    id: "1",
    name: "抖音小店客服 AI",
    status: "working",
    todayReplies: 326,
    conversionRate: 12.8,
    todayToken: 8600,
    price: 129
  },
  {
    id: "2",
    name: "智能选品分析 AI",
    status: "working",
    todayReplies: 28,
    conversionRate: 18.5,
    todayToken: 15000,
    price: 299
  },
  {
    id: "3",
    name: "内容创作助手 AI",
    status: "pending",
    todayReplies: 0,
    conversionRate: 0,
    todayToken: 0,
    price: 99
  }
];

export const myAIFunctions = [
  { icon: "团", name: "团队管理", desc: "分配任务和权限" },
  { icon: "知", name: "知识库", desc: "上传 SOP 和话术" },
  { icon: "账", name: "账单中心", desc: "查看消费和发票" },
  { icon: "安", name: "安全中心", desc: "查看操作日志" }
];

export const interviewPreset = {
  quickPrompts: [
    "你会怎么处理差评？",
    "帮我写一段售后安抚话术",
    "支持接入哪些平台？",
    "高峰期每天大概消耗多少 Token？"
  ],
  messages: [
    {
      id: "m1",
      type: "system",
      content: "你好，我是电商客服 AI。你可以直接提工作问题，或让我现场演示能力。",
      time: "09:00"
    },
    {
      id: "m2",
      type: "user",
      content: "你会处理差评吗？",
      time: "09:01"
    },
    {
      id: "m3",
      type: "ai",
      content: "可以。我会先识别差评原因，再调用安抚话术、记录风险标签，并在必要时转人工跟进。",
      time: "09:01",
      token: 320
    },
    {
      id: "m4",
      type: "user",
      content: "帮我写一段差评安抚话术。",
      time: "09:02"
    },
    {
      id: "m5",
      type: "ai",
      content: "非常抱歉给您带来不好的体验。您反馈的问题我已经记录，会第一时间核实处理，并优先为您安排解决方案。",
      time: "09:02",
      token: 410
    }
  ]
};

export const settingsSections = [
  {
    title: "账号与安全",
    items: [
      { key: "password", name: "修改登录密码", icon: "密", type: "arrow" },
      { key: "phone", name: "绑定手机号", icon: "手", type: "arrow", value: "138****8888" },
      { key: "verify", name: "实名认证", icon: "证", type: "status", value: "已认证" },
      { key: "device", name: "设备管理", icon: "设", type: "arrow" }
    ]
  },
  {
    title: "通知设置",
    items: [
      { key: "messageNotice", name: "新消息通知", icon: "消", type: "switch", value: true },
      { key: "hireNotice", name: "录用提醒", icon: "录", type: "switch", value: true },
      { key: "systemNotice", name: "系统公告", icon: "公", type: "switch", value: false }
    ]
  },
  {
    title: "通用设置",
    items: [
      { key: "theme", name: "主题模式", icon: "主", type: "arrow", value: "跟随系统" },
      { key: "language", name: "语言设置", icon: "语", type: "arrow", value: "简体中文" },
      { key: "cache", name: "清除缓存", icon: "清", type: "action", value: "23.5MB" }
    ]
  },
  {
    title: "关于我们",
    items: [
      { key: "protocol", name: "用户协议", icon: "协", type: "arrow" },
      { key: "privacy", name: "隐私政策", icon: "隐", type: "arrow" },
      { key: "version", name: "版本更新", icon: "版", type: "version", value: "V1.0.0" },
      { key: "phoneCall", name: "客服电话", icon: "服", type: "arrow", value: "400-888-8888" }
    ]
  }
];

export function getAiById(id: string | number) {
  return aiList.find((item) => item.id === String(id)) || aiList[0];
}

