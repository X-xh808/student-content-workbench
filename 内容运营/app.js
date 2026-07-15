const accounts = [
  {
    id: "recruit",
    name: "小红书兼职招聘日常",
    platform: "小红书",
    tone: "teal",
    audience: "正在找兼职、第一次接触招聘流程的大学生",
    positioning: "有实际招聘经验、说话真诚、愿意帮学生避坑的年轻招聘从业者。",
    directions: ["招聘工作日常", "兼职信息注意事项", "兼职骗局识别", "面试常见问题"],
    format: "图文笔记、避坑清单、日常复盘",
    goal: "建立可信的招聘从业者人设，减少广告感。",
    persona: "接地气、说人话，不把内容写成招聘中介广告。",
    suitable: ["兼职避坑", "工资结算提醒", "面试准备", "招聘筛选逻辑"],
    unsuitable: ["未经核实的岗位", "虚假工资", "保证录用", "过度引流"],
    voice: "直接、清楚、少夸张，像在给学弟学妹提醒。",
    topics: ["第一次兼职别急着交钱", "招聘人筛简历时先看什么", "兼职工资结算要问清楚什么"]
  },
  {
    id: "paper-xhs",
    name: "小红书校园学长·论文学习",
    platform: "小红书",
    tone: "coral",
    audience: "正在写毕业论文、被选题和格式卡住的学生",
    positioning: "硕士研究生学长，用通俗语言分享选题、数据、框架和答辩经验。",
    directions: ["毕业论文选题", "公开数据检索", "论文框架", "问卷与SPSS", "答辩思路"],
    format: "图文教程、选题避坑、清单型内容",
    goal: "把复杂论文问题讲清楚，建立专业但不端着的人设。",
    persona: "理解普通学生的困难，不包装成权威专家。",
    suitable: ["选题可行性", "数据来源", "导师意见理解", "格式检查"],
    unsuitable: ["论文代写", "编造数据", "虚假参考文献", "包通过承诺"],
    voice: "耐心、具体、能落地，少用术语。",
    topics: ["论文题目太大怎么办", "企业案例论文数据去哪找", "导师说框架不清楚是什么意思"]
  },
  {
    id: "career-xhs",
    name: "小红书校园学长·实习就业",
    platform: "小红书",
    tone: "yellow",
    audience: "大三大四、专升本、找实习和刚毕业求职的学生",
    positioning: "了解大学生处境、愿意倾听并分享实际方法的校园学长。",
    directions: ["实习就业选择", "简历表达", "面试准备", "实习周报总结", "职场适应"],
    format: "经验分享、方法清单、问题讨论",
    goal: "用真实共鸣带出具体建议，不只制造焦虑。",
    persona: "像学长聊天，给方向，也承认普通学生的现实压力。",
    suitable: ["实习与备考安排", "简历项目表达", "第一次面试", "实习报告修改"],
    unsuitable: ["虚构实习单位", "虚假工作经历", "代出证明", "隐藏未实习事实"],
    voice: "温和、具体、少说教。",
    topics: ["实习报告不要写成流水账", "简历上没有实习经历怎么写", "刚进公司不敢问问题怎么办"]
  },
  {
    id: "paper-dy",
    name: "抖音论文学习账号",
    platform: "抖音",
    tone: "green",
    audience: "想快速听懂论文方法和避坑点的学生",
    positioning: "说话自然、逻辑清楚、不端着的硕士研究生学长。",
    directions: ["30-90秒论文口播", "选题点评", "导师意见理解", "答辩问答", "Word与SPSS基础"],
    format: "口播、屏幕字幕、案例拆解",
    goal: "用短视频把一个问题讲明白，方便收藏和转发。",
    persona: "面对镜头聊天，不写成论文式表达。",
    suitable: ["论文常见错误", "选题避坑", "答辩回答思路", "公开数据提示"],
    unsuitable: ["夸张结果", "制造学历焦虑", "站外引流", "代写暗示"],
    voice: "短句、自然、能说出口。",
    topics: ["论文题目不是越新越好", "答辩老师问研究意义怎么回", "问卷题目别一上来就写太满"]
  },
  {
    id: "xianyu",
    name: "闲鱼个人服务账号",
    platform: "闲鱼",
    tone: "teal",
    audience: "需要文档排版、简历诊断、论文格式检查的学生",
    positioning: "硕士研究生本人，个人账号，非工作室，表达真实耐心。",
    directions: ["Word/WPS排版", "简历诊断", "论文格式检查", "SPSS基础教学", "实习材料指导"],
    format: "商品详情、服务说明、流程说明",
    goal: "清楚说明能做什么和不能做什么，降低沟通成本。",
    persona: "个人服务，不像机构客服，不做夸张承诺。",
    suitable: ["格式检查", "排版调整", "简历问题诊断", "选题可行性分析"],
    unsuitable: ["论文代写", "虚假证明", "包满意包通过", "低价引流后加价"],
    voice: "朴素、清楚、有边界。",
    topics: ["论文格式检查基础服务", "简历诊断前需要准备什么", "Word自动目录和页码处理"]
  }
];

const workflow = [
  ["判断平台", "先确认是小红书、抖音、闲鱼，还是一稿多用。平台不同，内容结构、语气和长度都不同。"],
  ["判断账号定位", "把内容放到正确账号里，避免论文、招聘、实习和服务介绍混在一起。"],
  ["判断目标受众", "明确是专科生、本科生、自考本科、写论文学生，还是找实习兼职的学生。"],
  ["判断内容目的", "这条内容是涨收藏、引发评论、建立信任、服务介绍，还是为后续复盘做测试。"],
  ["判断输出模式", "默认学习模式；如果要求直接发布，就只给成品；批量运营则用表格。"],
  ["生成完整内容", "输出标题、正文或口播、标签、置顶评论、发布时间等可直接使用的内容。"],
  ["真实性检查", "不虚构本人经历、客户数量、招聘岗位、工资待遇和学术结果。"],
  ["平台风险检查", "避免夸张承诺、站外引流、学术不端、虚假材料和不确定事实。"],
  ["人设检查", "确认表达像真实学长或个人账号，而不是机构客服或AI模板。"],
  ["输出最终版本", "保留可复制使用的成品，并在学习模式里简单说明创作思路。"]
];

const templates = {
  "小红书": {
    hint: "小红书图文内容模板",
    columns: [
      ["基础信息", ["平台", "账号定位", "目标受众", "内容目的", "建议发布时间"]],
      ["发布内容", ["标题备选", "最推荐标题", "封面文字", "正文", "标签"]],
      ["互动复盘", ["置顶评论", "真实评论回复模板", "创作思路", "风险检查"]]
    ]
  },
  "抖音": {
    hint: "抖音口播脚本模板",
    columns: [
      ["视频结构", ["视频主题", "目标受众", "视频标题", "前3秒开场", "完整口播稿"]],
      ["画面辅助", ["屏幕重点字幕", "拍摄建议", "发布文案", "标签"]],
      ["运营检查", ["置顶评论", "建议发布时间", "创作思路", "风险检查"]]
    ]
  },
  "闲鱼": {
    hint: "闲鱼商品文案模板",
    columns: [
      ["商品基础", ["商品定位", "标题备选", "推荐标题", "封面文字"]],
      ["服务说明", ["商品详情", "可以处理的内容", "处理流程", "价格说明"]],
      ["边界检查", ["注意事项", "标签", "建议发布时间", "风险检查"]]
    ]
  },
  "一稿多用": {
    hint: "一稿多用改写模板",
    columns: [
      ["主题拆解", ["核心主题", "目标受众", "内容目的", "业务边界"]],
      ["平台改写", ["小红书图文", "抖音口播", "闲鱼服务介绍", "朋友圈短文案"]],
      ["差异检查", ["平台语气差异", "不能复制粘贴的部分", "风险检查"]]
    ]
  }
};

const planSeed = [
  ["周一", "小红书", "校园学长·论文学习", "20:30", "论文选题", "论文题目别急着定，先看数据能不能找到", "图文", "涨收藏", "否", "待写"],
  ["周二", "抖音", "论文学习账号", "20:45", "选题避坑", "论文题目不是越新越好", "60秒口播", "建立信任", "是", "待拍摄"],
  ["周三", "小红书", "兼职招聘日常", "20:30", "兼职避坑", "第一次兼职前，这3件事要问清楚", "图文", "引发评论", "否", "待写"],
  ["周四", "闲鱼", "个人服务账号", "20:30", "文档排版", "论文格式检查和Word排版调整", "商品文案", "服务介绍", "否", "待发布"],
  ["周五", "小红书", "校园学长·实习就业", "20:30", "实习周报", "实习周报别写成流水账，可以这样拆", "图文", "涨收藏", "否", "待写"],
  ["周六", "小红书", "校园学长·论文学习", "14:30", "导师意见", "导师说框架不清楚，通常不是让你重写全部", "图文", "建立信任", "否", "待写"],
  ["周日", "抖音", "论文学习账号", "20:45", "答辩问题", "答辩被问研究意义，别只背定义", "45秒口播", "引发评论", "是", "待拍摄"]
];

const topicItems = [
  {
    category: "论文学习",
    platform: "小红书",
    account: "小红书校园学长·论文学习",
    audience: "正在写论文的学生",
    angle: "选题可行性",
    title: "论文题目看起来好写，但数据可能最难找",
    bullets: ["先查数据来源", "再定研究对象", "避免只凭兴趣定题"]
  },
  {
    category: "论文学习",
    platform: "抖音",
    account: "抖音论文学习账号",
    audience: "答辩前学生",
    angle: "答辩回答思路",
    title: "老师问研究意义时，不要只背论文摘要",
    bullets: ["说清现实问题", "说清研究对象", "说清你的结论能帮谁"]
  },
  {
    category: "实习就业",
    platform: "小红书",
    account: "小红书校园学长·实习就业",
    audience: "大三大四",
    angle: "实习周报写法",
    title: "实习周报不要写流水账，按这三个问题拆",
    bullets: ["做了什么", "遇到什么", "下周怎么改"]
  },
  {
    category: "兼职招聘",
    platform: "小红书",
    account: "小红书兼职招聘日常",
    audience: "找兼职学生",
    angle: "风险识别",
    title: "兼职还没入职就让交钱，先停一下",
    bullets: ["问清收费原因", "核实用工方", "保留聊天记录"]
  },
  {
    category: "闲鱼服务",
    platform: "闲鱼",
    account: "闲鱼个人服务账号",
    audience: "需要排版的学生",
    angle: "服务说明",
    title: "Word/WPS论文格式检查，个人账号可先看问题",
    bullets: ["先确认文件类型", "再看格式要求", "不接代写和虚假材料"]
  },
  {
    category: "论文学习",
    platform: "小红书",
    account: "小红书校园学长·论文学习",
    audience: "自考本科",
    angle: "论文框架",
    title: "目录不是越多越专业，普通本科论文先把主线理顺",
    bullets: ["章节服务主题", "标题不要重复", "每章有清楚任务"]
  },
  {
    category: "实习就业",
    platform: "小红书",
    account: "小红书校园学长·实习就业",
    audience: "刚毕业求职",
    angle: "简历表达",
    title: "简历没有大厂实习，也可以把普通经历写清楚",
    bullets: ["写任务", "写动作", "写结果或收获"]
  },
  {
    category: "闲鱼服务",
    platform: "闲鱼",
    account: "闲鱼个人服务账号",
    audience: "需要简历诊断的学生",
    angle: "服务边界",
    title: "简历诊断主要看表达问题，不虚构经历",
    bullets: ["经历真实", "表达优化", "不编造公司和岗位"]
  }
];

const complianceData = [
  {
    title: "论文相关",
    allow: ["选题可行性分析", "公开数据来源指导", "论文框架梳理", "写作方法讲解", "问卷设计建议", "SPSS操作教学", "格式检查", "答辩思路指导"],
    deny: ["论文代写", "论文买卖", "编造研究数据", "伪造调查结果", "虚假参考文献", "包通过、包答辩"]
  },
  {
    title: "实习相关",
    allow: ["实习经历梳理", "实习周报写作指导", "实习总结修改建议", "简历表达优化", "Word文档排版"],
    deny: ["虚假实习证明", "假公章", "虚构实习单位", "虚构工作经历", "帮助隐瞒未实习事实"]
  },
  {
    title: "招聘相关",
    allow: ["确认用工方", "确认工作地点", "确认工作时间", "确认工资标准", "确认结算方式", "确认是否收费"],
    deny: ["轻松日赚", "零门槛高收入", "百分百录用", "保证安排", "内部名额", "躺着赚钱"]
  }
];

const scheduleData = [
  ["小红书", ["工作日 11:40-12:30、20:00-22:00", "周末 10:30-11:30、14:00-15:30、20:00-22:30", "默认推荐 20:30 左右"]],
  ["抖音", ["工作日 12:00-13:00、18:00-19:00、20:30-22:00", "周末 11:00-12:00、15:00-17:00、20:30-22:30", "默认推荐 20:45 左右"]],
  ["闲鱼", ["上午 9:00-10:00", "下午 15:00-16:30", "晚上 20:00-22:00", "默认推荐 20:30 左右"]],
  ["调整原则", ["连续运营两周后，优先看真实后台数据", "收藏率、评论质量、私信数量比单纯点赞更重要", "同一天最多安排两条主要内容"]]
];

const statusOptions = ["待写", "待拍摄", "待发布", "已发布", "待复盘"];

const byId = (id) => document.getElementById(id);

function renderOverview() {
  const container = byId("accountOverview");
  container.innerHTML = accounts
    .map(
      (account) => `
        <article class="account-card" data-tone="${account.tone}">
          <div class="meta">
            <span class="platform-badge">${account.platform}</span>
            <span class="status-badge">初期测试</span>
          </div>
          <h3>${account.name}</h3>
          <p>${account.positioning}</p>
          <p><strong>主要受众：</strong>${account.audience}</p>
          <p><strong>推荐形式：</strong>${account.format}</p>
          <div class="account-extra" id="extra-${account.id}">
            <p><strong>当前目标：</strong>${account.goal}</p>
            <ul>${account.directions.map((item) => `<li>${item}</li>`).join("")}</ul>
          </div>
          <button class="expand-button" type="button" data-expand="${account.id}">查看运营重点</button>
        </article>
      `
    )
    .join("");

  container.querySelectorAll("[data-expand]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.expand;
      const extra = byId(`extra-${id}`);
      extra.classList.toggle("is-open");
      button.textContent = extra.classList.contains("is-open") ? "收起运营重点" : "查看运营重点";
    });
  });
}

function renderWorkflow(activeIndex = 0) {
  const steps = byId("workflowSteps");
  const detail = byId("workflowDetail");
  steps.innerHTML = workflow
    .map(
      ([title], index) => `
        <button class="step-button ${index === activeIndex ? "is-active" : ""}" type="button" data-step="${index}">
          <strong>${index + 1}</strong>
          <span>${title}</span>
        </button>
      `
    )
    .join("");

  const [title, text] = workflow[activeIndex];
  detail.innerHTML = `<h3>${title}</h3><p>${text}</p>`;

  steps.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => renderWorkflow(Number(button.dataset.step)));
  });
}

function renderAccountTabs(activeId = accounts[0].id) {
  const tabs = byId("accountTabs");
  tabs.innerHTML = accounts
    .map(
      (account) => `
        <button class="tab-button ${account.id === activeId ? "is-active" : ""}" type="button" data-account-tab="${account.id}">
          ${account.name}
        </button>
      `
    )
    .join("");

  tabs.querySelectorAll("[data-account-tab]").forEach((button) => {
    button.addEventListener("click", () => renderAccountTabs(button.dataset.accountTab));
  });

  renderAccountDetail(activeId);
}

function renderAccountDetail(activeId) {
  const account = accounts.find((item) => item.id === activeId) || accounts[0];
  byId("accountDetail").innerHTML = `
    <div class="detail-grid">
      <div class="detail-block">
        <h4>人设</h4>
        <p>${account.persona}</p>
      </div>
      <div class="detail-block">
        <h4>内容主题</h4>
        <ul>${account.directions.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h4>语气风格</h4>
        <p>${account.voice}</p>
      </div>
      <div class="detail-block">
        <h4>适合发布</h4>
        <ul>${account.suitable.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h4>不适合混入</h4>
        <ul>${account.unsuitable.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h4>常见选题</h4>
        <ul>${account.topics.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

function updateAccountOptions() {
  const platform = byId("platformSelect").value;
  const select = byId("accountSelect");
  const filtered = platform === "一稿多用" ? accounts : accounts.filter((account) => account.platform === platform);
  select.innerHTML = filtered.map((account) => `<option value="${account.name}">${account.name}</option>`).join("");
}

function currentTemplateKey() {
  const platform = byId("platformSelect").value;
  return templates[platform] ? platform : "小红书";
}

function renderTemplatePanel() {
  const key = currentTemplateKey();
  const template = templates[key];
  byId("templateHint").textContent = template.hint;
  const fields = template.columns.flatMap(([, items]) => items);
  byId("templateList").innerHTML = fields.map((item) => `<div class="template-item">${item}</div>`).join("");
}

function renderTemplateTabs(activeKey = "小红书") {
  const tabs = byId("templateTabs");
  tabs.innerHTML = Object.keys(templates)
    .map(
      (key) => `
        <button class="tab-button ${key === activeKey ? "is-active" : ""}" type="button" data-template-tab="${key}">
          ${key}
        </button>
      `
    )
    .join("");

  tabs.querySelectorAll("[data-template-tab]").forEach((button) => {
    button.addEventListener("click", () => renderTemplateTabs(button.dataset.templateTab));
  });

  const detail = byId("templateDetail");
  const template = templates[activeKey];
  detail.innerHTML = `
    <div class="template-columns">
      ${template.columns
        .map(
          ([title, items]) => `
            <div class="detail-block">
              <h4>${title}</h4>
              <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function generateBrief() {
  const platform = byId("platformSelect").value;
  const account = byId("accountSelect").value || "待选择账号";
  const topic = byId("topicInput").value.trim() || "待填写主题";
  const purpose = byId("purposeSelect").value;
  const mode = byId("modeSelect").value;
  const audience = byId("audienceSelect").value;
  const business = new FormData(byId("generatorForm")).get("business");
  const box = byId("briefBox");

  box.classList.add("is-visible");
  box.innerHTML = `
    <h4>制作简报</h4>
    <p><strong>平台：</strong>${platform}</p>
    <p><strong>账号：</strong>${account}</p>
    <p><strong>主题：</strong>${topic}</p>
    <p><strong>目标：</strong>${purpose}，面向${audience}。</p>
    <p><strong>模式：</strong>${mode}，业务承接为“${business}”。</p>
    <p><strong>提醒：</strong>公开发布前需要检查真实性、平台风险和账号人设，不写无法核实的事实。</p>
  `;
}

function renderPlanRows() {
  const rows = byId("planRows");
  rows.innerHTML = planSeed
    .map(
      (row, index) => `
        <tr>
          ${row
            .slice(0, 9)
            .map((cell) => `<td>${cell}</td>`)
            .join("")}
          <td>
            <select aria-label="第${index + 1}条内容状态">
              ${statusOptions.map((status) => `<option ${status === row[9] ? "selected" : ""}>${status}</option>`).join("")}
            </select>
          </td>
        </tr>
      `
    )
    .join("");
}

function populateTopicFilters() {
  const accountFilter = byId("topicAccountFilter");
  accountFilter.innerHTML = `<option value="全部">全部</option>${accounts
    .map((account) => `<option value="${account.name}">${account.name}</option>`)
    .join("")}`;
}

function renderTopics() {
  const platform = byId("topicPlatformFilter").value;
  const account = byId("topicAccountFilter").value;
  const items = topicItems.filter((item) => {
    const platformMatched = platform === "全部" || item.platform === platform;
    const accountMatched = account === "全部" || item.account === account;
    return platformMatched && accountMatched;
  });

  byId("topicGrid").innerHTML = items
    .map(
      (item) => `
        <article class="topic-card">
          <div class="topic-meta">
            <span class="topic-badge">${item.category}</span>
            <span class="platform-badge">${item.platform}</span>
          </div>
          <h3>${item.title}</h3>
          <p><strong>账号：</strong>${item.account}</p>
          <p><strong>受众：</strong>${item.audience}</p>
          <p><strong>角度：</strong>${item.angle}</p>
          <ul>${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
        </article>
      `
    )
    .join("");
}

function percent(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function renderReview() {
  const views = Number(byId("viewsInput").value) || 0;
  const likes = Number(byId("likesInput").value) || 0;
  const saves = Number(byId("savesInput").value) || 0;
  const comments = Number(byId("commentsInput").value) || 0;
  const messages = Number(byId("messagesInput").value) || 0;
  const consults = Number(byId("consultsInput").value) || 0;
  const saveRate = percent(saves, views);
  const commentRate = percent(comments, views);
  const messageRate = percent(messages, views);
  const consultRate = percent(consults, Math.max(messages, 1));

  const metrics = [
    ["收藏率", `${saveRate}%`, "判断内容有没有保存价值", Math.min(saveRate * 8, 100)],
    ["评论率", `${commentRate}%`, "判断结尾问题是否容易回答", Math.min(commentRate * 18, 100)],
    ["私信率", `${messageRate}%`, "判断咨询意向是否明确", Math.min(messageRate * 30, 100)],
    ["咨询转化", `${consultRate}%`, "私信里有多少是有效咨询", Math.min(consultRate, 100)],
    ["点赞数", likes, "只做参考，不单独判断好坏", Math.min(percent(likes, views) * 10, 100)],
    ["咨询数", consults, "观察是否匹配业务边界", Math.min(consults * 18, 100)]
  ];

  byId("metricGrid").innerHTML = metrics
    .map(
      ([name, value, note, width]) => `
        <article class="metric-card">
          <strong>${value}</strong>
          <p>${name}</p>
          <div class="bar-wrap"><div class="bar" style="width:${width}%"></div></div>
          <p>${note}</p>
        </article>
      `
    )
    .join("");

  const title = byId("reviewTitleInput").value.trim();
  const topic = byId("reviewTopicInput").value.trim();
  const publishTime = byId("publishTimeInput").value.trim();
  const deal = byId("dealInput").value.trim();
  const saveAdvice = saveRate >= 4 ? "收藏率表现不错，可以继续做清单型或方法型内容。" : "收藏率偏弱，下一篇要增加具体步骤、模板或可照做的判断标准。";
  const commentAdvice = comments >= 8 ? "评论数有基础，结尾可以继续设计低门槛问题。" : "评论偏少，结尾问题要更容易回答，比如让用户选A/B或说自己的阶段。";
  const messageAdvice = messages > 0 ? "已经有私信，说明主题能触发实际需求，后续要注意咨询边界。" : "暂时没有私信，可以先减少服务表达，把信任和实用价值做厚。";

  byId("analysisList").innerHTML = `
    <div class="analysis-item">
      <strong>标题判断</strong>
      <p>${title ? `当前标题是“${title}”。` : "标题未填写。"}如果能直接点出学生的具体困难，目标用户更容易判断是否相关。</p>
    </div>
    <div class="analysis-item">
      <strong>内容价值</strong>
      <p>${topic ? `主题是“${topic}”。` : "主题未填写。"}${saveAdvice}</p>
    </div>
    <div class="analysis-item">
      <strong>互动情况</strong>
      <p>${commentAdvice}</p>
    </div>
    <div class="analysis-item">
      <strong>咨询与成交</strong>
      <p>${messageAdvice} 成交情况记录：${deal || "暂无记录"}。</p>
    </div>
    <div class="analysis-item">
      <strong>下一篇调整</strong>
      <p>发布时间记录为 ${publishTime || "未填写"}。下一篇可以保留同类主题，但把开头写得更具体，并在结尾只问一个容易回答的问题。</p>
    </div>
  `;
}

function renderCompliance() {
  byId("complianceGrid").innerHTML = complianceData
    .map(
      (item) => `
        <article class="compliance-card">
          <header>
            <h3>${item.title}</h3>
          </header>
          <div class="compliance-columns">
            <div class="allow-block">
              <h4>可以做</h4>
              <ul class="compliance-list">${item.allow.map((text) => `<li>${text}</li>`).join("")}</ul>
            </div>
            <div class="deny-block">
              <h4>不能做</h4>
              <ul class="compliance-list">${item.deny.map((text) => `<li>${text}</li>`).join("")}</ul>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderSchedule() {
  byId("scheduleGrid").innerHTML = scheduleData
    .map(
      ([title, items]) => `
        <article class="schedule-card">
          <h3>${title}</h3>
          <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
      `
    )
    .join("");
}

function bindEvents() {
  byId("platformSelect").addEventListener("change", () => {
    updateAccountOptions();
    renderTemplatePanel();
  });
  byId("generateBriefBtn").addEventListener("click", generateBrief);
  byId("resetPlanBtn").addEventListener("click", renderPlanRows);
  byId("topicPlatformFilter").addEventListener("change", renderTopics);
  byId("topicAccountFilter").addEventListener("change", renderTopics);
  byId("reviewForm").addEventListener("input", renderReview);
  byId("toTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function init() {
  renderOverview();
  renderWorkflow();
  renderAccountTabs();
  updateAccountOptions();
  renderTemplatePanel();
  renderTemplateTabs();
  renderPlanRows();
  populateTopicFilters();
  renderTopics();
  renderReview();
  renderCompliance();
  renderSchedule();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
