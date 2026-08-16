export type MaterialPack = {
  vocabulary: Array<[string, string]>;
  ideas: Array<{ title: string; cn: string; en: string }>;
  speaking: string;
  outline: string[];
  paragraph: string;
};

export const materialPacks: Record<string, MaterialPack> = {
  growth: {
    vocabulary: [["develop self-awareness","培养自我认知"],["step outside one's comfort zone","走出舒适区"],["set realistic goals","设定现实目标"],["learn from setbacks","从挫折中学习"],["intrinsic motivation","内在动力"],["a sense of achievement","成就感"]],
    ideas: [
      { title:"成长来自可持续的小改变", cn:"宏大目标容易让人放弃，具体而稳定的日常行动通常更有效。", en:"Personal growth is usually the result of small, sustainable changes rather than dramatic decisions." },
      { title:"失败具有反馈价值", cn:"失败能暴露方法和能力上的缺口，但前提是进行反思并调整策略。", en:"Failure can provide valuable feedback, provided that people reflect on it and adjust their approach." },
      { title:"成功不应只有一个标准", cn:"收入和地位很重要，但健康、关系和个人满足感同样值得考虑。", en:"Success should be measured not only by income or status, but also by well-being, relationships and personal fulfilment." },
    ],
    speaking:"I try to focus on gradual improvement rather than dramatic change. For example, when I wanted to become more confident in English, I started speaking for five minutes every day. The routine was easy to maintain, and each small success gave me a sense of achievement. I still make mistakes, but I now see them as useful feedback rather than proof that I am not talented.",
    outline:["承认传统的成功指标具有现实价值","说明单一指标容易忽视健康和关系","提出个人目标应结合社会责任","以教育或职业选择作为例证"],
    paragraph:"A balanced definition of success should include both external achievement and personal well-being. A high salary may provide security, but it does not automatically lead to fulfilment. People also need meaningful relationships, manageable stress and opportunities to develop their abilities. Therefore, schools and families should encourage young people to set goals that reflect their own values instead of simply copying society's most visible measures of success."
  },
  "daily-life": {
    vocabulary: [["maintain a routine","保持规律"],["manage competing priorities","处理相互冲突的事项"],["put off a task","拖延任务"],["get enough rest","获得充分休息"],["reduce mental fatigue","减少精神疲劳"],["use time efficiently","高效利用时间"]],
    ideas: [
      { title:"规律可以降低决策负担", cn:"固定习惯减少每天重复做选择所消耗的精力。", en:"A stable routine reduces decision fatigue and makes useful behaviour easier to repeat." },
      { title:"休息是效率的一部分", cn:"长期压缩睡眠会降低专注力和判断力，最终损害效率。", en:"Rest is part of productivity because chronic sleep loss weakens concentration and judgement." },
      { title:"物品也承载记忆", cn:"物品的价值不只来自价格，也可能来自其背后的经历和关系。", en:"The value of an object may come from the memories and relationships associated with it rather than its price." },
    ],
    speaking:"My weekdays are fairly structured. I usually deal with demanding work in the morning, when I can concentrate best, and leave routine tasks for the afternoon. I used to stay up late to finish everything, but that made me less efficient the next day. Now I set a clear stopping time and prepare a short list for the following morning.",
    outline:["描述现代人时间压力的来源","说明计划和优先级的作用","承认过度安排可能带来焦虑","提出工作、休息和弹性的平衡"],
    paragraph:"Time-management tools are helpful only when they support realistic priorities. Filling every hour with tasks may create the appearance of productivity, yet it leaves no room for unexpected events or proper rest. A more effective approach is to identify a few important tasks, protect periods of focused work and include breaks. This allows people to remain productive without treating every moment of daily life as a performance target."
  },
  relationships: {
    vocabulary: [["maintain close ties","保持亲密联系"],["offer emotional support","提供情感支持"],["build mutual trust","建立相互信任"],["resolve a disagreement","解决分歧"],["respect personal boundaries","尊重个人边界"],["bridge the generation gap","弥合代沟"]],
    ideas: [
      { title:"关系质量重于联系频率", cn:"真正可靠的支持和坦诚交流比每天频繁联系更重要。", en:"The quality of support and communication matters more than the frequency of contact." },
      { title:"科技既连接也疏远", cn:"网络让远距离交流更容易，但无法完全替代面对面的共同经历。", en:"Technology makes long-distance contact easier, but it cannot fully replace shared face-to-face experiences." },
      { title:"代际差异可以成为资源", cn:"不同年龄群体拥有不同经验，互相倾听有助于共同决策。", en:"Generational differences can become a resource when people listen to one another and combine different forms of experience." },
    ],
    speaking:"I value friends who are honest and dependable. We do not need to speak every day, but I know I can ask them for advice when I face a difficult decision. I try to offer the same kind of support in return. In my view, a strong friendship depends on mutual trust and the willingness to respect each other's boundaries.",
    outline:["说明家庭和朋友提供的不同支持","分析网络交流的便利性","讨论孤独和弱连接问题","提出社区活动与面对面交流的价值"],
    paragraph:"Digital communication has expanded the number of people we can contact, but a larger network does not necessarily prevent loneliness. Online exchanges are often brief and carefully presented, whereas close relationships require time, honesty and shared experience. Technology should therefore be treated as a tool for maintaining relationships, not as a complete substitute for face-to-face interaction and participation in local communities."
  },
  home: {
    vocabulary: [["affordable housing","可负担住房"],["a sense of belonging","归属感"],["accessible public facilities","便利的公共设施"],["a pedestrian-friendly area","适合步行的区域"],["urban renewal","城市更新"],["preserve local character","保留地方特色"]],
    ideas: [
      { title:"住房影响生活机会", cn:"居住位置决定通勤、教育、医疗和社会关系的可获得性。", en:"Housing affects access to employment, education, healthcare and social networks." },
      { title:"公共空间创造弱连接", cn:"公园和图书馆使不同背景的人能自然相遇，增强社区信任。", en:"Parks and libraries allow residents from different backgrounds to meet and can strengthen community trust." },
      { title:"更新不等于全部拆除", cn:"城市改造应改善设施，同时保留历史和社区记忆。", en:"Urban renewal should improve facilities while preserving local history and community memory." },
    ],
    speaking:"What I like most about my neighbourhood is that daily services are within walking distance. There is a small park, a library and several local shops, so residents often meet one another naturally. It is not the most modern area, but it has a strong sense of community and I would not want redevelopment to remove that character.",
    outline:["指出住房是基本需求而非普通商品","解释供应、土地和交通之间的关系","讨论公共住房与市场机制","提出混合社区和交通导向开发"],
    paragraph:"Affordable housing cannot be solved by constructing homes in isolated locations. Residents also need reliable transport, schools, healthcare and employment nearby. Governments should therefore coordinate housing policy with urban planning and invest in mixed neighbourhoods rather than concentrating low-income households in poorly connected areas. This approach can improve opportunity while reducing long-term pressure on transport and public services."
  },
  leisure: {
    vocabulary: [["pursue a hobby","培养爱好"],["creative expression","创造性表达"],["relieve stress","缓解压力"],["broaden one's horizons","拓宽视野"],["passive entertainment","被动娱乐"],["commercialise an activity","将活动商业化"]],
    ideas: [
      { title:"休闲具有恢复功能", cn:"有意义的休闲可以恢复注意力，并保护心理健康。", en:"Meaningful leisure restores attention and protects mental well-being." },
      { title:"主动参与通常收益更大", cn:"阅读、演奏或运动比无意识刷视频更容易带来长期满足感。", en:"Active participation in reading, music or sport often creates more lasting satisfaction than passive scrolling." },
      { title:"兴趣不必转化为收入", cn:"把每个爱好商业化可能使放松活动重新变成压力来源。", en:"Turning every hobby into a source of income can transform relaxation into another form of pressure." },
    ],
    speaking:"Reading is the hobby I return to most often. It helps me slow down after a busy day, and it also exposes me to experiences that are very different from my own. I read both printed books and e-books, although I prefer paper when I want to concentrate because notifications cannot interrupt me.",
    outline:["定义休闲对健康和创造力的价值","比较主动与被动娱乐","分析数字平台带来的便利和沉迷","提出个人习惯与公共文化设施的作用"],
    paragraph:"Entertainment technology has made films, music and games more accessible, which is clearly beneficial. However, platforms are designed to keep users engaged for as long as possible, and this can turn leisure into passive consumption. Individuals should make deliberate choices about how they spend free time, while schools and communities should continue to provide affordable opportunities for sport, reading and creative activity."
  },
  consumer: {
    vocabulary: [["make an informed purchase","作出知情购买"],["impulse buying","冲动消费"],["value for money","物有所值"],["locally sourced food","本地来源食品"],["disposable products","一次性产品"],["consumer awareness","消费者意识"]],
    ideas: [
      { title:"便利有隐藏成本", cn:"廉价商品和外卖节省时间，但可能产生包装、健康和劳动问题。", en:"Convenient goods save time, but their environmental, health and labour costs may remain hidden." },
      { title:"信息能改善消费选择", cn:"清晰的食品标签和供应链信息能帮助消费者作出更理性的决定。", en:"Clear labels and supply-chain information help consumers make more informed decisions." },
      { title:"责任需要共同承担", cn:"消费者选择重要，但企业设计和政府监管决定了可选范围。", en:"Consumer choice matters, but business practices and regulation determine which choices are realistically available." },
    ],
    speaking:"I shop online for practical items because it saves time and makes prices easy to compare. However, I avoid buying clothes simply because they are on sale. I try to ask whether I will use an item regularly and whether it offers good value for money. This small pause prevents a lot of impulse buying.",
    outline:["解释广告如何提供信息","分析情绪操控和儿童易受影响问题","讨论企业透明度和平台算法","提出广告监管与媒介素养教育"],
    paragraph:"Advertising is not inherently harmful because it informs customers about products and supports competition. Problems arise when companies disguise paid promotion, exploit children's limited judgement or use personal data to target vulnerable consumers. Regulation should require transparent sponsorship and restrict manipulative advertising to minors, while schools should teach students how commercial messages shape preferences."
  },
  childhood: {
    vocabulary: [["support healthy development","支持健康成长"],["set consistent boundaries","设定一致边界"],["encourage independence","鼓励独立"],["unstructured play","非结构化游戏"],["age-appropriate content","适龄内容"],["parental supervision","家长监督"]],
    ideas: [
      { title:"自由玩耍培养综合能力", cn:"儿童在自主游戏中练习协商、风险判断和创造性解决问题。", en:"Unstructured play develops negotiation, risk judgement and creative problem-solving." },
      { title:"规则需要解释而非只靠命令", cn:"理解规则原因的孩子更可能逐渐形成自我管理能力。", en:"Children are more likely to develop self-control when adults explain the reasons behind rules." },
      { title:"屏幕质量和情境同样重要", cn:"教育内容、共同观看和使用目的比单纯计算分钟数更有意义。", en:"Content, context and purpose are as important as the total amount of screen time." },
    ],
    speaking:"One of my strongest childhood memories is playing outside with other children in my neighbourhood. There were no organised lessons, so we had to invent games, solve disagreements and decide the rules ourselves. Looking back, that freedom probably helped us become more independent and confident around other people.",
    outline:["说明家庭是最早的教育环境","承认学校提供专业知识和同伴环境","比较纪律、价值观和学业技能","主张家庭与学校形成合作关系"],
    paragraph:"Parents and schools perform different but complementary roles. Families shape early habits, emotional security and basic values, while teachers provide structured knowledge and experience of working with a wider group. It is therefore unhelpful to place complete responsibility on either side. Regular communication between families and schools allows children to receive consistent support without removing their growing independence."
  },
  school: {
    vocabulary: [["a balanced curriculum","均衡课程"],["continuous assessment","持续性评价"],["academic pressure","学业压力"],["practical application","实际应用"],["individual learning needs","个体学习需求"],["constructive feedback","建设性反馈"]],
    ideas: [
      { title:"考试有效但不完整", cn:"标准化考试便于比较，却难以衡量创造力、合作和长期进步。", en:"Standardised exams allow comparison but cannot fully measure creativity, teamwork or long-term progress." },
      { title:"知识与能力不应对立", cn:"扎实知识是分析和解决真实问题的基础。", en:"Strong subject knowledge provides the foundation for analysis and practical problem-solving." },
      { title:"教师质量比设备更关键", cn:"科技能辅助学习，但清晰解释、反馈和课堂关系仍依赖教师。", en:"Technology can support learning, but explanation, feedback and classroom relationships still depend on teachers." },
    ],
    speaking:"A teacher who influenced me greatly made difficult ideas feel manageable. Instead of simply giving us the correct answer, she asked questions that helped us find the logic ourselves. Her feedback was specific and constructive, so mistakes felt like part of learning rather than something embarrassing.",
    outline:["承认考试具有统一标准和效率优势","指出高风险考试导致应试和焦虑","介绍项目、课堂表现和持续评价","提出多元评价但保留基本标准"],
    paragraph:"Examinations remain useful because they provide a common standard and can assess individual performance efficiently. Nevertheless, relying on a single high-stakes test encourages short-term memorisation and may disadvantage capable students who perform poorly under pressure. Schools should combine exams with projects, presentations and continuous assessment so that academic knowledge and practical skills are both recognised."
  },
  learning: {
    vocabulary: [["gain practical expertise","获得实践专长"],["lifelong learning","终身学习"],["equal access to education","平等教育机会"],["independent study","自主学习"],["digital divide","数字鸿沟"],["transferable skills","可迁移能力"]],
    ideas: [
      { title:"大学并非唯一成功路径", cn:"职业教育可提供明确技能，并缓解劳动力市场的技术人才短缺。", en:"Vocational education provides clear skills and can address shortages of technically trained workers." },
      { title:"在线学习扩大机会但要求自律", cn:"地点和时间更灵活，但学生需要反馈、结构和数字条件。", en:"Online learning increases flexibility but requires self-discipline, feedback and reliable digital access." },
      { title:"教育需要适应长期职业变化", cn:"未来工作变化更快，成年人也需要不断更新技能。", en:"As careers change more quickly, adults need continuing opportunities to update their skills." },
    ],
    speaking:"Online courses are useful to me because I can study at my own pace and return to difficult sections. However, I learn best when the course also includes deadlines and feedback from a teacher. Without that structure, it is easy to watch a few lessons and then lose motivation.",
    outline:["说明高等教育的个人和社会收益","讨论学费与公共预算限制","比较全额补贴、贷款和定向资助","提出基于需求的支持机制"],
    paragraph:"Higher education benefits society by producing skilled professionals and supporting research, but completely free tuition for every student may not be the fairest use of limited public funds. A better system would provide substantial support to students from lower-income backgrounds while asking graduates with strong earnings to contribute gradually. This protects access without ignoring the significant private benefits of a university degree."
  },
  work: {
    vocabulary: [["job satisfaction","工作满意度"],["career progression","职业发展"],["flexible working arrangements","灵活工作安排"],["workplace culture","职场文化"],["employee well-being","员工福祉"],["adapt to automation","适应自动化"]],
    ideas: [
      { title:"工作价值不止是工资", cn:"自主性、成长机会、尊重和工作意义也会影响满意度。", en:"Autonomy, development, respect and a sense of purpose also shape job satisfaction." },
      { title:"远程工作需要新的管理方式", cn:"结果导向、清晰沟通和团队连接比监控在线时间更有效。", en:"Clear communication and outcome-based management are more effective than monitoring online presence." },
      { title:"自动化更可能改变任务组合", cn:"很多职业不会完全消失，但重复任务会减少，新能力需求会上升。", en:"Automation is likely to change the mix of tasks within jobs rather than eliminate every occupation." },
    ],
    speaking:"For me, a good job should provide both financial security and room to grow. Salary matters, especially when living costs are high, but I would not stay long in a workplace where employees are not respected. Supportive colleagues, useful feedback and some control over my schedule make a major difference.",
    outline:["说明自动化提升效率和安全","分析岗位替代及技能错配","讨论企业培训和政府教育责任","提出终身学习与社会保障的组合"],
    paragraph:"Automation can remove dangerous and repetitive tasks, yet its benefits will not be shared automatically. Workers whose roles change rapidly may lack the time or money to retrain. Employers should provide job-specific training, while governments should support affordable lifelong learning and temporary income protection. The goal should be to help people move into new forms of work rather than attempt to prevent technological change altogether."
  },
  economy: {
    vocabulary: [["financial literacy","金融素养"],["support local enterprise","支持本地企业"],["consumer demand","消费者需求"],["corporate accountability","企业问责"],["economic resilience","经济韧性"],["responsible lending","负责任贷款"]],
    ideas: [
      { title:"小企业创造地方价值", cn:"本地企业不仅提供就业，也保留社区特色和本地供应链。", en:"Small businesses create jobs while preserving local character and supply networks." },
      { title:"金融教育应早期开始", cn:"理解预算、利息和风险能帮助年轻人避免长期债务问题。", en:"Understanding budgets, interest and risk helps young people avoid long-term debt problems." },
      { title:"全球化需要韧性而非完全退出", cn:"国际贸易带来选择和效率，但关键产业也需要更稳定的供应链。", en:"International trade brings choice and efficiency, but essential sectors also need resilient supply chains." },
    ],
    speaking:"I think basic financial education should begin at school. Students do not need complex investment theory, but they should understand budgeting, interest, taxes and the risks of borrowing. These are practical decisions almost everyone will face, and mistakes can affect a person's life for many years.",
    outline:["说明全球品牌的价格和规模优势","讨论本地就业、文化与供应链","解释消费者和政府采购的作用","提出公平竞争而非简单保护主义"],
    paragraph:"Global companies often offer lower prices and wider choice, but local businesses circulate more money within the community and provide distinctive services. Governments should not protect inefficient firms indefinitely; however, they can ensure fair taxation, provide training and give smaller companies reasonable access to public contracts. Consumers can then choose on the basis of genuine value rather than an uneven competitive environment."
  },
  cities: {
    vocabulary: [["ease traffic congestion","缓解交通拥堵"],["integrated transport network","综合交通网络"],["urban sprawl","城市蔓延"],["mixed-use development","混合功能开发"],["commuting time","通勤时间"],["road-user safety","道路使用者安全"]],
    ideas: [
      { title:"交通问题不能只靠扩建道路", cn:"新增道路可能诱发更多开车需求，公共交通和土地规划需要同步。", en:"New roads can generate additional car use, so transport investment must be coordinated with land-use planning." },
      { title:"便利决定人们是否改变方式", cn:"安全、准时且连接顺畅的公交比单纯劝说更能减少开车。", en:"Safe, reliable and well-connected public transport is more effective than simply asking people to drive less." },
      { title:"紧凑城市也需要宜居空间", cn:"较高密度能提高效率，但必须同时提供绿地、采光和公共服务。", en:"Higher density can improve efficiency, but it must be combined with green space, daylight and public services." },
    ],
    speaking:"I prefer public transport when it is reliable because I can read or listen to something instead of concentrating on traffic. The main problem in my city is that different services do not always connect smoothly. A more integrated network would save time and make people less dependent on private cars.",
    outline:["描述拥堵造成的时间、污染和健康成本","解释增加道路的局限","提出公交、步行、自行车和定价政策","强调不同措施必须形成系统"],
    paragraph:"Traffic congestion requires a combination of alternatives and incentives. Expanding roads alone often encourages more driving and provides only temporary relief. Cities should first offer reliable public transport, safe walking routes and protected cycle lanes. Once practical alternatives exist, parking charges or congestion pricing can discourage unnecessary car journeys without unfairly restricting residents who currently have no other option."
  },
  society: {
    vocabulary: [["allocate public funds","分配公共资金"],["equal opportunity","机会平等"],["social safety net","社会保障网"],["civic participation","公民参与"],["reduce inequality","减少不平等"],["evidence-based policy","循证政策"]],
    ideas: [
      { title:"公共支出需要看长期回报", cn:"教育和预防医疗的效果不一定立即显现，却能减少未来社会成本。", en:"Education and preventive healthcare may not show immediate results, but they reduce future social costs." },
      { title:"平等机会不等于完全相同的结果", cn:"政策应减少出身造成的障碍，同时允许个人选择产生差异。", en:"Policy should reduce barriers created by background while allowing individual choices to produce different outcomes." },
      { title:"志愿服务不能替代基本公共服务", cn:"社区行动可以补充政府工作，但关键服务仍需稳定、专业的制度保障。", en:"Voluntary action can complement government services, but essential provision requires stable professional systems." },
    ],
    speaking:"Volunteering is valuable because it connects people with needs they might not otherwise notice. I once helped at a community event and realised that even a few hours of practical support could make a difference. However, charities should complement reliable public services rather than replace them.",
    outline:["确定政府的基本职责","区分普遍服务和定向援助","说明透明度与效果评估的重要性","用教育或医疗展示预防性投资"],
    paragraph:"Governments must prioritise services that individuals cannot provide efficiently on their own, including public health, basic education and essential infrastructure. Spending decisions should be judged not only by immediate popularity but also by long-term social returns. Transparent evaluation is crucial: programmes that reduce future hospitalisation, unemployment or crime may offer better value than highly visible projects with limited lasting benefit."
  },
  "law-media": {
    vocabulary: [["deter criminal behaviour","震慑犯罪行为"],["rehabilitate offenders","改造违法者"],["protect civil liberties","保护公民自由"],["verify a source","核实来源"],["misleading information","误导性信息"],["data protection","数据保护"]],
    ideas: [
      { title:"惩罚需要兼顾安全和再融入", cn:"危险行为必须受到限制，但教育和改造能降低再次犯罪。", en:"Punishment must protect the public, while education and rehabilitation can reduce reoffending." },
      { title:"错误信息不能只靠平台删除", cn:"透明规则、可信新闻和公众媒介素养需要共同作用。", en:"Transparent rules, trustworthy journalism and public media literacy must work together against misinformation." },
      { title:"安全措施应符合比例原则", cn:"监控可能预防风险，但收集的数据应有限、透明并受到监督。", en:"Surveillance may prevent harm, but data collection should be limited, transparent and independently supervised." },
    ],
    speaking:"I usually compare several sources before trusting an important news story. A professional appearance does not guarantee accuracy, especially online. I check whether the report names its evidence, whether other reliable organisations confirm it, and whether the headline matches the actual content.",
    outline:["说明处罚的震慑和隔离功能","分析仅监禁造成的再犯风险","讨论教育、治疗和社区监督","依据犯罪严重程度采取差异化措施"],
    paragraph:"Prison is necessary for people who pose a serious danger, but incarceration alone does little to address the causes of many offences. Education, addiction treatment and supervised employment can improve the chance that offenders return to society safely. A proportionate system should therefore combine firm punishment for serious harm with evidence-based rehabilitation, rather than treating every offender as permanently incapable of change."
  },
  technology: {
    vocabulary: [["digital literacy","数字素养"],["algorithmic bias","算法偏见"],["protect user privacy","保护用户隐私"],["automate routine tasks","自动化常规任务"],["human oversight","人工监督"],["bridge the digital divide","缩小数字鸿沟"]],
    ideas: [
      { title:"科技收益取决于使用设计", cn:"同一工具既能扩大知识获取，也可能制造分心和信息茧房。", en:"The same technology can expand access to knowledge or create distraction and information bubbles, depending on its design and use." },
      { title:"高风险AI需要人工负责", cn:"医疗、招聘和司法决定不能把最终责任交给不可解释的系统。", en:"In healthcare, recruitment and justice, final responsibility should not be handed to an unaccountable system." },
      { title:"数字接入已成为基础机会", cn:"设备、网络和技能差异会扩大教育与就业不平等。", en:"Differences in devices, connectivity and skills can widen inequality in education and employment." },
    ],
    speaking:"I use artificial intelligence mainly to organise ideas and receive quick feedback. It can save time, but I do not assume that every answer is correct. I still check important information and make the final decision myself. For me, the most useful approach is to treat AI as an assistant rather than a replacement for judgement.",
    outline:["介绍AI提高效率和可及性的好处","分析偏见、隐私和责任问题","区分低风险与高风险应用","提出透明度、审计和人工监督"],
    paragraph:"Artificial intelligence can improve public services by processing information quickly and identifying patterns that humans may miss. Nevertheless, systems used in healthcare, employment or policing can reproduce bias at a large scale. High-risk applications should therefore be independently tested, explain their recommendations and remain subject to meaningful human review. Innovation and accountability are not opposing goals; trustworthy safeguards make wider adoption more sustainable."
  },
  health: {
    vocabulary: [["preventive healthcare","预防性医疗"],["sedentary lifestyle","久坐生活方式"],["mental well-being","心理健康"],["health inequality","健康不平等"],["balanced diet","均衡饮食"],["early intervention","早期干预"]],
    ideas: [
      { title:"预防比后期治疗更具成本效益", cn:"健康教育、筛查和良好环境能够减少慢性病负担。", en:"Education, screening and healthier environments can reduce chronic disease more cost-effectively than late treatment alone." },
      { title:"个人责任受环境限制", cn:"饮食和运动是个人选择，但价格、工时和社区设施影响选择范围。", en:"Diet and exercise involve personal choice, but prices, working hours and local facilities shape the available options." },
      { title:"心理健康需要降低求助门槛", cn:"早期支持能避免问题恶化，学校和职场都应提供可及渠道。", en:"Accessible early support can prevent mental-health problems from becoming more severe." },
    ],
    speaking:"Exercise helps me manage stress as much as it improves my physical health. I do not follow an intense programme; I simply walk regularly and do short workouts at home. Because the routine is convenient, I am more likely to maintain it than a demanding plan that requires a lot of time.",
    outline:["承认健康行为包含个人选择","说明商业环境和收入条件的影响","提出教育、标签和公共空间措施","保留个人自主并重点保护儿童"],
    paragraph:"Individuals should take reasonable responsibility for their health, but choices are made within a social environment. Cheap unhealthy food, long working hours and a lack of safe exercise space make good habits harder to maintain. Governments should provide clear food information, protect children from aggressive marketing and design communities that support activity, while avoiding unnecessary control over informed adult decisions."
  },
  environment: {
    vocabulary: [["reduce carbon emissions","减少碳排放"],["renewable energy capacity","可再生能源产能"],["protect biodiversity","保护生物多样性"],["single-use plastic","一次性塑料"],["circular economy","循环经济"],["environmental regulation","环境监管"]],
    ideas: [
      { title:"系统改变放大个人行动", cn:"个人选择重要，但能源、交通和产品设计决定了低碳选择是否可行。", en:"Individual choices matter, but energy, transport and product systems determine whether low-carbon options are practical." },
      { title:"污染成本不应由公众承担", cn:"企业应对产品整个生命周期的废物和环境损害负责。", en:"Companies should be responsible for waste and environmental harm across the full life cycle of their products." },
      { title:"生物多样性具有实际价值", cn:"健康生态系统支持食物、水、授粉和对灾害的韧性。", en:"Healthy ecosystems support food, clean water, pollination and resilience to disasters." },
    ],
    speaking:"I try to reduce waste by buying durable products and carrying reusable items, although I know individual action has limits. It becomes much easier to make sustainable choices when shops reduce packaging and local authorities provide reliable recycling. Convenience and environmental responsibility should not be designed as opposites.",
    outline:["说明个人行为形成需求和社会规范","指出基础设施与产业排放的规模更大","明确政府和企业的结构性责任","提出个人、市场和政策协同"],
    paragraph:"Climate change cannot be solved by household choices alone because energy generation, transport networks and industrial production account for emissions on a much larger scale. Governments must set clear standards and invest in clean infrastructure, while companies redesign products and supply chains. Individual action still matters by changing demand and political expectations, but it is most effective when sustainable options are affordable and widely available."
  },
  world: {
    vocabulary: [["cultural heritage","文化遗产"],["responsible tourism","负责任旅游"],["cross-cultural understanding","跨文化理解"],["local livelihoods","本地生计"],["cultural integration","文化融合"],["preserve historic sites","保护历史遗址"]],
    ideas: [
      { title:"旅游收益需要留在当地", cn:"如果收入流向外部企业，而居民承担拥挤和房价成本，旅游就不可持续。", en:"Tourism is unsustainable when profits leave the area while residents carry the costs of congestion and higher housing prices." },
      { title:"文化保护需要现实用途", cn:"让传统和历史空间参与现代生活，比只把它们当展品更有生命力。", en:"Traditions and historic places remain more vibrant when they have a meaningful role in modern life." },
      { title:"融合不等于放弃原有身份", cn:"共同语言和基本规则可以与多样的文化表达同时存在。", en:"A shared language and basic civic rules can coexist with diverse forms of cultural expression." },
    ],
    speaking:"Travel is most meaningful to me when I have time to understand everyday life rather than simply visit famous landmarks. I enjoy using local transport, trying regional food and learning a little about the area's history. These experiences usually remain in my memory longer than photographs of crowded attractions.",
    outline:["说明旅游创造就业和文化交流","分析拥挤、环境和住房压力","提出游客容量、税收和社区参与","支持高价值、低破坏的旅游模式"],
    paragraph:"Tourism can support local employment and finance heritage protection, but rapid growth may damage the qualities that attract visitors in the first place. Local authorities should limit access to fragile sites, regulate short-term accommodation and direct tourism revenue toward transport, conservation and community services. Residents must also have a meaningful role in planning so that tourism supports local life rather than displacing it."
  }
};
