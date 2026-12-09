(() => {
  "use strict";
  const regions = {
    header: {
      title: "页眉", en: "Header", path: "整页 → 顶部",
      use: "告诉访客这是谁的网站，并把常用入口放在容易找到的位置。",
      example: "从山形标记一直到“到店指南”，整条横带都是页眉。换到另一页，通常还会看到同一套入口。",
      prompt: "每一页顶部沿用同一个页眉。左边放山页书店的名字，右边放读书会和到店指南。"
    },
    nav: {
      title: "主导航", en: "Main Navigation", path: "整页 → 页眉 → 主导航",
      use: "把主要目的地列给访客，让人能从这里转去其他栏目。",
      example: "框里的“周末读书会”和“到店指南”是入口。左边店名和它们一起组成更大的页眉。",
      prompt: "把主导航留给“周末读书会”和“到店指南”。点前者看场次，点后者看地址。"
    },
    main: {
      title: "主内容", en: "Main Content", path: "整页 → 本页的主体",
      use: "承载访客这次专程来看、读或操作的主要内容。",
      example: "本页主体从位置提示延伸到场次与提醒。换成一本书的详情页，这片空间就该用来介绍那本书。",
      prompt: "在页眉与页脚之间按阅读顺序介绍读书会、列出场次，再补充到店前的提醒。"
    },
    breadcrumb: {
      title: "面包屑导航", en: "Breadcrumb", path: "整页 → 主内容 → 当前位置",
      use: "用一条从大到小的路径告诉访客，自己在网站的哪一层。",
      example: "“书店首页 / 周末读书会”把当前位置接到上一级。内容层次较浅的首页往往可以省略这条路径。",
      prompt: "在活动页标题上面写“书店首页 / 周末读书会”。前一项可以点回首页，最后一项显示当前页。"
    },
    hero: {
      title: "主视觉区", en: "Hero Section", path: "整页 → 主内容 → 开头的重点",
      use: "用醒目的标题、配图或主行动，把这一页最值得注意的事讲清楚。",
      example: "浅绿色这一整块包含活动标题、两本书和查看场次的入口。刚打开时能看到多少，还取决于窗口高度。",
      prompt: "活动页开头用一块浅绿色主视觉。左边介绍本周共读，右边放书封，标题下直接给出查看场次的入口。"
    },
    cta: {
      title: "行动按钮", en: "Call to Action · CTA", path: "整页 → 主内容 → 主视觉 → 下一步",
      use: "指出你最希望访客接下来做的动作，文字直接写出目的。",
      example: "“查看本周场次”会带读者到清单。它只是主视觉里的一项元素，还可以出现在活动介绍的结尾。",
      prompt: "标题下放一个醒目的“查看本周场次”按钮。点击后把本页的场次清单滚到眼前。"
    },
    section: {
      title: "内容分区", en: "Section", path: "整页 → 主内容 → 一个主题",
      use: "把围绕同一问题的内容组织在一起，用标题告诉人这一段能读到什么。",
      example: "“本周场次”连同下面两场活动构成一个分区。整个分区可以继续增加新场次。",
      prompt: "在主视觉下面增加“本周场次”分区，按时间先后列活动，把要带什么放在单独的提醒里。"
    },
    card: {
      title: "内容卡片", en: "Card", path: "整页 → 主内容 → 场次分区 → 单场活动",
      use: "将一个对象的关键信息放在一起，便于在同组对象之间浏览、比较。",
      example: "第一张卡片只介绍“林间手记”。旁边的日期时间和展开的安排都属于这一场；下一张介绍另一场。",
      prompt: "每场读书会用一张卡片，同时列出时间和书名。点击卡片里的“阅读安排”，只展开这一场的说明。"
    },
    aside: {
      title: "侧栏", en: "Sidebar", path: "整页 → 主内容旁 → 补充信息",
      use: "把对当前任务有帮助的补充内容放在主线旁边，方便按需查看。",
      example: "“来之前”提醒读者带铅笔。宽屏时它在场次旁，手机窄屏时会排在场次下面，仍然承担补充说明的作用。",
      prompt: "宽屏时把到店提醒放在场次右边。手机上将提醒排在所有场次下面，让时间和书名有足够空间。"
    },
    footer: {
      title: "页脚（页尾）", en: "Footer", path: "整页 → 底部",
      use: "让读到底的人找到长期有效的信息，例如营业时间、地址、联系方式或常用链接。",
      example: "深绿色底栏放店名、地址与营业时间，读完所有活动仍能找到怎样到店。",
      prompt: "每页最下面共用一个页脚。把店址和营业时间写成文字，在手机上也能换行读全。"
    }
  };

  const page = document.querySelector("#book-page");
  const chooser = document.querySelector("#an-jump");
  const toggle = document.querySelector("#labels-toggle");
  const mobileNote = document.querySelector("#mobile-readout");
  const advice = document.querySelector("#an-advice");
  const pins = Array.from(page.querySelectorAll("[data-pin]"));
  const visitorLinks = Array.from(page.querySelectorAll("a[href]"), link => [link, link.getAttribute("href")]);
  const visitorSummaries = page.querySelectorAll("summary");
  let selected = "header";

  function setMarked(marked) {
    page.classList.toggle("is-marked", marked);
    const bookMode = marked ? "study" : "shop";
    if (history.state?.bookMode !== bookMode) history.replaceState({ ...history.state, bookMode }, "");
    toggle.setAttribute("aria-pressed", String(marked));
    toggle.textContent = marked ? "隐藏标注" : "显示标注";
    for (const [link, href] of visitorLinks) {
      if (marked) link.removeAttribute("href");
      else link.setAttribute("href", href);
    }
    for (const summary of visitorSummaries) summary.inert = marked;
    if (!marked) mobileNote.hidden = true;
  }

  function selectRegion(key, { updateAddress = true, showMobile = true } = {}) {
    if (!Object.hasOwn(regions, key)) return;
    const part = regions[key];
    selected = key;
    chooser.value = key;
    for (const pin of pins) {
      const active = pin.dataset.pin === key;
      pin.setAttribute("aria-pressed", String(active));
      pin.parentElement.classList.toggle("selected", active);
    }
    for (const [target, field] of [["an-location", "path"], ["an-name", "title"], ["an-english", "en"],
      ["an-use", "use"], ["an-example", "example"], ["an-prompt", "prompt"]]) {
      document.getElementById(target).textContent = part[field];
    }
    window.renderTermAdvice?.(advice, key);
    mobileNote.querySelector("b").textContent = part.title;
    mobileNote.querySelector("span").textContent = part.use;
    mobileNote.hidden = !showMobile;
    if (updateAddress && location.hash !== "#" + key) history.replaceState(history.state, "", "#" + key);
  }

  page.addEventListener("click", event => {
    if (!page.classList.contains("is-marked")) return;
    const region = event.target.closest("[data-region]");
    if (!region) return;
    event.preventDefault();
    selectRegion(region.dataset.region);
  });
  chooser.addEventListener("change", () => {
    setMarked(true);
    selectRegion(chooser.value);
  });
  toggle.addEventListener("click", () => setMarked(!page.classList.contains("is-marked")));
  document.querySelector("#find-region").addEventListener("click", () => {
    setMarked(true);
    selectRegion(selected);
    const pin = pins.find(button => button.dataset.pin === selected);
    pin.focus({ preventScroll: true });
    pin.parentElement.scrollIntoView({block: "start"});
  });
  function selectFromHash() {
    const key = location.hash.slice(1);
    if (Object.hasOwn(regions, key)) {
      setMarked(true);
      selectRegion(key, { updateAddress: false });
    }
  }
  const storedView = history.state?.bookMode;
  const startMarked = storedView ? storedView === "study" : new URLSearchParams(location.search).get("view") !== "shop";
  setMarked(startMarked);
  selectRegion("header", { updateAddress: false, showMobile: false });
  if (startMarked) selectFromHash();
  window.addEventListener("hashchange", selectFromHash);

  const questions = [
    { query: "我想让整站每页顶部都出现店名和栏目入口，该让 AI 改哪里？",
      choices: ["header", "hero", "footer"], answer: "header", why: "整条顶部横带属于页眉，主导航和店名都能放在里面。" },
    { query: "我只想改“查看本周场次”的文字和点击去向，该指出哪个元素？",
      choices: ["nav", "cta", "main"], answer: "cta", why: "访客的下一步由行动按钮引导，可以单独描述它的文字和去向。" },
    { query: "想把“带一支铅笔”的提醒移到场次下面，应该指定哪一块在手机上换位置？",
      choices: ["card", "section", "aside"], answer: "aside", why: "这条补充信息在侧栏里。调整侧栏的排法，就能保留场次清单的阅读顺序。" }
  ];
  const question = document.querySelector("#question");
  const answers = document.querySelector("#answers");
  const feedback = document.querySelector("#quiz-result");
  const next = document.querySelector("#next-question");
  let questionIndex = 0;
  function renderQuestion() {
    const item = questions[questionIndex];
    question.textContent = item.query;
    feedback.textContent = "";
    next.hidden = true;
    const buttons = item.choices.map(key => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = regions[key].title;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        for (const option of answers.children) option.setAttribute("aria-pressed", String(option === button));
        if (key === item.answer) {
          feedback.textContent = "答对了。" + item.why;
          next.textContent = questionIndex === questions.length - 1 ? "从头再练一次" : "下一题 →";
          next.hidden = false;
        } else {
          feedback.textContent = regions[key].title + "的作用是" + regions[key].use.replace(/。$/, "") + "。再选一项试试。";
          next.hidden = true;
        }
      });
      return button;
    });
    answers.replaceChildren(...buttons);
  }
  next.addEventListener("click", () => {
    questionIndex = (questionIndex + 1) % questions.length;
    renderQuestion();
    answers.firstElementChild.focus();
  });
  renderQuestion();
})();
