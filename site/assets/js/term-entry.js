(() => {
  "use strict";
  const id = new URLSearchParams(location.search).get("id");
  const terms = new Map((window.FIELD_GUIDE_CATALOG || []).filter(item => item.type === "term").map(item => [item.id, item]));
  const entry = terms.get(id);
  const get = key => document.getElementById(key);
  if (!entry) {
    if (id) get("entry-status").textContent = "这个地址没有对应的词条。可以去目录按中文、英文或日常说法重新找。";
    return;
  }
  if (!entry.url.startsWith("terms/entry/")) {
    location.replace("../../" + entry.url);
    return;
  }
  const groups = { web: "通用网页", h5: "移动网页", mp: "微信小程序", base: "网页基础", motion: "动效与视觉" };
  document.title = entry.title + " · 网页表达课";
  get("entry-group").textContent = groups[entry.group];
  get("entry-phrase").textContent = "“" + entry.phrases[0] + "”";
  get("entry-name").textContent = entry.title;
  get("entry-en").textContent = entry.en;
  get("entry-explanation").textContent = entry.summary;
  get("entry-prompt").textContent = entry.prompt;
  const related = get("entry-related");
  for (const otherId of entry.related) {
    const other = terms.get(otherId);
    if (!other) continue;
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "../../" + other.url;
    a.textContent = other.title;
    li.append(a);
    related.append(li);
  }
  related.closest("nav").hidden = !related.children.length;
  get("entry-fallback").hidden = true;
  get("entry").hidden = false;

  function basicLab(host) {
    const instruction = document.createElement("p");
    instruction.textContent = entry.demo;
    host.append(instruction);
    const stage = document.createElement("div");
    stage.className = "basic-stage";
    host.append(stage);
    const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
    if (id === "hover-state") {
      const book = make("a", "山间植物志 · 书目介绍");
      book.href = "#book-note";
      book.className = "hover-book";
      const note = make("p", "作者把沿途遇到的 24 种植物写成了一本口袋手册。");
      note.id = "book-note";
      note.hidden = true;
      book.addEventListener("click", event => {
        event.preventDefault();
        note.hidden = !note.hidden;
        book.setAttribute("aria-expanded", String(!note.hidden));
      });
      book.setAttribute("aria-expanded", "false");
      book.setAttribute("aria-controls", note.id);
      stage.append(book, note);
    } else if (id === "focus-visible") {
      const collection = make("p", "先点一本书，再按 Tab，观察外框移到哪里。");
      collection.setAttribute("role", "status");
      for (const title of ["山间植物志", "沿海手记", "夜读地图"]) {
        const button = make("button", title);
        button.type = "button";
        button.addEventListener("click", () => { collection.textContent = "选中了《" + title + "》。"; });
        stage.append(button);
      }
      stage.append(collection);
    } else {
      const submit = make("button", id === "active-state" ? "预订座位" : "确认预约");
      submit.type = "button";
      const status = make("p", id === "active-state" ? "还没有提交预订。" : "请先选择日期。");
      status.setAttribute("role", "status");
      submit.addEventListener("click", () => { status.textContent = "示例预约已确认。"; });
      if (id === "disabled-state") {
        const date = document.createElement("select");
        date.id = "booking-date";
        const label = make("label", "到店日期");
        label.htmlFor = date.id;
        date.append(new Option("请选择", ""), new Option("周六", "sat"), new Option("周日", "sun"));
        submit.disabled = true;
        date.addEventListener("change", () => {
          submit.disabled = !date.value;
          status.textContent = date.value ? "日期已选择，可以确认预约。" : "请先选择日期。";
        });
        stage.append(label, date);
      }
      stage.append(submit, status);
    }
  }
  if (entry.demo) {
    const host = get("demo-host");
    if (entry.demoTitle) {
      get("demo-heading").textContent = "动手比较";
      const instruction = document.createElement("p");
      instruction.textContent = entry.demo;
      const action = document.createElement("a");
      action.className = "button";
      action.href = "../../" + entry.demoUrl;
      action.textContent = entry.demoTitle + " →";
      host.append(instruction, action);
    } else if (["hover-state", "focus-visible", "active-state", "disabled-state"].includes(id)) {
      basicLab(host);
    } else if (window.renderTermLab) {
      window.renderTermLab(host, id);
    }
    get("demo").hidden = !host.children.length;
    if (!get("demo").hidden && location.hash === "#demo") {
      requestAnimationFrame(() => get("demo").scrollIntoView());
    }
  }
})();
