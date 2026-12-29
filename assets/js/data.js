/* =========================================================
   ★ 个人资料总配置 · 全炳坤（Anvirnxy） ★
   所有页面内容都由这个文件驱动，改这里即可全站更新。
   说明：
   - 没有拿到直达链接的平台，url 留空，页面会自动变成「点击复制名称」按钮。
   - 照片放在 assets/img/gallery/ 下，文件名对应 photos[].src。
   - 手记目前是按你的身份代拟的草稿，建议按真实经历修改。
   ========================================================= */
window.SITE = {
  /* ---------- 基础信息 ---------- */
  name: "全炳坤",
  englishName: "Anvirnxy",
  brandMark: "全",
  avatarEmoji: "🪞",
  tagline: "把人生过成一场田野调查",
  heroLines: [
    "🌍 Welcome to my world",
    "👀 欢迎来到我的小世界",
    "🪶 慢慢逛，别着急",
    "✨ 这里藏了几个小彩蛋",
    "⌨️ 按 Ctrl + K 试试看"
  ],
  birthday: "2005.04",
  zodiac: "金牛座",
  mbti: "INTJ-A",
  hometown: "武汉",
  location: "流浪中 · 可联系我看看我现在的 base 地",
  locationFlags: [
    { code: "cn", name: "中国" },
    { code: "ca", name: "加拿大" },
    { code: "au", name: "澳大利亚" }
  ],
  wechat: "Anvirnxy",
  wechatQR: "assets/img/公众号二维码.jpg",
  email: "781139207@qq.com",
  status: "正在录《自我之间》的新一期",
  roles: ["心理学 27 届", "金牛座 · INTJ-A", "播客《自我之间》主理人", "UP 主", "乐高狂人", "游戏时长 5w+ 小时", "摄影师", "运动小能手", "抹茶控"],

  /* ---------- 导航（同时用于命令面板） ---------- */
  pages: [
    { id: "home",       label: "首页",   href: "index.html",      icon: "🏠", desc: "回到起点" },
    { id: "about",      label: "关于",   href: "about.html",      icon: "🧩", desc: "我是谁、我在忙什么" },
    { id: "projects",   label: "作品",   href: "projects.html",   icon: "🚀", desc: "我的频道与作品" },
    { id: "hobbies",    label: "爱好",   href: "hobbies.html",    icon: "🎨", desc: "我的兴趣菜单" },
    { id: "resume",     label: "简历",   href: "resume.html",     icon: "📜", desc: "经历、技能与频道" },
    { id: "notes",      label: "手记",   href: "notes.html",      icon: "✍️", desc: "想法、笔记与碎碎念" },
    { id: "playground", label: "游乐场", href: "playground.html", icon: "🎮", desc: "小游戏和随机灵感" },
    { id: "contact",    label: "联系",   href: "contact.html",    icon: "📮", desc: "来打个招呼" }
  ],

  /* ---------- 社交 / 频道 ----------
     url 留空时：点击卡片会复制 copy 字段的内容，方便去平台搜索。 */
  socials: [
    {
      label: "微信", handle: "Anvirnxy（点击复制）",
      url: "", copy: "Anvirnxy", icon: "💬",
      copyMsg: "已复制微信号「Anvirnxy」，打开微信添加好友即可"
    },
    {
      label: "播客《自我之间》", handle: "小宇宙 · 喜马拉雅 · 网易云音乐",
      url: "https://www.xiaoyuzhoufm.com/podcast/69e494d1d1e0d61b7b7d1e60", icon: "🎙️"
    },
    {
      label: "微信公众号", handle: "Xareox",
      url: "", copy: "Xareox", icon: "✍️",
      copyMsg: "已复制「Xareox」，打开微信搜索公众号即可关注"
    },
    {
      label: "邮箱", handle: "781139207@qq.com",
      url: "mailto:781139207@qq.com", icon: "✉️"
    },
    {
      label: "B 站 · Xareox", handle: "Bilibili @Xareox",
      url: "https://b23.tv/sKfDYwy", icon: "📺"
    },
    {
      label: "B 站 · Anvirnxy", handle: "Bilibili @Anvirnxy",
      url: "https://b23.tv/C8uOTdr", icon: "🎬"
    }
  ],

  /* ---------- 首页播客展示区 ---------- */
  podcast: {
    title: "自我之间",
    emoji: "🎙️",
    kicker: "我主理的播客",
    intro: "一档关于自我、关系与内心的对谈节目。有些话在脑子里转了很久，不如认真说出来。",
    platforms: [
      { label: "小宇宙", icon: "🟠", url: "https://www.xiaoyuzhoufm.com/podcast/69e494d1d1e0d61b7b7d1e60" },
      { label: "喜马拉雅", icon: "🔺", url: "https://xima.tv/1_aJgPQi?_sonic=0" },
      { label: "网易云音乐", icon: "☁️", url: "https://163cn.tv/bnwIi8oq" }
    ]
  },

  /* ---------- 首页数据条 ---------- */
  stats: [
    { num: "2005", label: "金牛座 · 武汉出生" },
    { num: "27 届", label: "Monash 心理学" },
    { num: "INTJ-A", label: "偶尔像 INFP" },
    { num: "∞", label: "想去看看的世界" }
  ],

  /* ---------- 首页三个关键词 ---------- */
  keywords: [
    { emoji: "🔍", title: "人类观察员", text: "读心理学，习惯观察也习惯发呆。对一个人为什么成为现在的样子，总是很好奇。" },
    { emoji: "🧠", title: "慢热的观察者", text: "读心理学，INTJ-A，却越来越感性。相信慢慢了解一个人，比快速贴标签有意思得多。" },
    { emoji: "📷", title: "边走边记录", text: "摄影、Vlog、文字。想把走过的路、遇见的人和想明白的事，都留下来一点。" }
  ],

  /* ---------- 关于页 ---------- */
  about: {
    paragraphs: [
      "嗨，我是全炳坤，英文名 Anvirnxy。2005 年 4 月出生在武汉，金牛座。",
      "高中读的是中外合办，所以比较早就在外流浪了，这样也培养起了我比较强的适应力和独立的能力。本科去了莫纳什读心理学（27 届），这些年时常感到自由，却又很孤独。",
      "高中时我自学了不少心理学课程。真正选专业的时候，却在学得不错的经济学、喜欢的哲学和心理学之间犹豫了很久，最后还是选了心理学。我经历过很多次自我革新，也认真想过很多事：关于自己是谁、想去哪里、想成为什么样的人。",
      "我一直希望能慢慢地、深入地了解一个人的灵魂。但在这个注意力越来越碎的时代，我相信人都有许多的面，而一个人往往难以被简单地概括和理解，更没办法被几行标签讲完。我改变不了时代，那就先让你用最快的方式认识我一点点——也许，这就是我们之后深入了解的开始。"
    ],
    sign: "— Anvirnxy",
    /* 抓周：三样东西与人生暗线 */
    symbols: {
      kicker: "一百天时抓到的东西",
      title: "笔、一百元人民币、一个地球仪",
      text: "大人们说这叫抓周。很多年后回头看，它像一条提前写好的暗线——表达、自由，和去很远的地方。",
      items: [
        { emoji: "🖊️", name: "一支笔", line: "表达", desc: "写作、记录、把心里的话说出来" },
        { emoji: "💴", name: "一百元", line: "自由", desc: "独立、选择权、说走就走的底气" },
        { emoji: "🌍", name: "地球仪", line: "远方", desc: "旅行、流浪、去看不一样的世界" }
      ]
    },
    /* 性格侧写 */
    persona: {
      kicker: "性格侧写",
      title: "INTJ-A，但好像越来越感性了",
      text: "外人有时觉得我像 INFP，大概分场合——理性和感性时常在我身上来回拉扯。我有很强的探索欲和好奇心，慢热、有点被动，也没有特别大的野心。",
      traits: ["INTJ-A", "偶尔像 INFP", "探索欲很强", "好奇心旺盛", "慢热", "有点被动", "享受孤独", "什么都沾一点"],
      quote: "如果有一天能写一本属于自己的书，在世界各地流浪，体验不同的事物、认识不同的人——对我来说，就已经非常幸福了。",
      direction: "未来想走的路：表达型 · 内容型 · 理解人"
    },
    /* 兴趣爱好 */
    hobbiesKicker: "什么都沾一点",
    hobbiesTitle: "我的兴趣清单",
    hobbiesNote: "不追求精通，主打一个开心。以后会单独做一页慢慢展开。",
    hobbies: [
      { emoji: "📷", name: "摄影", note: "把光和瞬间留下来" },
      { emoji: "🎥", name: "Vlog", note: "记录经历的一切" },
      { emoji: "✍️", name: "文字", note: "想写一本自己的书" },
      { emoji: "🏃", name: "运动", note: "各种运动都愿意试" },
      { emoji: "🎮", name: "游戏", note: "各种游戏都玩一点" },
      { emoji: "🧳", name: "旅行", note: "走地鸡式到处逛" },
      { emoji: "🍜", name: "美食", note: "拉面永远的神" },
      { emoji: "🌫️", name: "香水", note: "用气味记住一段时光" },
      { emoji: "🧸", name: "玩偶", note: "柔软的收集癖" },
      { emoji: "🧱", name: "积木", note: "乐高、人仔、国产都拼" },
      { emoji: "📚", name: "学习", note: "学点新东西就开心" },
      { emoji: "📖", name: "看书", note: "闲书和专业书都读" },
      { emoji: "🍵", name: "抹茶", note: "绿色让人平静" },
      { emoji: "🎵", name: "音乐", note: "耳机基本不摘" },
      { emoji: "🎬", name: "电影", note: "在别人的故事里想自己" },
      { emoji: "🛵", name: "摩旅", note: "一个人，一辆车，一条路" }
    ],
    facts: [
      { emoji: "🎂", title: "2005.04", text: "金牛座，一个典型金牛男" },
      { emoji: "📍", title: "我的轨迹", text: "中国 → 加拿大 → 澳大利亚", flags: true },
      { emoji: "🧠", title: "心理学 27 届", text: "Monash University" },
      { emoji: "🧭", title: "INTJ-A", text: "偶尔看起来像 INFP" },
      { emoji: "📷", title: "相机不离身", text: "摄影和 Vlog 都是记录" },
      { emoji: "🛵", title: "喜欢 solotrip", text: "也喜欢一个人摩旅" },
      { emoji: "🍵", title: "抹茶和拉面", text: "可以连续吃很多天" },
      { emoji: "🧸", title: "玩偶与积木", text: "桌面上永远缺一个位置" }
    ],
    currently: [
      { emoji: "🎯", title: "忙着找实习", text: "正在寻找不同的实习机会，想试试产品和用户研究方向，找到未来真正想做的工作。" },
      { emoji: "🌾", title: "人生的旷野期", text: "感觉人生到了一个旷野和平台期，世界越大越有些不知所措；脱离了校园，正在寻找提升自己的方式。" },
      { emoji: "🎮", title: "等 GTA6 上 PC", text: "超级想玩 GTA6——等它上 PC 的那一天。" },
      { emoji: "🕊️", title: "好好感受生活", text: "越来越期盼平静、享受平静，也越发觉得平静难得。" },
      { emoji: "🧪", title: "捣鼓新东西", text: "想学点新技能，最近特别好奇 AI 的影视制作，很想学。" }
    ]
  },

  /* ---------- 照片墙：只放横向照片（实际文件名如下） ---------- */
  photos: [
    { src: "assets/img/gallery/20261218-160100.jpg" },
    { src: "assets/img/gallery/20261218-160104.jpg" },
    { src: "assets/img/gallery/20261218-160108.jpg" },
    { src: "assets/img/gallery/20261218-161138.jpg" },
    { src: "assets/img/gallery/20261218-160040.jpg" },
    { src: "assets/img/gallery/20261218-160054.jpg" }
  ],

  /* ---------- 技能（level 为 0-100 的示意值，可随意改） ---------- */
  skills: [
    { name: "心理学思维",   level: 85, color: "var(--coral)" },
    { name: "摄影与构图",   level: 80, color: "var(--blue)" },
    { name: "文字表达",     level: 78, color: "var(--mint)" },
    { name: "视频拍摄剪辑", level: 74, color: "var(--lilac)" },
    { name: "运动细胞",     level: 76, color: "var(--pink)" },
    { name: "抹茶品鉴",     level: 90, color: "var(--yellow)" }
  ],

  /* ---------- 时间线 ---------- */
  timeline: [
    { year: "2027 届", title: "莫纳什大学 · 心理学本科在读", org: "Monash University", desc: "在读心理学，学着更谨慎地理解人，也更诚实地理解自己。" },
    { year: "进行中", title: "播客《自我之间》主理人", org: "小宇宙 / 喜马拉雅 / 网易云音乐", desc: "一档关于自我、关系与内心的对谈节目，持续更新中。" },
    { year: "进行中", title: "内容创作 · 公众号与 B 站", org: "公众号 Xareox · B 站 Xareox / Anvirnxy", desc: "写长文字，也拍视频，把想法放在不同的抽屉里。" },
    { year: "高中", title: "中外合办 → 加拿大 Kamloops", org: "坎村 · 未成年就出发", desc: "高中读中外合办，还没成年就一个人去了加拿大的 Kamloops（坎村）。也是在那时自学了不少心理学课程。" },
    { year: "2005.04", title: "在武汉出生", org: "武汉 · 湖北", desc: "金牛座。关于那天的另一件事：一百天时抓周，抓到了笔、一百元人民币和地球仪。" }
  ],

  /* ---------- 简历页 ---------- */
  resume: {
    summary: "Monash University 心理学 27 届在读。在阶跃星辰（StepFun）做过 HR 实习，参与外包团队管理、HRIS 系统 0→1 与 AI 人事知识库建设；也做过字节跳动 HR 实习、发起过面向留学生的心理健康 App 项目，并长期做播客、公众号和视频内容。求职意向：用户研究 / 人力资源。",
    direction: "用户研究 / 人力资源",
    education: [
      {
        school: "Monash University（莫纳什大学）",
        degree: "心理学 · 本科",
        period: "2023 — 2027（27 届）",
        detail: "主修课程：社会心理学、人格心理学、实验心理学、心理测量、心理咨询、访谈、问卷设计等。",
        extra: "相关能力：用户访谈、问卷设计、行为观察、需求分析、心理测量、定性与定量研究基础、用户研究与产品理解",
        tags: ["心理学", "27 届", "Monash"]
      }
    ],
    /* 实习与工作经历 */
    experiences: [
      {
        org: "阶跃星辰 StepFun（AI 大模型六小龙）",
        role: "HR 实习生 · SSC / HRIS / 员工体验",
        period: "2026.10 — 2027.01",
        bullets: [
          "外包人员全流程管理：负责维护并设计公司外包人员的全流程体验，覆盖入场确认、入职培训、花名册维护、入离职表格与供应商沟通",
          "薪酬与数据分析：参与 9 家外包供应商、300 多人的月度薪酬 / 考勤结算与数据统筹，并分析每月加班数据与成本的相关性",
          "HRIS · 外包管理系统 0→1：参与外包管理系统的设计、测试、跟进与优化全环节——撰写产品 PRD、测试并跟进问题、撰写操作手册、梳理审批链、校对花名册",
          "HRIS · StepHr 人事服务台：负责优化公司刚上线的飞书内产品 StepHr（司内 HR bot）的流程与交互体验，以及知识库的建设积累",
          "AI 驱动型 HR 知识库：在团队向 AI 驱动转型期间，为公司搭建 StepHr 人事服务台与知识库（面向正式员工），通过飞书定制化机器人收集常见人事问题并录入知识库，持续与用户建联优化。累计处理 327 条工单（bot 200 单、人工 127 单），好评率 100%，知识库命中率从 20% 提升到 92%，覆盖 200 多条常见问题及关联词，为 HR 团队提效",
          "入职培训体验：负责优化公司整体的入职培训体验，包括撰写企业文化视频故事线及后续跟进落地、玩偶设计的提需与对接"
        ],
        tags: ["外包管理", "HRIS", "PRD", "知识库", "数据分析", "员工体验"]
      },
      {
        org: "字节跳动",
        role: "HR 实习生",
        period: "2025.12 — 2026.03",
        bullets: [
          "人才画像构建：参与抖音本地生活服务相关岗位的人才画像搭建，通过行业研究、内外部资料分析与业务沟通厘清岗位需求，并结合人才市场供给优化招聘策略",
          "人才库建设：建立本地生活 / 酒旅 / 电商 / 商业化公司人才库，持续摸排目标公司业务、架构与人员变动，为业务团队储备关键人才",
          "研究与分析：基于岗位画像与人才市场供给标准，日均筛选百余份候选人资料，提炼候选人背景、求职动机与匹配度特征",
          "策略优化：监控独立 owner 的业务招聘进展，梳理招聘漏斗转化与流程卡点，联动业务及 BP 侧推动问题解决，保障招聘转化健康度与目标达成"
        ],
        tags: ["人才画像", "人才库", "招聘漏斗", "数据分析"]
      }
    ],
    projects: [
      {
        org: "Founder",
        role: "TWAHA 心理健康 APP",
        period: "2023.11 — 2024.04",
        bullets: [
          "用户研究：围绕海外留学生心理健康、孤独感、文化适应与求助障碍等问题，设计早期用户研究方案，通过问卷与焦点小组访谈验证痛点，识别核心需求与高频场景",
          "用户画像与链路拆解：提炼目标用户画像，梳理留学生在「情绪困扰—信息搜索—求助决策—持续支持」链路中的关键阻碍，并据此确定 MVP 阶段的功能优先级",
          "原型与 MVP 推进：参与核心功能定义与原型推进，围绕心理支持、生活适应、资源导航等场景完成基础概念验证，推动产品进入 MVP 阶段",
          "产品价值转化：将研究结果转化为产品决策依据，明确早期价值主张，降低海外留学生获取心理支持与适应性资源的门槛"
        ],
        tags: ["用户研究", "心理健康", "MVP", "产品设计"]
      },
      {
        org: "团队成员 · 产品叙事",
        role: "Monash 创业比赛（二等奖）",
        period: "2023.10 — 2023.11",
        bullets: [
          "市场与用户需求表达：围绕目的地旅游行业痛点、吉隆坡旅游市场转型与用户需求，完成解决方案可行性展示，向 VC / 投资人阐述产品价值、目标用户与商业化潜力",
          "Pitch：与团队协作完成 Pitch 材料与演讲，突出目标用户痛点、解决方案、市场机会与执行路径，团队获得二等奖",
          "产品叙事：承担用户需求表达与方案包装角色，训练了从用户问题出发构建产品叙事和商业逻辑的能力"
        ],
        tags: ["商业比赛", "Pitch", "二等奖"]
      }
    ],
    skillGroups: [
      { icon: "📊", title: "产品与数据能力", text: "Excel（函数 / 透视表）、PowerPoint、Word、SQL、竞品分析、MVP 验证、功能优先级判断、核心场景梳理" },
      { icon: "🔬", title: "研究方法", text: "用户访谈、问卷设计、行为观察、需求分析、心理测量、定性与定量研究基础" },
      { icon: "🌏", title: "语言能力", text: "可使用英语作为工作语言（雅思 6.5）" },
      { icon: "✍️", title: "内容能力", text: "内容策划、叙事表达、用户洞察、多形式创作；长期输出 Vlog（选题、脚本、拍摄、剪辑、发布）、运营公众号、做播客对谈" },
      { icon: "🌱", title: "软素质", text: "沟通能力、创造力、数据思维 / 结果导向、擅长总结与反思、快速适应环境、自学能力强、人才识别、心理学技巧的实际运用" }
    ]
  },

  /* ---------- 简历页「频道与作品」 ---------- */
  awards: [
    { emoji: "🎙️", title: "播客《自我之间》上线", year: "小宇宙 / 喜马拉雅 / 网易云音乐" },
    { emoji: "📺", title: "B 站账号 Xareox / Anvirnxy", year: "持续更新中" },
    { emoji: "✍️", title: "微信公众号「Xareox」", year: "持续更新中" }
  ],

  /* ---------- 作品 / 频道 ---------- */
  projects: [
    {
      id: "podcast",
      title: "播客《自我之间》",
      emoji: "🎙️",
      category: "播客",
      year: "持续更新",
      color: "var(--lilac)",
      summary: "一档关于自我、关系与内心的对谈节目，在小宇宙、喜马拉雅和网易云音乐都能听到。",
      tags: ["播客", "对谈", "自我探索"],
      highlights: [
        "小宇宙、喜马拉雅、网易云音乐三个平台都能收听，点下方按钮直达",
        "把那些平时没机会说出口的念头，认真聊一聊",
        "欢迎来节目里分享你的「之间」"
      ],
      copy: { label: "复制节目名", value: "自我之间", msg: "已复制「自我之间」，去播客平台搜索即可收听" },
      links: {
        demo: "https://www.xiaoyuzhoufm.com/podcast/69e494d1d1e0d61b7b7d1e60",
        demoLabel: "去小宇宙收听",
        more: [
          { label: "喜马拉雅", icon: "🔺", url: "https://xima.tv/1_aJgPQi?_sonic=0" },
          { label: "网易云音乐", icon: "☁️", url: "https://163cn.tv/bnwIi8oq" }
        ]
      }
    },
    {
      id: "wechat",
      title: "微信公众号「Xareox」",
      emoji: "✍️",
      category: "公众号",
      year: "持续更新",
      color: "var(--mint)",
      summary: "我的长文字自留地，写心理、生活，也写一些还没想明白的事。代表作：《出走的勇气》。",
      tags: ["公众号", "写作", "长文"],
      highlights: [
        "代表作《出走的勇气》可以直接点开阅读",
        "打开微信搜索公众号「Xareox」即可关注",
        "欢迎在后台留言，我都会看"
      ],
      copy: { label: "复制公众号名称", value: "Xareox", msg: "已复制「Xareox」，打开微信搜索公众号即可关注" },
      qr: "assets/img/公众号二维码.jpg",
      links: {
        demo: "https://mp.weixin.qq.com/s/dEPpw6Sdrewa_PI36JqxGQ",
        demoLabel: "读《出走的勇气》"
      }
    },
    {
      id: "bili-xareox",
      title: "B 站 · Xareox",
      emoji: "📺",
      category: "视频",
      year: "持续更新",
      color: "var(--coral)",
      summary: "我的 B 站账号之一，用视频记录想法和生活。",
      tags: ["B站", "视频", "表达"],
      highlights: [
        "点下方按钮直达 B 站个人空间",
        "内容持续更新中",
        "欢迎弹幕和评论找我聊天"
      ],
      links: { demo: "https://b23.tv/sKfDYwy", demoLabel: "去 B 站看看" }
    },
    {
      id: "bili-anvirnxy",
      title: "B 站 · Anvirnxy",
      emoji: "🎬",
      category: "视频",
      year: "持续更新",
      color: "var(--blue)",
      summary: "我的另一个 B 站账号，装着另一面的我。",
      tags: ["B站", "视频", "另一面"],
      highlights: [
        "点下方按钮直达 B 站个人空间",
        "两个账号，两种不同的表达",
        "内容持续更新中"
      ],
      links: { demo: "https://b23.tv/C8uOTdr", demoLabel: "去 B 站看看" }
    }
  ],

  /* ---------- 手记（代拟草稿，建议按真实经历修改） ---------- */
  notes: [
    {
      id: "name-between",
      title: "《自我之间》这个名字，我想了很久",
      emoji: "🎙️",
      date: "2025-11-20",
      category: "播客",
      readTime: "3 分钟",
      color: "var(--lilac)",
      excerpt: "「自我之间」可以是自我与他人之间，也可以是此刻的我与过去的我之间。",
      body: [
        "做播客的念头，来自一个很普通的瞬间：有些话在脑子里转了很久，却找不到一个合适的人、合适的场合说出口。",
        "后来我想，也许可以把这些念头认真地说出来，也邀请别人来说他们的版本。于是有了《自我之间》。",
        "「自我之间」可以是「自我与他人之间」，也可以是「此刻的我与过去的我之间」。很多困惑，大概都发生在这两个「之间」里。",
        "如果你也在某个「之间」里待过，欢迎来节目里坐坐。"
      ]
    },
    {
      id: "three-symbols",
      title: "一百天时抓到的三样东西",
      emoji: "🌍",
      date: "2025-11-02",
      category: "生活",
      readTime: "2 分钟",
      color: "var(--yellow)",
      excerpt: "笔、一百元人民币、一个地球仪。很多年后回头看，像是命运提前写好的暗线。",
      body: [
        "家里人说，我一百天的时候抓周，抓到了三样东西：一支笔、一百元人民币、一个地球仪。",
        "小时候只当是好玩的习俗，长大之后却越来越觉得它像一个隐喻。",
        "笔是表达，是把心里那些说不清的东西写下来；一百元是自由，是选择权，也是说走就走的底气；地球仪是远方，是总想去看看没去过的地方。",
        "也许人生本来没有什么暗线，只是我们回头看的时候，愿意给过去的故事一个温柔的解释。"
      ]
    },
    {
      id: "psychology-cautious",
      title: "学心理学之后，我反而更不敢随便「分析」别人了",
      emoji: "🧠",
      date: "2025-10-26",
      category: "心理",
      readTime: "3 分钟",
      color: "var(--coral)",
      excerpt: "没学之前以为能看穿别人，学了之后才发现，心理学更像是在提醒你「别太快下结论」。",
      body: [
        "没学心理学之前，我以为学了就能看穿别人：一个眼神、一句口误，背后都藏着什么。",
        "真正开始学之后才发现，心理学更像是在提醒你「别太快下结论」。人的行为很少只有一个原因，也很少能被一个标签装下。",
        "所以现在别人问我「你学心理的，那你看我现在在想什么」，我通常只能诚实地说：不知道，但如果你愿意讲，我可以听。",
        "倾听本身就是一种很专业的技能，这件事我还在练。"
      ]
    },
    {
      id: "monash-psych",
      title: "从坎村到莫纳什：一路换地方的这些年",
      emoji: "🌏",
      date: "2025-09-18",
      category: "留学",
      readTime: "3 分钟",
      color: "var(--mint)",
      excerpt: "高中读中外合办，未成年就去了加拿大的 Kamloops，后来又到了墨尔本。",
      body: [
        "高中读的是中外合办，还没成年就一个人去了加拿大的 Kamloops。那里不大，冬天雪很厚，我把它叫作「坎村」。",
        "后来到了莫纳什读心理学。来之前我以为心理学就是聊童年、分析梦，来了之后发现更多的是统计、实验设计和读论文。",
        "一个人换地方久了，会慢慢习惯做一个总在路上的人：没有哪片水是永远的家，但每一片水都能待一会儿。",
        "时常感到孤独，又很享受孤独——这大概是我这些年最诚实的总结。"
      ]
    },
    {
      id: "creator-patience",
      title: "做 UP 主之后，我学会和「没人看」相处",
      emoji: "📺",
      date: "2025-08-22",
      category: "创作",
      readTime: "3 分钟",
      color: "var(--yellow)",
      excerpt: "你控制不了推荐，但可以控制下一条做得比上一条好一点。",
      body: [
        "刚开始发视频的时候，我会每隔几分钟刷一次数据，播放量不动，心情就跟着往下掉。",
        "后来慢慢明白，内容这件事有个很朴素的道理：你控制不了推荐，但可以控制下一条做得比上一条好一点。",
        "两个账号 Xareox 和 Anvirnxy，像是我的两个抽屉，装不同面向的自己。有人看当然开心，没人看的时候，也至少留下了一点记录。",
        "如果你也是创作者，想跟你说：先做给自己看，再等同频的人来。"
      ]
    },
    {
      id: "wuhan-memory",
      title: "武汉，和那些离开后才想起的日常",
      emoji: "🍜",
      date: "2025-07-15",
      category: "生活",
      readTime: "2 分钟",
      color: "var(--pink)",
      excerpt: "想念一座城市，想念的其实是当时那个很松弛的自己。",
      body: [
        "在武汉的时候，觉得热干面、江滩、轮渡、夏天黏糊糊的风，都是理所当然的背景。",
        "离开之后才发现，想念一座城市，想念的其实是当时那个很松弛的自己：不赶时间，不急着成为谁。",
        "每次回去，我都会去吃一碗过早，然后沿着江边走一段路，什么都不想。",
        "如果你来武汉，记得空着肚子来。"
      ]
    }
  ],

  /* ---------- 联系页「直接找我」卡片 ---------- */
  contactHint: {
    title: "想直接找我？",
    text: "复制微信号「Anvirnxy」，打开微信添加好友；也欢迎来公众号、播客或 B 站找我。",
    copyLabel: "复制微信号",
    copyValue: "Anvirnxy"
  },

  /* ---------- 兴趣 / 爱好（每个爱好一个独立页面：hobbies/<slug>.html） ---------- */
  hobbies: [
    {
      slug: "photography", name: "摄影", en: "PHOTOGRAPHY", emoji: "📷", color: "var(--blue)", group: "记录",
      note: "把光和瞬间留下来", tagline: "相机基本不离身",
      intro: [
        "相机基本不离身。喜欢拍光、街景、海和人的侧脸——不是为了出片，是为了把那一刻留下来。",
        "手机里、硬盘里攒了很多「没什么用但舍不得删」的照片，这里先放一部分。"
      ],
      tags: ["街拍", "风景", "人像"], gallery: true, listTitle: "照片"
    },
    {
      slug: "vlog", name: "Vlog", en: "VIDEO & VLOG", emoji: "🎥", color: "var(--coral)", group: "记录",
      note: "记录下所经历的一切", tagline: "像 linksphotograph 那样记录",
      intro: [
        "喜欢看 linksphotograph 那种风格的 Vlog：不赶景点，不喊口号，只是认真地记录路上的光和感受。",
        "自己也在慢慢拍：选题、脚本、拍摄、剪辑都一个人来。做得不算快，但每一条都是真实走过的日子。"
      ],
      tags: ["记录", "旅行", "剪辑"], listTitle: "拍过的视频"
    },
    {
      slug: "writing", name: "文字", en: "WRITING", emoji: "✍️", color: "var(--mint)", group: "记录",
      note: "想写一本属于自己的书", tagline: "想到什么就写点什么",
      intro: [
        "一直有个念头：写一本属于自己的书。不一定要出版，但要把它写出来。",
        "平时在公众号「Xareox」写长文字，也在这里记一些还没想明白的碎片。"
      ],
      tags: ["公众号", "随笔", "想写本书"], listTitle: "写过的东西"
    },
    {
      slug: "sports", name: "运动", en: "SPORTS", emoji: "🏃", color: "var(--orange)", group: "玩乐",
      note: "各种运动都愿意试", tagline: "动起来的时候脑子最安静",
      intro: [
        "球类、网球、骑行……各种运动都愿意试一点。不追求成绩，享受的是身体动起来、脑子放空的那段时间。",
        "比起健身房打卡，更喜欢有对抗、有风、有户外的运动。"
      ],
      tags: ["球类", "网球", "骑行"], listTitle: "玩过的运动"
    },
    {
      slug: "gaming", name: "游戏", en: "GAMING", emoji: "🎮", color: "var(--lilac)", group: "玩乐", refined: true,
      note: "游戏时长 5w+ 小时", tagline: "另一种体验世界的方式",
      intro: [
        "游戏时长 5w+ 小时，什么类型都玩一点。对我来说，游戏不只是消遣，也是体验另一种人生和故事的方式。",
        "玩得多，也爱琢磨：一个游戏是怎么让人上头的、叙事和机制怎么配合。"
      ],
      stats: [{ num: "5w+", label: "小时游戏时长" }],
      tags: ["各种类型", "剧情党", "主机 / PC"], listTitle: "游戏记录"
    },
    {
      slug: "travel", name: "旅行", en: "TRAVEL", emoji: "🧳", color: "var(--blue)", group: "玩乐", refined: true,
      note: "走地鸡式到处逛", tagline: "目的地不重要，路上最重要",
      intro: [
        "喜欢旅行，喜欢探索新世界的感觉。比起赶景点，更像一只「走地鸡」——走到哪算哪，随便逛逛。",
        "喜欢 solotrip，也喜欢一个人摩旅。一个人在路上时，世界会变得特别清楚。"
      ],
      tags: ["solotrip", "摩旅", "走地鸡式旅行"], listTitle: "去过的地方"
    },
    {
      slug: "food", name: "美食", en: "FOOD", emoji: "🍜", color: "var(--coral)", group: "生活",
      note: "走到哪吃到哪", tagline: "好好吃饭是正经事",
      intro: [
        "走到哪吃到哪。拉面永远的神，其他好吃的也来者不拒。",
        "对一个地方的记忆，往往是从味道开始的。"
      ],
      tags: ["拉面", "探店", "夜宵"], listTitle: "好吃的清单"
    },
    {
      slug: "perfume", name: "香水", en: "PERFUME", emoji: "🌫️", color: "var(--pink)", group: "生活",
      note: "用气味记住一段时光", tagline: "气味是看不见的记忆",
      intro: [
        "喜欢香水，也喜欢用气味记住一段时光。某一天再闻到，就会想起当时的天气和心情。",
        "桌上总有几瓶轮着用，看当天想成为什么样的人。"
      ],
      tags: ["木质", "柑橘", "氛围感"], listTitle: "我的香水架"
    },
    {
      slug: "plush", name: "玩偶", en: "PLUSHIES", emoji: "🧸", color: "var(--yellow)", group: "生活",
      note: "柔软的收集癖", tagline: "看到可爱的就走不动路",
      intro: [
        "柔软的收集癖。看到可爱的玩偶就走不动路，床上和桌上总得留几个位置给它们。",
        "它们不干什么，但待在旁边就让人安心。"
      ],
      tags: ["收集", "治愈", "可爱"], listTitle: "玩偶收藏"
    },
    {
      slug: "bricks", name: "积木", en: "BRICKS", emoji: "🧱", color: "var(--mint)", group: "生活",
      note: "乐高、人仔、国产都拼", tagline: "拼的过程比成品更上头",
      intro: [
        "乐高、人仔、国产积木都拼。喜欢把一堆零件慢慢变成一个小世界的过程。",
        "拼的时候什么都不用想，时间会过得很快。"
      ],
      tags: ["乐高", "人仔", "国产积木"], listTitle: "拼过的积木"
    },
    {
      slug: "learning", name: "学习", en: "LEARNING", emoji: "📚", color: "var(--lilac)", group: "生活",
      note: "学点新东西就开心", tagline: "好奇心是第一生产力",
      intro: [
        "学点新东西就开心。高中时一个人自学心理学，就是这么开始的。",
        "没有特别强的功利心，只是觉得「原来是这样」的瞬间很快乐。"
      ],
      tags: ["心理学", "自学", "好奇心"], listTitle: "最近在学"
    },
    {
      slug: "reading", name: "看书", en: "READING", emoji: "📖", color: "var(--yellow)", group: "生活", refined: true,
      note: "闲书和专业书都读", tagline: "在别人的文字里想自己",
      intro: [
        "闲书和专业书都读。心理学相关的书会读得慢一点，闲书则看心情。",
        "买书的速度总是快过读书的速度，正在努力追平。"
      ],
      tags: ["心理学", "闲书", "书单"], listTitle: "在读与想读的书"
    },
    {
      slug: "matcha", name: "抹茶", en: "MATCHA", emoji: "🍵", color: "var(--mint)", group: "生活",
      note: "抹茶控，绿色让人平静", tagline: "一天一杯是刚需",
      intro: [
        "抹茶控。喜欢那种微苦回甘的味道，也喜欢绿色带来的平静感。",
        "抹茶拿铁、纯抹茶、抹茶甜品都行，一天一杯是刚需。"
      ],
      tags: ["抹茶拿铁", "纯抹茶", "甜品"], listTitle: "抹茶地图"
    },
    {
      slug: "ramen", name: "拉面", en: "RAMEN", emoji: "🍜", color: "var(--coral)", group: "生活",
      note: "汤底和面都要认真", tagline: "拉面永远的神",
      intro: [
        "拉面爱好者。汤底、面条、叉烧、溏心蛋，每一样都值得认真对待。",
        "心情不好的时候，一碗热拉面能解决很多问题。"
      ],
      tags: ["豚骨", "味噌", "蘸面"], listTitle: "拉面地图"
    },
    {
      slug: "music", name: "音乐", en: "MUSIC", emoji: "🎵", color: "var(--pink)", group: "玩乐", refined: true,
      note: "耳机基本不摘", tagline: "写东西的时候必须有 BGM",
      intro: [
        "耳机基本不摘。写东西、剪视频、走路、发呆的时候，都需要一点背景音乐。",
        "听得很杂，华语、欧美、器乐、Lo-fi 都会轮着来，看当下的心情。"
      ],
      tags: ["耳机常驻", "歌单", "BGM"], listTitle: "循环播放的歌"
    },
    {
      slug: "movies", name: "电影", en: "MOVIES", emoji: "🎬", color: "var(--blue)", group: "玩乐",
      note: "在别人的故事里想自己", tagline: "两小时过完另一种人生",
      intro: [
        "喜欢看电影，在别人的故事里想自己的事。",
        "不挑类型，只要故事真诚、画面有想法，就能看得很投入。"
      ],
      tags: ["片单", "剧情", "氛围"], listTitle: "看过的电影"
    },
    {
      slug: "motorbike", name: "摩旅", en: "MOTO TRIP", emoji: "🛵", color: "var(--orange)", group: "玩乐",
      note: "一个人，一辆车，一条路", tagline: "风很大，但很自由",
      intro: [
        "一个人，一辆车，一条路。摩旅是我想象中最自由的旅行方式。",
        "风很大，路很长，但那种「正在路上」的感觉，很难被别的东西替代。"
      ],
      tags: ["solotrip", "公路", "自由"], listTitle: "骑行路线"
    }
  ],

  /* ---------- 旅行页（hobbies/travel.html 专用数据） ---------- */
  travel: {
    intro: "去过 19 个国家，走过四个大洲。比起打卡，我更喜欢在地图上随便点一个没听过的名字，先想象它的样子，再决定要不要去看看。",
    visited: [
      { code: "CN", name: "中国", en: "China", continent: "亚洲", lat: 35, lon: 103.5 },
      { code: "CA", name: "加拿大", en: "Canada", continent: "北美洲", lat: 56, lon: -106 },
      { code: "AU", name: "澳大利亚", en: "Australia", continent: "大洋洲", lat: -25, lon: 134 },
      { code: "MY", name: "马来西亚", en: "Malaysia", continent: "亚洲", lat: 3.8, lon: 109.5 },
      { code: "ID", name: "印度尼西亚", en: "Indonesia", continent: "亚洲", lat: -1.5, lon: 118 },
      { code: "VN", name: "越南", en: "Vietnam", continent: "亚洲", lat: 16.5, lon: 107.5 },
      { code: "SG", name: "新加坡", en: "Singapore", continent: "亚洲", lat: 1.35, lon: 103.8 },
      { code: "TH", name: "泰国", en: "Thailand", continent: "亚洲", lat: 15.5, lon: 101 },
      { code: "JP", name: "日本", en: "Japan", continent: "亚洲", lat: 36.5, lon: 138.5 },
      { code: "KR", name: "韩国", en: "South Korea", continent: "亚洲", lat: 36.5, lon: 127.8 },
      { code: "CH", name: "瑞士", en: "Switzerland", continent: "欧洲", lat: 46.8, lon: 8.2 },
      { code: "IT", name: "意大利", en: "Italy", continent: "欧洲", lat: 42.5, lon: 12.5 },
      { code: "AT", name: "奥地利", en: "Austria", continent: "欧洲", lat: 47.5, lon: 14.5 },
      { code: "FR", name: "法国", en: "France", continent: "欧洲", lat: 46.5, lon: 2.5 },
      { code: "DE", name: "德国", en: "Germany", continent: "欧洲", lat: 51, lon: 10.5 },
      { code: "BE", name: "比利时", en: "Belgium", continent: "欧洲", lat: 50.6, lon: 4.5 },
      { code: "NL", name: "荷兰", en: "Netherlands", continent: "欧洲", lat: 52.2, lon: 5.6 },
      { code: "MV", name: "马尔代夫", en: "Maldives", continent: "亚洲", lat: 3.2, lon: 73.2 },
      { code: "LK", name: "斯里兰卡", en: "Sri Lanka", continent: "亚洲", lat: 7.8, lon: 80.7 }
    ],
    wishlist: [
      {
        id: "nordics", name: "北欧四国", en: "Nordics", emoji: "❄️", continent: "欧洲",
        lat: 62.5, lon: 16, reason: "从小就非常喜欢雪。",
        places: ["挪威", "瑞典", "芬兰", "丹麦"]
      },
      {
        id: "loop", name: "欧亚非大环线", en: "Eurasia–Africa Loop", emoji: "🧭", continent: "跨洲",
        lat: 40, lon: 53, reason: "想沿着大陆一路走下去，把欧亚非连成一条线。",
        route: [[40, 116], [43, 77], [41, 29], [42, 12], [30, 31], [-1, 37], [-34, 18]]
      },
      {
        id: "africa", name: "非洲", en: "Africa", emoji: "🦁", continent: "非洲",
        lat: 2, lon: 21, reason: "还没踏足过的大陆，想亲眼看看。"
      }
    ],
    quote: {
      kicker: "我的地图癖",
      title: "没事就打开地图，看看世界的样貌",
      paragraphs: [
        "我有个在别人看来可能有点无趣的喜好：没事就打开地图，看看世界的样貌。随便找一个从来没听过、没去过的地方，先从地图的视角看看它的样子——海岸线、山脉、街道的名字——先想象那里的人、天气和傍晚，然后再去搜索、去探索。",
        "世界小到一块屏幕就能装下，又大到穷尽一生也走不完。还有那么多人类未曾踏足的区域——每次想到这一点，都会觉得既渺小，又震撼。"
      ],
      sign: "— Anvirnxy"
    }
  },

  /* ---------- 精装爱好页：游戏 / 看书 / 音乐（内容待补，结构已就位） ---------- */
  gaming: {
    intro: "游戏时长 5w+ 小时，基本涵盖了所有 3A 佳作，比较流行的手游也基本都玩过。对我来说，游戏不只是消遣，也是体验另一种人生和故事的方式。",
    hours: 50000,
    consoleTotal: "60+",
    status: "这几年游戏玩得少了，偶尔出了好的大作会玩一玩；手游已经开始《金铲铲之战》养老了。",
    /* 游戏 DNA（0-100） */
    dna: [
      { name: "开放世界", value: 92, color: "var(--blue)" },
      { name: "角色扮演", value: 88, color: "var(--coral)" },
      { name: "FPS", value: 78, color: "var(--mint)" },
      { name: "3A 大作", value: 96, color: "var(--lilac)" }
    ],
    /* 最推荐的一部 */
    favorite: { title: "女神异闻录5", emoji: "🃏", color: "var(--coral)", note: "如果只能推荐一部游戏，就是它。" },
    /* 按平台分组的游戏清单 */
    platforms: [
      {
        id: "console", name: "主机端", emoji: "🎮",
        games: [
          { title: "刺客信条·影", emoji: "🥷", color: "var(--coral)", genre: "动作冒险", cover: "ac-shadows.jpg" },
          { title: "刺客信条·维京", emoji: "🪓", color: "var(--blue)", genre: "动作冒险", cover: "ac-valhalla.jpg" },
          { title: "黑神话·悟空", emoji: "🐒", color: "var(--yellow)", genre: "动作角色扮演", cover: "black-myth-wukong.jpg" },
          { title: "最后生还者2", emoji: "🍄", color: "var(--mint)", genre: "动作冒险", cover: "tlou2.jpg" },
          { title: "看门狗3·军团", emoji: "💻", color: "var(--lilac)", genre: "开放世界", cover: "watch-dogs-legion.jpg" },
          { title: "Far Cry 6", emoji: "🏝️", color: "var(--orange)", genre: "第一人称射击", cover: "far-cry-6.jpg" },
          { title: "赛博朋克2077", emoji: "🌆", color: "var(--pink)", genre: "开放世界", cover: "cyberpunk-2077.jpg" },
          { title: "孤山独影", emoji: "⛰️", color: "var(--mint)", genre: "", cover: "gushan-duying.jpg" },
          { title: "逃出生天", emoji: "🏃", color: "var(--blue)", genre: "双人合作", cover: "a-way-out.jpg" },
          { title: "双人成行", emoji: "👫", color: "var(--coral)", genre: "双人合作", cover: "it-takes-two.jpg" },
          { title: "刺客信条·奥德赛", emoji: "🏛️", color: "var(--yellow)", genre: "动作冒险", cover: "ac-odyssey.jpg" },
          { title: "对马岛之魂 导演剪辑版", emoji: "🎌", color: "var(--coral)", genre: "动作冒险", cover: "ghost-of-tsushima.jpg" },
          { title: "GTA5", emoji: "🚗", color: "var(--mint)", genre: "开放世界", note: "2w+ 小时", cover: "gta5.jpg" },
          { title: "如龙9·夏威夷", emoji: "🌺", color: "var(--orange)", genre: "动作冒险", cover: "yakuza-hawaii.jpg" },
          { title: "刺客信条 兄弟会", emoji: "🗡️", color: "var(--lilac)", genre: "动作冒险", cover: "ac-brotherhood.jpg" },
          { title: "刺客信条 3", emoji: "🪶", color: "var(--blue)", genre: "动作冒险", cover: "ac3.jpg" },
          { title: "刺客信条 4", emoji: "🏴‍☠️", color: "var(--mint)", genre: "动作冒险", cover: "ac4.jpg" },
          { title: "刺客信条 2", emoji: "🗡️", color: "var(--coral)", genre: "动作冒险", cover: "ac2.jpg" },
          { title: "最终幻想16", emoji: "🔥", color: "var(--lilac)", genre: "动作角色扮演", cover: "ff16.jpg" },
          { title: "女神异闻录4 P4", emoji: "🃏", color: "var(--yellow)", genre: "角色扮演", cover: "persona4.jpg" }
        ]
      },
      { id: "pc", name: "PC 端", emoji: "💻", games: [] },
      {
        id: "mobile", name: "手游", emoji: "📱",
        games: [
          { title: "金铲铲之战", emoji: "♟️", color: "var(--blue)", genre: "自走棋", note: "养老中", cover: "jinchanchan.jpg" }
        ]
      }
    ]
  },
  reading: {
    intro: "闲书和专业书都读。心理学相关的书会读得慢一点，闲书则看心情。买书的速度总是快过读书的速度，正在努力追平。",
    /* 顶部统计数字（优先使用这里；没有时按 books 自动计算） */
    stats: { done: "200+", reading: "22", wish: "500+" },
    /* 微信读书主页（截图放 assets/img/reading/ 下） */
    weread: {
      name: "Xareox",
      badge: "资深会员",
      image: "assets/img/reading/weread-02.jpg",
      stats: [
        { num: "1050 时 15 分", label: "阅读时长" },
        { num: "2.2 万", label: "收到的赞" },
        { num: "321", label: "关注我" }
      ]
    },
    /* 书架：[{ title, author, emoji, color, status: "done" | "reading" | "wish", note }] */
    books: [
      { title: "夜晚的潜水艇", author: "陈春成", emoji: "🌊", color: "var(--blue)", status: "reading", note: "读到 62% · 5 月开始读。陈春成的短篇小说集，像在夜里潜进另一个世界。" },
      { title: "艾略特诗选：《荒原》及其他", author: "T.S. 艾略特", emoji: "🌾", color: "var(--lilac)", status: "reading", note: "读到 41% · 5 月开始读。" },
      { title: "与瓦尔泽一起散步", author: "卡尔·塞利希", emoji: "🚶", color: "var(--mint)", status: "reading", note: "读到 9% · 5 月开始读。" },
      { title: "空洞的心：成瘾的真相与疗愈", author: "加博尔·马泰", emoji: "🕳️", color: "var(--coral)", status: "reading", note: "读到 42% · 4 月开始读。" },
      { title: "100 个小众职业故事集", author: "", emoji: "🧑‍🔧", color: "var(--orange)", status: "reading", note: "读到 2% · 3 月开始读。" },
      { title: "有一年", author: "天然", emoji: "🎨", color: "var(--yellow)", status: "reading", note: "5 月开始读。《生活蒙太奇》作者的插画作品集。" },
      { title: "识人九段", author: "", emoji: "👀", color: "var(--pink)", status: "reading", note: "最近刚开始读。" }
    ],
    /* 已读完书籍（从微信读书截图整理） */
    finishedBooks: [
      { title: "置身事内：中国政府与经济发展", author: "兰小欢", status: "done" },
      { title: "忧郁的热带", author: "克洛德·列维-斯特劳斯", status: "done" },
      { title: "时代的精神状况", author: "卡尔·雅斯贝尔斯", status: "done" },
      { title: "事件", author: "斯拉沃热·齐泽克", status: "done" },
      { title: "消费社会", author: "让·鲍德里亚", status: "done" },
      { title: "新教伦理与资本主义精神", author: "马克斯·韦伯", status: "done" },
      { title: "伦理学", author: "巴鲁赫·斯宾诺莎", status: "done" },
      { title: "人类简史：从动物到上帝", author: "尤瓦尔·赫拉利", status: "done" },
      { title: "存在主义是一种人道主义", author: "让-保罗·萨特", status: "done" },
      { title: "禅与心理分析", author: "铃木大拙", status: "done" },
      { title: "乡土中国", author: "费孝通", status: "done" },
      { title: "工作、消费主义和新穷人", author: "齐格蒙特·鲍曼", status: "done" },
      { title: "论友爱", author: "吉奥乔·阿甘本", status: "done" },
      { title: "裸体", author: "吉奥乔·阿甘本", status: "done" },
      { title: "当我们不再理解世界", author: "本哈明·拉巴图特", status: "done" },
      { title: "叔本华的治疗", author: "欧文·亚隆", status: "done" },
      { title: "诊疗椅上的谎言", author: "欧文·亚隆", status: "done" },
      { title: "逃避自由", author: "埃里希·弗洛姆", status: "done" },
      { title: "五号屠宰场", author: "库尔特·冯内古特", status: "done" },
      { title: "蛤蟆先生去看心理医生", author: "罗伯特·戴博德", status: "done" },
      { title: "平面国", author: "埃德温·A·艾勃特", status: "done" },
      { title: "福格行为模型", author: "B.J. 福格", status: "done" },
      { title: "爱的多重奏", author: "阿兰·巴迪欧", status: "done" },
      { title: "我们", author: "叶甫盖尼·扎米亚京", status: "done" },
      { title: "后现代精神分析：拉康研究", author: "王国芳", status: "done" },
      { title: "路易·波拿巴的雾月十八日", author: "卡尔·马克思", status: "done" },
      { title: "存在主义咖啡馆", author: "莎拉·贝克韦尔", status: "done" },
      { title: "娱乐至死", author: "尼尔·波兹曼", status: "done" },
      { title: "自然辩证法", author: "弗里德里希·恩格斯", status: "done" },
      { title: "小逻辑", author: "黑格尔", status: "done" },
      { title: "苏格拉底之死", author: "柏拉图", status: "done" },
      { title: "禅与摩托车维修艺术", author: "罗伯特·M.波西格", status: "done" },
      { title: "单向度的人", author: "赫伯特·马尔库塞", status: "done" },
      { title: "生活蒙太奇", author: "天然", status: "done" },
      { title: "德米安：彷徨少年时", author: "赫尔曼·黑塞", status: "done" },
      { title: "在轮下", author: "赫尔曼·黑塞", status: "done" },
      { title: "声音与现象", author: "雅克·德里达", status: "done" },
      { title: "悉达多", author: "赫尔曼·黑塞", status: "done" },
      { title: "论再生产", author: "路易·阿尔都塞", status: "done" },
      { title: "在绝望之巅", author: "E.M.齐奥朗", status: "done" },
      { title: "斐德若篇", author: "柏拉图", status: "done" },
      { title: "娱乐何为", author: "韩炳哲", status: "done" },
      { title: "透明社会", author: "韩炳哲", status: "done" },
      { title: "爱欲之死", author: "韩炳哲", status: "done" },
      { title: "政治哲学", author: "乔纳森·沃尔夫", status: "done" },
      { title: "无聊的哲学", author: "拉斯·史文德森", status: "done" },
      { title: "刘擎西方现代思想讲义", author: "刘擎", status: "done" },
      { title: "变形记", author: "弗兰茨·卡夫卡", status: "done" },
      { title: "单向街", author: "瓦尔特·本雅明", status: "done" },
      { title: "生命之书", author: "克里希那穆提", status: "done" },
      { title: "枪炮、病菌与钢铁", author: "贾雷德·戴蒙德", status: "done" },
      { title: "房思琪的初恋乐园", author: "林奕含", status: "done" },
      { title: "我们时代的神经症人格", author: "卡伦·霍妮", status: "done" },
      { title: "心灵、自我与社会", author: "乔治·赫伯特·米德", status: "done" },
      { title: "占有还是存在", author: "埃里希·弗洛姆", status: "done" },
      { title: "牛津通识读本：福柯", author: "加里·古廷", status: "done" },
      { title: "爱的艺术", author: "埃里希·弗洛姆", status: "done" },
      { title: "梦的解析", author: "西格蒙德·弗洛伊德", status: "done" },
      { title: "牛津通识读本：哈贝马斯", author: "詹姆斯·戈登·芬利森", status: "done" },
      { title: "伊豆的舞女", author: "川端康成", status: "done" },
      { title: "雪国", author: "川端康成", status: "done" },
      { title: "白夜", author: "陀思妥耶夫斯基", status: "done" },
      { title: "组织部来了个年轻人", author: "王蒙", status: "done" },
      { title: "不消费主义者生存手册", author: "", status: "done" },
      { title: "我会和你一起远走高飞", author: "", status: "done" },
      { title: "婚姻心理学", author: "卡伦·霍妮", status: "done" },
      { title: "把时间当作朋友", author: "李笑来", status: "done" },
      { title: "斯坦福大学创业成长课", author: "李笑来", status: "done" },
      { title: "认知觉醒", author: "周岭", status: "done" },
      { title: "贪婪的多巴胺", author: "丹尼尔·Z.利伯曼 / 迈克尔·E.朗", status: "done" },
      { title: "活着", author: "余华", status: "done" },
      { title: "被讨厌的勇气", author: "岸见一郎 / 古贺史健", status: "done" },
      { title: "法治的细节", author: "罗翔", status: "done" },
      { title: "原则", author: "瑞·达利欧", status: "done" },
      { title: "你经历了什么？", author: "布鲁斯·D.佩里 / 奥普拉·温弗瑞", status: "done" },
      { title: "窗边的小豆豆", author: "黑柳彻子", status: "done" },
      { title: "阿勒泰的角落", author: "李娟", status: "done" },
      { title: "镜子、父亲、女人与疯子", author: "", status: "done" },
      { title: "黑羊", author: "奥古斯托·蒙特罗索", status: "done" },
      { title: "可能性的艺术", author: "刘瑜", status: "done" },
      { title: "我们内心的冲突", author: "卡伦·霍妮", status: "done" },
      { title: "褶子", author: "吉尔·德勒兹", status: "done" },
      { title: "善恶的彼岸", author: "弗里德里希·尼采", status: "done" },
      { title: "飞鸟集", author: "泰戈尔", status: "done" },
      { title: "人呐", author: "莫言", status: "done" },
      { title: "为什么你总是看错人", author: "果理", status: "done" },
      { title: "战斗细胞", author: "菲利普·德特默", status: "done" },
      { title: "真想让我爱的人读这本书", author: "菲利帕·佩里", status: "done" },
      { title: "撒哈拉的故事", author: "三毛", status: "done" },
      { title: "神话修辞术", author: "罗兰·巴特", status: "done" },
      { title: "瓦尔登湖", author: "亨利·戴维·梭罗", status: "done" },
      { title: "论人类不平等的起源和基础", author: "让-雅克·卢梭", status: "done" },
      { title: "时间简史", author: "史蒂芬·霍金", status: "done" },
      { title: "资本论", author: "卡尔·马克思", status: "done" },
      { title: "导读福柯", author: "米歇尔·福柯", status: "done" },
      { title: "人人都该懂的脑科学", author: "阿马尔·阿尔查拉比 等", status: "done" },
      { title: "我们为何无聊", author: "詹姆斯·丹克特 / 约翰·D.伊斯特伍德", status: "done" },
      { title: "微习惯", author: "斯蒂芬·盖斯", status: "done" },
      { title: "硅谷钢铁侠", author: "阿什利·万斯", status: "done" },
      { title: "窄门", author: "安德烈·纪德", status: "done" },
      { title: "危机和创伤中成长", author: "方新 主编", status: "done" }
    ],
    /* 根据现有阅读偏好推荐的想读书单 */
    wishBooks: [
      { title: "自卑与超越", author: "阿尔弗雷德·阿德勒", status: "wish", note: "你读了很多弗洛姆、霍妮和拉康，阿德勒是个很好的补充：从「自卑情结」和「追求优越」理解人。" },
      { title: "神经症与人的成长", author: "卡伦·霍妮", status: "wish", note: "和《我们时代的神经症人格》《我们内心的冲突》是一条线，可以继续往下读。" },
      { title: "荣格自传：回忆·梦·思考", author: "卡尔·古斯塔夫·荣格", status: "wish", note: "你对梦、精神分析和自我革新很感兴趣，荣格自己的叙述会比理论更鲜活。" },
      { title: "文明及其不满", author: "西格蒙德·弗洛伊德", status: "wish", note: "弗洛伊德关于文明、本能和孤独的短篇，很适合接着《梦的解析》读。" },
      { title: "当尼采哭泣", author: "欧文·亚隆", status: "wish", note: "你读过《叔本华的治疗》，同一作者把哲学与心理治疗写进小说，很适合你。" },
      { title: "妈妈及生命的意义", author: "欧文·亚隆", status: "wish", note: "亚隆关于存在、意义和治疗关系的小说，和你喜欢的心理 + 哲学组合很搭。" },
      { title: "身体从未忘记", author: "巴塞尔·范德考克", status: "wish", note: "你读过《你经历了什么？》《危机和创伤中成长》，这本可以更系统地理解创伤如何留在身体里。" },
      { title: "关系的重建", author: "阿米尔·莱文 / 蕾切尔·赫尔勒", status: "wish", note: "你关注亲密关系、依恋和人与人之间的理解，这本把依恋类型讲得很清楚。" },
      { title: "也许你该找个人聊聊", author: "洛莉·戈特利布", status: "wish", note: "心理治疗师自己去找治疗师，故事性很强，适合想了解心理咨询真实样子的你。" },
      { title: "给心理治疗师的礼物", author: "欧文·亚隆", status: "wish", note: "亚隆写给治疗师的信，关于倾听、关系、存在和意义，短但很有分量。" },
      { title: "局外人", author: "阿尔贝·加缪", status: "wish", note: "你读过存在主义相关的书，加缪是绕不开的一本，短但有后劲。" },
      { title: "西西弗神话", author: "阿尔贝·加缪", status: "wish", note: "关于荒诞、反抗和如何继续生活，和你最近的「旷野与平台期」很贴。" },
      { title: "查拉图斯特拉如是说", author: "弗里德里希·尼采", status: "wish", note: "你读过《善恶的彼岸》，可以继续往尼采的核心文本走。" },
      { title: "规训与惩罚", author: "米歇尔·福柯", status: "wish", note: "从《导读福柯》进入福柯，这本关于权力、身体与现代社会，很符合你的批判理论兴趣。" },
      { title: "疯癫与文明", author: "米歇尔·福柯", status: "wish", note: "理性、疯癫和社会如何定义「正常」，和心理学、社会学都能连起来。" },
      { title: "启蒙辩证法", author: "马克斯·霍克海默 / 西奥多·阿多诺", status: "wish", note: "你读过《单向度的人》《娱乐至死》，这本会是批判理论线上很硬的一本。" },
      { title: "机械复制时代的艺术作品", author: "瓦尔特·本雅明", status: "wish", note: "你读过《单向街》，这本继续聊艺术、技术和复制，和你的影像兴趣也有关。" },
      { title: "流动的现代性", author: "齐格蒙特·鲍曼", status: "wish", note: "接着《工作、消费主义和新穷人》读，理解我们为什么总在漂泊、不确定和匆忙里。" },
      { title: "倦怠社会", author: "韩炳哲", status: "wish", note: "你读过韩炳哲的《娱乐何为》《透明社会》《爱欲之死》，这本讨论绩效社会和自我剥削，很贴你现在的状态。" },
      { title: "社会性动物", author: "埃利奥特·阿伦森", status: "wish", note: "社会心理学的经典入门，解释人如何被群体、态度和关系影响。" },
      { title: "思考，快与慢", author: "丹尼尔·卡尼曼", status: "wish", note: "你对人的判断、行为和决策感兴趣，这本是必读。" },
      { title: "未来简史", author: "尤瓦尔·赫拉利", status: "wish", note: "接着《人类简史》读，继续看技术、意识和人类未来。" },
      { title: "许三观卖血记", author: "余华", status: "wish", note: "你读过《活着》，余华另一本很值得读，苦难里有很多黑色幽默。" },
      { title: "我与地坛", author: "史铁生", status: "wish", note: "关于命运、母亲、孤独和如何继续活着，文字很安静但很有力量。" },
      { title: "挪威的森林", author: "村上春树", status: "wish", note: "孤独、关系、失落和青春，和你读的日本文学气质很接近。" },
      { title: "金阁寺", author: "三岛由纪夫", status: "wish", note: "美、执念和自我毁灭，三岛最凝练的一部。" },
      { title: "古都", author: "川端康成", status: "wish", note: "你读过《雪国》《伊豆的舞女》，可以继续川端的唯美与孤独。" },
      { title: "罪与罚", author: "陀思妥耶夫斯基", status: "wish", note: "你读过《白夜》，可以进入陀翁更深层的道德、罪恶与救赎。" }
    ]
  },
  music: {
    intro: "听歌品味很杂：说唱、摇滚、纯音乐、各国流行都爱听。写东西、剪视频、走路、发呆的时候，耳机基本不摘。快往下翻翻，找找有没有你也喜欢的歌，碰到同款可以直接点开听。",
    note: "60 首歌按心情分成了四组，也可以直接看全部。上方随机播放，下面点任意一首。",
    /* 心情歌单：tracks 为空时自动使用内置生成式试听 */
    moods: [
      {
        id: "focus", name: "写东西", emoji: "✍️", color: "var(--lilac)",
        description: "安静、稳定、不抢注意力，适合长时间写字和剪视频。",
        chords: [[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67],[60,64,67,71],[57,60,64,67]],
        trackIds: ["t05","t31","t32","t36","t37","t38","t41","t47","t26","t21","t22","t28","t30","t17","t15","t13"]
      },
      {
        id: "walk", name: "走路", emoji: "🚶", color: "var(--coral)",
        description: "轻快一点，像城市散步时的脚步。",
        chords: [[60,64,67],[67,71,74],[57,60,64],[53,57,60],[60,64,67],[55,59,62]],
        trackIds: ["t01","t04","t10","t11","t12","t14","t18","t23","t24","t25","t29","t33","t34","t35","t40","t43","t49","t55","t56","t57","t59"]
      },
      {
        id: "drift", name: "发呆", emoji: "☁️", color: "var(--blue)",
        description: "松散、漂浮，适合什么都不做。",
        chords: [[57,60,64,71],[53,57,60,64],[48,55,59,64],[55,59,62,67],[57,60,64,71],[53,57,60,64]],
        trackIds: ["t03","t06","t07","t16","t42","t45","t46","t51","t52","t53","t54","t60"]
      },
      {
        id: "night", name: "深夜", emoji: "🌙", color: "var(--mint)",
        description: "低亮度、慢速度，留给不想说话的时候。",
        chords: [[50,57,60,65],[46,53,57,62],[53,57,60,65],[48,55,60,64],[50,57,60,65],[46,53,57,62]],
        trackIds: ["t02","t08","t09","t19","t20","t27","t39","t44","t48","t50","t58"]
      }
    ],
    tracks: [
      { id: "t01", title: "Midsummer Madness", artist: "88rising / Higher Brothers / Rich Brian", src: "assets/audio/88rising,Higher Brothers,Rich Brian - Midsummer Madness (1).mp3" },
      { id: "t02", title: "BABY SONG（國）", artist: "陈奕迅", src: "assets/audio/陈奕迅 - BABY SONG (國).mp3" },
      { id: "t03", title: "野草", artist: "椿乐队", src: "assets/audio/椿乐队 - 野草.flac" },
      { id: "t04", title: "Don't Break My Heart", artist: "黑豹乐队", src: "assets/audio/黑豹乐队 - Don't Break My Heart.mp3" },
      { id: "t05", title: "Familiar Arms", artist: "横山克", src: "assets/audio/横山克 - Familiar Arms.mp3" },
      { id: "t06", title: "我会说出我需要的", artist: "火火带你去流浪", src: "assets/audio/火火带你去流浪 - 我会说出我需要的.flac" },
      { id: "t07", title: "牙疼小曲", artist: "火火带你去流浪", src: "assets/audio/火火带你去流浪 - 牙疼小曲.flac" },
      { id: "t08", title: "出现又离开（Live）", artist: "梁博", src: "assets/audio/梁博 - 出现又离开 (Live).mp3" },
      { id: "t09", title: "刻在我心底的名字", artist: "卢广仲", src: "assets/audio/卢广仲 - 刻在我心底的名字.mp3" },
      { id: "t10", title: "Chrome Heart", artist: "那奇沃夫 / 帕特龙 / Prodby玉", src: "assets/audio/那奇沃夫,帕特龙,Prodby玉 - Chrome Heart.mp3" },
      { id: "t11", title: "CHEKI", artist: "那奇沃夫 / Prodby玉", src: "assets/audio/那奇沃夫,Prodby玉 - CHEKI.mp3" },
      { id: "t12", title: "苏州河", artist: "南青乐队", src: "assets/audio/南青乐队 - 苏州河.mp3" },
      { id: "t13", title: "再谈记忆", artist: "盘尼西林", src: "assets/audio/盘尼西林 - 再谈记忆.mp3" },
      { id: "t14", title: "一场游戏一场梦", artist: "齐秦", src: "assets/audio/齐秦 - 一场游戏一场梦.mp3" },
      { id: "t15", title: "你的城市", artist: "声音玩具", src: "assets/audio/声音玩具 - 你的城市.mp3" },
      { id: "t16", title: "结婚记", artist: "水仙斗活佛", src: "assets/audio/水仙斗活佛 - 结婚记.mp3" },
      { id: "t17", title: "海鸥", artist: "逃跑计划", src: "assets/audio/逃跑计划 - 海鸥.mp3" },
      { id: "t18", title: "再见，再见", artist: "逃跑计划", src: "assets/audio/逃跑计划 - 再见,再见.mp3" },
      { id: "t19", title: "爱我还是他", artist: "陶喆", src: "assets/audio/陶喆 - 爱我还是他.mp3" },
      { id: "t20", title: "蝴蝶", artist: "陶喆", src: "assets/audio/陶喆 - 蝴蝶.mp3" },
      { id: "t21", title: "寂寞的季节", artist: "陶喆", src: "assets/audio/陶喆 - 寂寞的季节.mp3" },
      { id: "t22", title: "Angel", artist: "陶喆", src: "assets/audio/陶喆 - Angel.mp3" },
      { id: "t23", title: "杀死那个石家庄人", artist: "万能青年旅店", src: "assets/audio/万能青年旅店 - 杀死那个石家庄人.mp3" },
      { id: "t24", title: "没有理想的人不伤心", artist: "新裤子", src: "assets/audio/新裤子 - 没有理想的人不伤心.mp3" },
      { id: "t25", title: "了不起", artist: "新秀", src: "assets/audio/新秀 - 了不起.mp3" },
      { id: "t26", title: "Don't Look Back In Anger", artist: "羊毛とおはな", src: "assets/audio/羊毛とおはな - Don't Look Back In Anger.mp3" },
      { id: "t27", title: "空白格（Live）", artist: "杨宗纬", src: "assets/audio/杨宗纬 - 空白格 (Live).mp3" },
      { id: "t28", title: "小宇", artist: "张震岳", src: "assets/audio/张震岳 - 小宇.mp3" },
      { id: "t29", title: "思念是一种病", artist: "张震岳 / 蔡健雅", src: "assets/audio/张震岳,蔡健雅 - 思念是一种病.mp3" },
      { id: "t30", title: "程艾影", artist: "赵雷", src: "assets/audio/赵雷 - 程艾影.mp3" },
      { id: "t31", title: "Outer Wilds", artist: "Andrew Prahlow", src: "assets/audio/Andrew Prahlow - Outer Wilds.mp3" },
      { id: "t32", title: "Timber Hearth", artist: "Andrew Prahlow", src: "assets/audio/Andrew Prahlow - Timber Hearth.mp3" },
      { id: "t33", title: "Doja", artist: "Central Cee", src: "assets/audio/Central Cee - Doja.mp3" },
      { id: "t34", title: "Obsessed With You", artist: "Central Cee", src: "assets/audio/Central Cee - Obsessed With You.mp3" },
      { id: "t35", title: "正当生意", artist: "CHILLSENONE", src: "assets/audio/CHILLSENONE - 正当生意.mp3" },
      { id: "t36", title: "I Believe（Version 1）", artist: "Dan Romer", src: "assets/audio/Dan Romer - I Believe (1).mp3" },
      { id: "t37", title: "I Believe", artist: "Dan Romer", src: "assets/audio/Dan Romer - I Believe.mp3" },
      { id: "t38", title: "Woven Song (Soft Sounds)", artist: "Dhe Perissann", src: "assets/audio/Dhe Perissann - Woven Song (Soft Sounds).mp3" },
      { id: "t39", title: "Elliot's Song", artist: "Dominic Fike", src: "assets/audio/Dominic Fike - Elliot's Song.mp3" },
      { id: "t40", title: "Chicago Freestyle", artist: "Drake / GIVĒON", src: "assets/audio/Drake,GIVĒON - Chicago Freestyle.mp3" },
      { id: "t41", title: "Eternity Theme", artist: "Eleni Karaindrou", src: "assets/audio/Eleni Karaindrou - Eternity And A Day3. Eternity Theme.mp3" },
      { id: "t42", title: "Stand By Me", artist: "Florence + The Machine", src: "assets/audio/Florence + The Machine - Stand By Me.mp3" },
      { id: "t43", title: "颜色", artist: "Gareth.T", src: "assets/audio/Gareth.T - 颜色.mp3" },
      { id: "t44", title: "HEARTBREAK ANNIVERSARY", artist: "GIVĒON", src: "assets/audio/GIVĒON - HEARTBREAK ANNIVERSARY.mp3" },
      { id: "t45", title: "Airplane Mode", artist: "Hayd", src: "assets/audio/Hayd - Airplane Mode.mp3" },
      { id: "t46", title: "Head In The Clouds", artist: "Hayd", src: "assets/audio/Hayd - Head In The Clouds.mp3" },
      { id: "t47", title: "april", artist: "hideyuki hashimoto", src: "assets/audio/hideyuki hashimoto - april.mp3" },
      { id: "t48", title: "Wrong", artist: "Luh Kel", src: "assets/audio/Luh Kel - Wrong.mp3" },
      { id: "t49", title: "My Back", artist: "mac ova seas", src: "assets/audio/mac ova seas - My Back.mp3" },
      { id: "t50", title: "So Sick (Acoustic)", artist: "Ne-Yo", src: "assets/audio/Ne-Yo - So Sick (Acoustic).mp3" },
      { id: "t51", title: "you don't care", artist: "ohsobrkn", src: "assets/audio/ohsobrkn - you don't care.mp3" },
      { id: "t52", title: "Black Sheep", artist: "OmenXIII", src: "assets/audio/OmenXIII - Black Sheep.mp3" },
      { id: "t53", title: "City Of Stars", artist: "Ryan Gosling / Emma Stone", src: "assets/audio/Ryan Gosling,Emma Stone - City Of Stars (From La La Land Soundtrack).mp3" },
      { id: "t54", title: "Let It Be (Remastered)", artist: "The Beatles", src: "assets/audio/The Beatles - Let It Be (Remastered).mp3" },
      { id: "t55", title: "过渡期", artist: "Top Barry / 小宇-宋念宇", src: "assets/audio/Top Barry,小宇-宋念宇 - 过渡期.mp3" },
      { id: "t56", title: "一半一半", artist: "Top Barry / INDEcompany", src: "assets/audio/Top Barry,INDEcompany - 一半一半.mp3" },
      { id: "t57", title: "FE!N", artist: "Travis Scott / Playboi Carti", src: "assets/audio/Travis Scott,Playboi Carti - FE!N.mp3" },
      { id: "t58", title: "Love Sick", artist: "Trippie Redd", src: "assets/audio/Trippie Redd - Love Sick.mp3" },
      { id: "t59", title: "Talat Phlu", artist: "ใจเทพ ร่าเริงใจ", src: "assets/audio/ใจเทพ ร่าเริงใจ - Talat Phlu (เพลงประกอบภาพยนตร์ หลานม่า).mp3" },
      { id: "t60", title: "Quiet Room", artist: "최인희 / 오혜주", src: "assets/audio/최인희,오혜주 - Quiet Room.mp3" }
    ]
  },
  fortunes: [
    { emoji: "🍀", tag: "今日好运", text: "今天适合把搁置很久的小念头翻出来做掉。" },
    { emoji: "☕", tag: "今日提示", text: "先喝口水，再继续。你比想象中更接近答案。" },
    { emoji: "✨", tag: "今日灵感", text: "把两个毫不相关的东西放一起，也许就是新东西。" },
    { emoji: "🐢", tag: "今日节奏", text: "慢一点。完成比完美重要，真的。" },
    { emoji: "🎈", tag: "今日心情", text: "允许自己浪费时间在喜欢的事情上。" },
    { emoji: "🌙", tag: "今日叮嘱", text: "今晚早点睡，明天的你会感谢现在的你。" },
    { emoji: "🚀", tag: "今日行动", text: "先做五分钟。开始了就赢了一半。" },
    { emoji: "🧩", tag: "今日小确幸", text: "去翻翻旧相册，会找到一点被忘记的快乐。" }
  ],

  /* ---------- 留言板初始数据 ---------- */
  guestbookSeed: [
    { name: "路过的猫", text: "网站好可爱！打虫子小游戏我玩了三局 🐛", time: "刚刚" },
    { name: "阿树", text: "从《自我之间》找过来的，原来你还有个人网站！", time: "昨天" }
  ]
};
