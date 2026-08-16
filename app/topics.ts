export type Topic = {
  id: string;
  title: string;
  cn: string;
  keywords: string[];
};

export type TopicGroup = {
  id: string;
  number: string;
  title: string;
  cn: string;
  note: string;
  topics: Topic[];
};

export const topicGroups: TopicGroup[] = [
  { id: "growth", number: "01", title: "Personal Growth", cn: "个人与成长", note: "认识自己，也学会讨论个人选择背后的社会因素。", topics: [
    { id: "personality", title: "Personality", cn: "性格与优缺点", keywords: ["personality traits", "introversion", "self-awareness"] },
    { id: "habits", title: "Habits", cn: "习惯与自律", keywords: ["daily routine", "self-discipline", "behaviour change"] },
    { id: "goals", title: "Goals", cn: "目标与动力", keywords: ["motivation", "long-term goals", "personal development"] },
    { id: "success", title: "Success", cn: "成功、失败与竞争", keywords: ["achievement", "failure", "competition"] },
  ]},
  { id: "daily-life", number: "02", title: "Daily Life", cn: "日常生活", note: "从熟悉经历出发，训练自然、具体的个人表达。", topics: [
    { id: "routines", title: "Daily Routines", cn: "工作日与周末", keywords: ["weekday routine", "weekends", "productivity"] },
    { id: "time", title: "Time Management", cn: "忙碌、拖延与准时", keywords: ["punctuality", "procrastination", "efficiency"] },
    { id: "sleep", title: "Sleep & Rest", cn: "睡眠、午休与放松", keywords: ["sleep quality", "late nights", "relaxation"] },
    { id: "possessions", title: "Possessions", cn: "物品、收藏与礼物", keywords: ["valuable objects", "collections", "gift-giving"] },
  ]},
  { id: "relationships", number: "03", title: "Relationships", cn: "家庭与人际关系", note: "谈论人与人的连接、责任、边界和代际变化。", topics: [
    { id: "family", title: "Family", cn: "家庭成员与责任", keywords: ["family bonds", "household roles", "quality time"] },
    { id: "friendship", title: "Friendship", cn: "友谊与社交", keywords: ["close friends", "trust", "online friendship"] },
    { id: "neighbours", title: "Neighbours", cn: "邻里与社区互助", keywords: ["neighbourhood", "community support", "privacy"] },
    { id: "generations", title: "Generations", cn: "代沟与老龄化", keywords: ["generation gap", "older people", "shared responsibility"] },
  ]},
  { id: "home", number: "04", title: "Home & Community", cn: "住房与社区", note: "连接个人居住体验与城市公共空间的讨论。", topics: [
    { id: "accommodation", title: "Accommodation", cn: "公寓、住宅与租房", keywords: ["renting", "home ownership", "living space"] },
    { id: "hometown", title: "Hometown", cn: "家乡与地方变化", keywords: ["local identity", "urban change", "population movement"] },
    { id: "facilities", title: "Community Facilities", cn: "社区公共设施", keywords: ["libraries", "parks", "sports centres"] },
    { id: "public-spaces", title: "Public Spaces", cn: "公共空间与城市生活", keywords: ["public squares", "pedestrian areas", "inclusive design"] },
  ]},
  { id: "leisure", number: "05", title: "Leisure & Entertainment", cn: "兴趣与休闲", note: "练习描述喜好，并分析娱乐方式对个人和社会的影响。", topics: [
    { id: "hobbies", title: "Hobbies", cn: "爱好与兴趣培养", keywords: ["free time", "creative hobbies", "commercialisation"] },
    { id: "reading", title: "Reading", cn: "纸质书、电子书与阅读习惯", keywords: ["reading habits", "e-books", "children's literacy"] },
    { id: "music-film", title: "Music & Film", cn: "音乐、电影与流媒体", keywords: ["live music", "cinema", "streaming services"] },
    { id: "games", title: "Games", cn: "电子游戏与传统游戏", keywords: ["video games", "board games", "screen time"] },
  ]},
  { id: "consumer", number: "06", title: "Food & Consumer Life", cn: "食物与消费", note: "覆盖高频生活话题，也延伸到商业和环境问题。", topics: [
    { id: "food", title: "Food & Cooking", cn: "饮食、烹饪与传统食品", keywords: ["home cooking", "traditional food", "convenience"] },
    { id: "restaurants", title: "Restaurants", cn: "外出就餐与餐饮服务", keywords: ["customer service", "food quality", "chain restaurants"] },
    { id: "shopping", title: "Shopping", cn: "网购、实体店与冲动消费", keywords: ["online shopping", "local stores", "impulse buying"] },
    { id: "fashion", title: "Fashion", cn: "服装、品牌与快时尚", keywords: ["fashion trends", "uniforms", "fast fashion"] },
  ]},
  { id: "childhood", number: "07", title: "Childhood & Parenting", cn: "儿童与家庭教育", note: "讨论成长环境、家庭规则和数字时代的儿童发展。", topics: [
    { id: "childhood", title: "Childhood", cn: "童年记忆与户外活动", keywords: ["childhood memories", "outdoor play", "toys"] },
    { id: "parenting", title: "Parenting", cn: "家庭规则与教育方式", keywords: ["parental rules", "rewards", "discipline"] },
    { id: "development", title: "Child Development", cn: "独立、创造力与社交", keywords: ["independence", "creativity", "social skills"] },
    { id: "screen-time", title: "Children & Screens", cn: "手机、游戏与短视频", keywords: ["screen limits", "digital learning", "online safety"] },
  ]},
  { id: "school", number: "08", title: "School & Assessment", cn: "学校与考试", note: "从校园生活进入教学、评价和教育公平。", topics: [
    { id: "subjects", title: "School Subjects", cn: "科目与课程设置", keywords: ["curriculum", "practical subjects", "academic subjects"] },
    { id: "teachers", title: "Teachers", cn: "教师与教学方法", keywords: ["teaching quality", "role models", "classroom interaction"] },
    { id: "exams", title: "Homework & Exams", cn: "作业、考试与压力", keywords: ["assessment", "exam pressure", "academic performance"] },
    { id: "school-rules", title: "School Rules", cn: "校服、纪律与安全", keywords: ["school uniforms", "discipline", "student safety"] },
  ]},
  { id: "learning", number: "09", title: "Higher Education", cn: "高等教育与终身学习", note: "涵盖大学、职业技能和不断变化的学习方式。", topics: [
    { id: "university", title: "University", cn: "专业、校园与大学价值", keywords: ["degree choice", "campus life", "tuition fees"] },
    { id: "vocational", title: "Vocational Education", cn: "职业教育与技能培训", keywords: ["practical skills", "apprenticeships", "employment"] },
    { id: "online-learning", title: "Online Learning", cn: "在线课程与AI辅助学习", keywords: ["remote classes", "educational technology", "access"] },
    { id: "language-learning", title: "Language Learning", cn: "外语、口音与双语教育", keywords: ["bilingualism", "pronunciation", "cultural understanding"] },
  ]},
  { id: "work", number: "10", title: "Work & Careers", cn: "工作与职业", note: "讨论职业选择、工作环境和未来就业变化。", topics: [
    { id: "career", title: "Career Choices", cn: "职业选择与转行", keywords: ["job satisfaction", "career change", "professional growth"] },
    { id: "workplace", title: "The Workplace", cn: "同事、管理与办公环境", keywords: ["teamwork", "leadership", "office culture"] },
    { id: "work-life", title: "Work-life Balance", cn: "加班、假期与弹性工作", keywords: ["working hours", "flexible work", "burnout"] },
    { id: "automation", title: "Work & Automation", cn: "远程工作、机器人与就业", keywords: ["remote work", "automation", "future jobs"] },
  ]},
  { id: "economy", number: "11", title: "Business & Economy", cn: "商业、金钱与消费社会", note: "训练经济生活相关词汇和多方利益分析。", topics: [
    { id: "business", title: "Business", cn: "创业与企业责任", keywords: ["entrepreneurship", "small businesses", "corporate responsibility"] },
    { id: "money", title: "Money", cn: "储蓄、消费与金融教育", keywords: ["saving", "debt", "financial literacy"] },
    { id: "advertising", title: "Advertising", cn: "广告、儿童与个性化推荐", keywords: ["consumer influence", "children's advertising", "targeted ads"] },
    { id: "globalisation", title: "Globalisation", cn: "贸易、本地企业与全球品牌", keywords: ["international trade", "local business", "global brands"] },
  ]},
  { id: "cities", number: "12", title: "Cities & Transport", cn: "城市与交通", note: "关注现代城市的居住、流动和基础设施。", topics: [
    { id: "urbanisation", title: "Urbanisation", cn: "城市扩张与城乡差距", keywords: ["urban growth", "overcrowding", "rural areas"] },
    { id: "housing", title: "Housing", cn: "房价、公共住房与高层建筑", keywords: ["housing costs", "social housing", "high-rise buildings"] },
    { id: "public-transport", title: "Public Transport", cn: "公交、地铁与自行车", keywords: ["mass transit", "cycling", "accessibility"] },
    { id: "road-safety", title: "Cars & Road Safety", cn: "私家车、拥堵与驾驶安全", keywords: ["traffic congestion", "road safety", "driverless cars"] },
  ]},
  { id: "society", number: "13", title: "Society & Government", cn: "社会与公共政策", note: "用平衡观点讨论公共资源、责任和社会公平。", topics: [
    { id: "services", title: "Public Services", cn: "教育、医疗与公共设施", keywords: ["public healthcare", "education funding", "local services"] },
    { id: "tax", title: "Tax & Welfare", cn: "税收、福利与政府支出", keywords: ["taxation", "social welfare", "public spending"] },
    { id: "inequality", title: "Inequality", cn: "贫富差距与机会公平", keywords: ["income gap", "equal opportunity", "social mobility"] },
    { id: "volunteering", title: "Volunteering", cn: "志愿服务与社区责任", keywords: ["charity", "community work", "civic responsibility"] },
  ]},
  { id: "law-media", number: "14", title: "Law & Media", cn: "犯罪、法律与媒体", note: "练习原因分析、解决方案和权利边界的表达。", topics: [
    { id: "crime", title: "Crime", cn: "犯罪原因与网络犯罪", keywords: ["youth crime", "cybercrime", "prevention"] },
    { id: "punishment", title: "Punishment", cn: "监禁、改造与教育", keywords: ["prison", "rehabilitation", "community service"] },
    { id: "news", title: "News", cn: "新闻可信度与假新闻", keywords: ["media trust", "fake news", "press freedom"] },
    { id: "privacy", title: "Privacy", cn: "监控、数据与公共安全", keywords: ["surveillance", "personal data", "public safety"] },
  ]},
  { id: "technology", number: "15", title: "Technology & Future", cn: "科技与未来", note: "覆盖数字生活、人工智能和科学伦理。", topics: [
    { id: "internet", title: "The Internet", cn: "网络依赖与信息获取", keywords: ["digital access", "information overload", "online services"] },
    { id: "social-media", title: "Social Media", cn: "社交关系与内容推荐", keywords: ["online identity", "algorithms", "social connection"] },
    { id: "ai", title: "Artificial Intelligence", cn: "AI应用、工作与伦理", keywords: ["machine learning", "automation", "ethical risks"] },
    { id: "science-space", title: "Science & Space", cn: "科研、创新与太空探索", keywords: ["research funding", "innovation", "space exploration"] },
  ]},
  { id: "health", number: "16", title: "Health & Lifestyle", cn: "健康与生活方式", note: "连接个人选择、公共健康和医疗资源。", topics: [
    { id: "healthcare", title: "Healthcare", cn: "公共医疗与疾病预防", keywords: ["medical access", "prevention", "health funding"] },
    { id: "diet", title: "Diet", cn: "健康饮食与食品标签", keywords: ["balanced diet", "obesity", "food labels"] },
    { id: "exercise", title: "Exercise & Sport", cn: "健身、体育与竞赛", keywords: ["physical activity", "school sport", "professional athletes"] },
    { id: "mental-health", title: "Mental Health", cn: "压力、孤独与心理支持", keywords: ["stress", "loneliness", "mental health services"] },
  ]},
  { id: "environment", number: "17", title: "Environment & Nature", cn: "环境、资源与动物", note: "从个人环保行为扩展到全球环境治理。", topics: [
    { id: "climate", title: "Climate Change", cn: "气候责任与减排行动", keywords: ["carbon emissions", "climate policy", "individual action"] },
    { id: "energy", title: "Energy", cn: "化石能源与可再生能源", keywords: ["renewable energy", "fossil fuels", "nuclear power"] },
    { id: "pollution", title: "Waste & Pollution", cn: "塑料、回收与污染", keywords: ["plastic waste", "recycling", "air pollution"] },
    { id: "animals", title: "Animals & Biodiversity", cn: "动物保护与生物多样性", keywords: ["endangered species", "zoos", "animal testing"] },
  ]},
  { id: "world", number: "18", title: "Travel & Culture", cn: "旅行、文化与世界", note: "讨论跨文化体验、遗产保护和人口流动。", topics: [
    { id: "tourism", title: "Travel & Tourism", cn: "旅行、大众旅游与生态旅游", keywords: ["mass tourism", "ecotourism", "local communities"] },
    { id: "traditions", title: "Culture & Traditions", cn: "节日、传统与文化变化", keywords: ["festivals", "traditional customs", "cultural change"] },
    { id: "heritage", title: "Arts & Heritage", cn: "博物馆、艺术与历史建筑", keywords: ["museums", "arts funding", "historic buildings"] },
    { id: "migration", title: "Migration", cn: "移民、多元文化与国际交流", keywords: ["immigration", "multiculturalism", "cultural integration"] },
  ]},
];

export const allTopics = topicGroups.flatMap((group) => group.topics.map((topic) => ({ ...topic, groupId: group.id, groupTitle: group.cn })));
