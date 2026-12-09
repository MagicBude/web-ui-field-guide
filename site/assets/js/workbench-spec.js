(() => {
  const structures = [
    ["cycle", "周期（Cycle）", "离下一个固定节点还有多久？", "先放下个节点与日期，再给能修改日期的入口。"],
    ["ledger", "台账（Ledger）", "每天积累了多少，和之前相比怎样？", "把今天能追加的一笔与最近的汇总放在一起。"],
    ["state", "当前状态（State）", "我关心的这件事此刻怎么样？", "让当前状态醒目，紧接一个可改变状态的动作。"],
    ["runbook", "步骤清单（Runbook）", "今天该按什么顺序完成？", "先放下一步，完成后把已经做过的步骤收进记录。"],
    ["care", "照料（Care）", "我照料的对象今天发生了什么？", "先用名字区分对象，各自显示最近一次由谁记录。"],
    ["feed", "信息流（Feed）", "有哪些和我有关的新事情？", "保留来源与时间，给筛选和调整关注范围的入口。"],
    ["operation", "经营（Operation）", "卖出、采购或退回后还剩多少？", "并排看本期变动和余额，点进一项可看相关流水。"],
    ["pipeline", "流程（Pipeline）", "什么事情正在往下走，卡在哪一步？", "按阶段列出同一批对象，点进一项能继续处理。"],
    ["registry", "名录（Registry）", "我怎样找对某个具体对象？", "从搜索与筛选进入列表，打开编号对应的档案。"],
    ["console", "控制台（Console）", "什么正在运行，我能干预哪一步？", "先露出异常和待操作项，点进运行记录再确认动作。"],
    ["monitor", "监控（Monitor）", "数据哪里异常，怎样找到细节？", "在总览放变化量和异常提示，可按范围下钻到记录。"]
  ];

  // 场景、建议结构、对象、使用者、首屏问题、动作、写入者、空状态、验收。
  const examples = {
    personal: [
      ["经期记录", "cycle", "本人留存的一次开始日期", "本人在想回看记录时打开", "最近一次自己标记的开始日期是什么？", "点选日期并保存，回到自己的日期清单", "开始日期由本人选择，清单按日期排列", "当前尚无记录，可以登记第一天；不推算身体情况", "登记 12 月 8 日，回到列表能看到日期和记录时间。"],
      ["健身记录", "ledger", "一组完成的训练", "训练者在动作结束时打开", "这个动作上次用了几组、怎样完成？", "选择动作并记一组，返回当天训练", "组数由训练者确认，系统记录动作和日期，由历史记录计算周汇总", "没有历史时显示“开始今天的第一组”，不造一条上次成绩", "记录深蹲 1 组，当前训练新增一条，回顾页当天组数加 1。"],
      ["睡眠记录", "ledger", "本人补记的一晚作息", "本人早起后打开约一分钟", "昨天记下的入睡、起床分别是几点？", "补上一晚的时间，打开本周回顾", "两个时间均由本人填写，图中缺失的日期保留空位", "没有记录时给“记下一晚”入口，不绘制默认睡眠时长", "记下 23:00 和次日 07:00，周图只在对应日期新增一点。"],
      ["考试准备", "runbook", "一项要复习的任务", "备考者晚上坐到桌前打开", "距考试还剩几天？今晚先做哪一道？", "打开并完成一道错题，回到待复习清单", "考试日期和题目由备考者输入，完成由点选写入，剩余天数由日期计算", "先登记考试日期或第一道错题，已做完时给回顾入口", "加入两道题，完成第一道后下一张显示第二道，回顾里保留第一道。"],
      ["英语学习", "runbook", "一个待复习的词", "学词的人通勤时打开", "今天还要复习哪些词？", "标记一个词“还不熟”，稍后从待练词里找回", "词表可导入；是否熟悉由学习者点选；待练清单从标记筛出", "没有导入词表时给手动添加和导入入口", "把 tree 标记为“还不熟”，返回时它仍在待练清单中。"],
      ["宠物照料", "care", "一只宠物的一次日常记录", "照料者做完一件照料事项后打开", "小点这次有无新增照料记录？", "选中小点并记录体重，随后可以换到另一只", "动物名称和体重由照料者输入，系统保存记录时间", "先登记宠物名字，未量体重时显示待记录", "给小点新增体重，换到米粒时历史项目不变。"],
      ["婴幼儿照料", "care", "经家庭成员同意记录的喂养时间", "参与照料的人交接时打开", "上一条喂养记录是由谁在几点添加的？", "添加喂养时间，回到家庭交接清单", "照料人输入时间与记录内容，系统记下录入者", "没有记录时可添加，不填默认的喂养间隔", "照料者 A 记 08:20，另一个可访问的照料者能看到时间与录入者。"],
      ["陪学", "care", "孩子同意纳入回顾的一件作品", "孩子和家长一起回顾时打开", "孩子这周愿意给家长看哪一件作品？", "孩子选一幅画放到周回顾，还能撤回", "作品和说明由孩子选择，系统保存加入时间", "没有愿意分享的作品时保持空白，并支持以后再添加", "加入一幅画后在周回顾可见，撤回后周回顾不再显示。"],
      ["家庭饮食", "runbook", "今晚计划做的一道菜", "负责买菜或做饭的人出门前打开", "今晚定了哪道菜，还缺什么食材？", "选一道菜，把缺少的食材加入购物清单", "家人选菜和更新已备食材，缺项由配料与已备食材比较得到", "未选菜时显示“挑一道菜”，同时允许手动添加购物项", "选番茄炒蛋且只标记有鸡蛋，清单显示番茄并允许勾为已买。"],
      ["财经阅读", "feed", "一篇带来源和时间的公开报道", "本人选择信息主题时打开", "关注主题里有哪些带可核对来源的报道？", "取消一个主题并返回阅读列表", "报道来自新闻来源；关注由本人选择；列表按关注过滤", "未关注主题给选择入口，来源不可用时标注并保留已有报道", "取消能源主题，只过滤该主题，保留其他主题的来源和日期。"],
      ["小店经营", "operation", "一笔入账或一项货品", "经营者收摊时打开核账", "今天记入多少钱，哪些货还剩不多？", "补一笔收入，返回当日流水", "流水由经营者录入，收入由该日有效记录汇总", "没有流水时显示“记第一笔”，不能把未记录误报成零收入", "新增 20 元收入，列表显示原款项，汇总增加 20 元。"],
      ["独居生活", "ledger", "本人愿意写的一件近况", "本人想记事或月底回顾时打开", "本月记下了哪几件小事？", "加一条小事，再按时间找回来", "内容由本人写，系统保存选中的日期，回顾按日期筛选", "没有近况时显示轻量的记录入口，允许跳过", "添加“周六去图书馆”，本月时间线在选定日期显示该句。"]
    ],
    system: [
      ["客户关系管理（CRM）", "pipeline", "一条仍在推进的商机", "销售早班处理停滞商机，主管看整体进度", "有几条商机超过约定时间没跟进？", "打开业务清单和商机详情，登记下次联系日，再回原清单", "最近联系由销售登记，停滞天数从日期计算", "没有商机时给登记入口，全跟进时显示“暂时没有停滞商机”", "一条超期商机登记今日联系，返回后离开停滞筛选，沟通历史新增记录。"],
      ["AI 任务控制台", "console", "一个助手的一次运行", "值班员查看失败，维护者检查配置", "昨晚失败的任务里，哪些需要处理？", "从失败列表打开运行记录，发起一次重试，再回原列表", "任务调度系统写入状态和时间，值班员发起重试，计算当日失败数", "未连接调度系统时显示接入提示，不显示全部成功", "模拟一次运行失败，失败列表可打开该运行。点重试后，原运行记录仍可查。"],
      ["数据看板（BI）", "monitor", "一个按时段汇总的指标", "运营在晨会前找异常，分析员查看明细", "哪些指标偏离了今天设置的范围？", "点异常走到指标详情，切换时段再返回总览", "外部业务系统提供明细，聚合程序计算每个时段的值", "没有接入源时显示接入状态，有源但无记录时说明所选时段", "一条异常明细出现时，点该指标进入相同时段，返回仍保留日期。"],
      ["智慧工厂", "monitor", "一台发出告警的设备", "值班人员在交接班查看设备，维修员查看故障", "哪台设备现在仍有告警？", "从告警行打开设备详情，建维修单再回告警列表", "监测系统写入设备编号和告警时刻；维修员写处理情况", "设备未接入时亮出接入状态，已接入却无新告警可以说明待确认范围", "创建一条告警后，详情里的编号和时间与列表一致，新工单可回查。"],
      ["进销存（ERP）", "operation", "一种可补货的商品", "采购在开工时查货，库管审核变动", "哪些货低于安全库存，还能从哪批补上？", "进入低库选项，核对在途数量并建立补货草稿", "仓储系统记录变动，采购写入到货安排，余额从流水汇总", "库存源未接入时给接入或导入入口，不标记零库存", "入库 5 件后，选中商品余额增加 5，且可打开对应流水。"],
      ["电商后台", "operation", "一张待发的订单", "发货员处理订单，客服回看订单详情", "还有多少订单待发？", "筛出待发订单，核对数量后登记发货并回到列表", "订单系统写入订单行，发货员确认发出时间，待发总数由状态计算", "没有待发订单时显示已处理；订单源没连上则给状态和重试", "只有 1 张待发时登记发货，待发列表变空，查全部仍能找到。"],
      ["项目管理", "pipeline", "一项会被复核的任务", "成员开始处理当天任务，负责人复核", "今天分给我的任务还有哪些？", "从我的列表打开任务，提交结果，再返回待办", "负责人写任务和责任人，提交者写结果，系统记录提交时间", "暂无分配时显示“当前没有我的待办”，给全部任务入口", "提交一项任务后，它离开我的待处理，显示在待复核列表。"],
      ["内容创作", "pipeline", "一篇待校对稿件", "编辑处理今天的草稿，作者回看修改", "哪篇稿件需要今天校对或排期？", "选草稿、校对、设发布时间，再回排期清单", "作者写稿，编辑写校对信息和排期，状态由流程事件更新", "还没有稿件时给建立草稿入口；暂未排期单独显示", "校对一篇并设置日期后，草稿列表里它退出，排期页出现一次。"],
      ["知识库、素材库", "registry", "一份需要按版本查找的资料", "团队成员查资料，维护人员补标签", "我需要的资料最近一次版本是什么？", "用关键词筛结果，打开版本和更新时间", "维护者提供标签、文件系统写更新时间，搜索从索引读取", "还未导入时给首批导入入口，无匹配时提示去掉筛选", "用关键词找一份海报，详情显示同名资料的版本、更新时间和标签。"],
      ["运营后台", "monitor", "一个需要回查报名的活动", "运营在开工时看报名变化，协作者补异常表单", "哪个活动新报名有漏填资料？", "点活动看报名数并打开漏填记录", "用户填报名表，系统记录活动与提交时间，漏填由字段检查得出", "尚无报名时保留活动详情并提示开放报名", "提交一条缺资料的示例报名，活动总数增加，漏填名单出现一条。"],
      ["教务", "registry", "一门课的一份待批作业", "老师阅作业，助教查看进度", "今天优先处理哪些待批作业？", "打开课程、筛待批、写反馈后返回原筛选", "学生提交作业，教师写反馈，待批状态由提交和批阅结果确定", "还没有作业时说明可从发布任务开始；已批完独立说明", "批完一份后待批列表少一项，课程历史仍能打开反馈。"],
      ["诊所事务", "registry", "一条已预约的到场登记", "前台核对预约，负责人看办理状态", "还有哪些预约没有办理到场登记？", "按预约单号定位并登记到场", "预约来源写预约时间，前台写到场状态，系统保存登记时间", "来源没接上时标明状态与去向，不能误报没有预约", "给一条预约登记到场，列表状态更新，可回查首次登记时间。"],
      ["持仓记录", "monitor", "一笔按时点留存的持仓记录", "记录人查看昨日记录，其他查看者核对来源", "选定时点保存了哪些记录？", "筛选日期，打开一条并检查金额与原记录", "持仓由记录人或外部台账写入，时间区间由选择条件决定", "没有记录时给说明或数据来源入口", "加一条 12 月 8 日记录，切到别的日期查不到，切回来还能核对来源。"],
      ["客服工单", "pipeline", "一张需要指派或处理的维修工单", "值班员早班派单，维修员后来补处理记录", "还有 3 张待派，最早的一张来自昨天。值班员应先看哪张？", "打开待派列表和工单详情，选择维修员确认，再回待派筛选", "报修人写描述，创建时刻由系统记，设备目录从外部接入，待派数和最早时间从工单计算", "从未有工单时显示“登记第一张”；已有历史但派完时显示“待派已清空”；设备来源不可用时允许先留描述", "创建两张工单，指派较早的一张，回到待派列表应只剩一张，首屏数量从 2 变成 1。"],
      ["招聘", "pipeline", "一名待推进的候选人", "招聘人员安排面试，面试官查看时间", "哪些候选人的面试还没安排？", "打开候选人详情，选一个时间，再回待安排", "招聘人员填写时间，候选人资料来自登记记录，状态随安排结果更新", "没有候选人时给录入入口；全部已安排时可切去查看排期", "给候选人设置面试时间，待安排名单减少一位，面试官能看到时间。"],
      ["办公审批", "pipeline", "一张等待审批的申请", "审批人每天查看待审，申请人查看流转结果", "最早一张待审的申请等了多久？", "打开待审单、看附件、提交决定，再回待我审", "申请者填写内容，审批人写决定，系统记录提交和办结时间", "无待审时显示“你的待办已清空”，可查看已审批", "通过一张测试申请后离开待我审，申请人能看到决定及时间。"]
    ]
  };

  const fieldIds = ["object", "reader", "first-screen", "action", "writer", "empty", "check"];
  const fields = fieldIds.map(id => document.getElementById("wb-" + id));
  const form = document.getElementById("wb-form");
  const structureMenu = document.getElementById("wb-structure");
  const scenarioMenu = document.getElementById("wb-scenario");
  const sceneStatus = document.getElementById("wb-scene-status");
  const result = document.getElementById("wb-result");
  const outputStatus = document.getElementById("wb-output-status");
  const copy = document.getElementById("wb-copy");
  const download = document.getElementById("wb-download");
  let domain = "system";

  function draftFor(mode, index) {
    const [, structure, ...fields] = examples[mode][index];
    return { index, structure, fields, result: "" };
  }

  const drafts = {
    personal: draftFor("personal", 1),
    system: draftFor("system", 13)
  };

  function appendOptions(menu, values) {
    menu.replaceChildren(...values.map(([value, label]) => new Option(label, value)));
  }

  function renderStructure() {
    const [, , question, example] = structures.find(([key]) => key === drafts[domain].structure);
    document.getElementById("wb-structure-question").textContent = question;
    document.getElementById("wb-structure-example").textContent = example;
  }

  function renderScenario() {
    const [title, structure, object, , question] = examples[domain][drafts[domain].index];
    const [, structureTitle] = structures.find(([key]) => key === structure);
    document.getElementById("wb-scenario-note").textContent =
      title + "围绕" + object + "。可从" + structureTitle + "开始，先回答“" + question + "”";
  }

  function renderDraft() {
    const draft = drafts[domain];
    fields.forEach((field, index) => {
      field.value = draft.fields[index];
    });
  }

  function renderResult(message = "") {
    result.value = drafts[domain].result;
    copy.disabled = !result.value;
    download.disabled = !result.value;
    outputStatus.textContent = message;
  }

  function renderMode() {
    const draft = drafts[domain];
    const personal = domain === "personal";
    const label = document.getElementById("wb-scenario-label");
    label.textContent = personal ? "12 个个人起点" : "16 个业务场景";
    appendOptions(scenarioMenu, examples[domain].map(([title], index) => [String(index), title]));
    scenarioMenu.value = String(draft.index);
    structureMenu.value = draft.structure;
    sceneStatus.textContent = "";
    renderStructure();
    renderScenario();
    renderDraft();
    renderResult();
  }

  function updateDraft() {
    drafts[domain].fields = fields.map(field => field.value);
    drafts[domain].result = "";
    renderResult();
  }

  function fillFromScenario(replace) {
    const [, , ...values] = examples[domain][drafts[domain].index];
    let changed = 0;
    fields.forEach((field, index) => {
      if (!replace && field.value.trim()) return;
      if (field.value !== values[index]) {
        field.value = values[index];
        changed++;
      }
    });
    if (changed) updateDraft();
    sceneStatus.textContent = changed
      ? (replace ? "已替换当前用途的示例输入。" : "已用示例补入 " + changed + " 项，其他输入已保留。")
      : "没有需要填入的空白项，或当前内容与示例相同。";
  }

  appendOptions(structureMenu, structures.map(([value, label]) => [value, label]));
  for (const choice of document.querySelectorAll('input[name="wb-domain"]')) {
    choice.addEventListener("change", () => {
      domain = choice.value;
      renderMode();
    });
  }
  scenarioMenu.addEventListener("change", () => {
    const draft = drafts[domain];
    draft.index = Number(scenarioMenu.value);
    draft.structure = examples[domain][draft.index][1];
    structureMenu.value = draft.structure;
    renderScenario();
    renderStructure();
    updateDraft();
    sceneStatus.textContent = "已预览该场景，草稿内容仍保留。";
  });
  structureMenu.addEventListener("change", () => {
    drafts[domain].structure = structureMenu.value;
    renderStructure();
    updateDraft();
  });
  document.getElementById("wb-fill").addEventListener("click", () => fillFromScenario(false));
  document.getElementById("wb-replace").addEventListener("click", () => fillFromScenario(true));
  form.addEventListener("input", updateDraft);
  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const field of fields) field.value = field.value.trim();
    updateDraft();
    if (!form.reportValidity()) return;

    const personal = domain === "personal";
    const purpose = personal ? "在手机浏览器打开的个人或家庭工作台" : "帮助团队完成一项业务的工作台";
    const [, structure] = structures.find(([key]) => key === drafts[domain].structure);
    const blocks = fields.map(field => field.labels[0].textContent + "\n" + field.value);
    const layout = personal
      ? "列出打开时的显示顺序、记录入口和怎样回看。说明是本人填写还是由其他来源更新，选择这项任务必需的入口。"
      : "列出总览、列表和详情如何衔接。若一屏就能办完，可以在同一屏内保留对应区域。分别说明谁能查看、谁能修改，以及执行后如何回到原筛选。";
    drafts[domain].result = [
      "工作台规格",
      "请根据下面的要求做一张能在浏览器中操作的" + purpose + "。首屏采用" + structure + "。演示数据请标明来源。",
      ...blocks,
      "页面和入口\n" + layout,
      "交付要求\n给一份可操作的初版，说明怎样打开。用上面的验收步骤重做一次，交代可观察的结果以及数据为空时的路径。"
    ].join("\n\n");
    renderResult("已生成规格。可复制给 AI 或下载 TXT。");
    result.focus();
    result.scrollTop = 0;
  });
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(result.value);
      outputStatus.textContent = "已复制规格。";
    } catch {
      result.focus();
      result.select();
      outputStatus.textContent = "已选中文本，可以按 Ctrl+C 或用系统的复制操作。";
    }
  });
  download.addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([result.value], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "工作台规格.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    outputStatus.textContent = "已发起 TXT 下载。";
  });

  renderMode();
  document.getElementById("wb-workflow").hidden = false;
  document.getElementById("wb-output-actions").hidden = false;
})();
