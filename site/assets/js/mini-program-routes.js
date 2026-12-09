(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const activities = [
    { id: "woods", day: "saturday", title: "《林间手记》共读", time: "周六 10:30", place: "二楼阅读桌" },
    { id: "river", day: "sunday", title: "《河流来信》共读", time: "周日 14:00", place: "一楼靠窗桌" }
  ];

  function activityCard(activity) {
    const card = byId("mini-component-template").content.firstElementChild.cloneNode(true);
    ["title", "time", "place"].forEach((name) => {
      card.querySelector("[data-mini-property='" + name + "']").textContent = activity[name];
    });
    return card;
  }

  function setupRouter() {
    const panel = byId("mini-route-panel");
    const stackView = byId("mini-route-stack");
    const feedback = byId("mini-route-feedback");
    const back = byId("mini-route-back");
    const packageState = byId("mini-package-state");
    const packageCount = byId("mini-package-count");
    const log = byId("mini-route-log");
    const logFrame = byId("mini-route-log-frame");
    const labels = { list: "活动列表", detail: "活动详情", booking: "活动报名" };
    const summaries = { cold: "等待第一次进入详情", loading: "正在准备活动分包", ready: "已准备，可继续使用" };
    let pages;
    let fetchTimer;
    let packageLoads;

    function current() {
      return pages[pages.length - 1];
    }

    function logAction(page, hook) {
      const entry = document.createElement("li");
      const code = document.createElement("code");
      code.textContent = hook;
      entry.append(labels[page] + " · ", code);
      log.append(entry);
      if (log.childElementCount > 32) log.firstElementChild.remove();
      logFrame.scrollTop = logFrame.scrollHeight;
    }

    function showPackage(state, note = "") {
      packageState.dataset.state = state;
      packageState.textContent = summaries[state];
      packageCount.textContent = "本轮模拟加载 " + packageLoads + " 次" + note;
    }

    function showStack() {
      stackView.replaceChildren(...pages.map(({ kind }, index) => {
        const step = document.createElement("li");
        const currentPage = index === pages.length - 1;
        step.textContent = labels[kind] + (currentPage ? " · 当前" : "");
        if (currentPage) step.setAttribute("aria-current", "page");
        return step;
      }));
    }

    function showList(page) {
      const filter = byId("mini-route-filter");
      const list = byId("mini-route-activities");
      filter.value = page.filter;
      function showActivities() {
        const relevant = activities.filter(({ day }) => page.filter === "all" || page.filter === day);
        list.replaceChildren(...relevant.map((activity) => {
          const item = document.createElement("li");
          const button = document.createElement("button");
          button.id = "mini-route-" + activity.id;
          button.type = "button";
          button.append(activityCard(activity));
          button.addEventListener("click", () => openActivity(activity));
          item.append(button);
          return item;
        }));
      }
      filter.addEventListener("change", () => {
        page.filter = filter.value;
        showActivities();
      });
      showActivities();
    }

    function showDetail(page) {
      byId("mini-route-heading").textContent = page.activity.title;
      panel.querySelector(".mini-detail-slot").textContent = page.activity.time + " · " + page.activity.place;
      const book = byId("mini-route-book");
      book.textContent = page.confirmed ? "打开报名结果" : "打开报名页";
      book.addEventListener("click", () => {
        push({ kind: "booking", detail: page }, "已打开报名页，详情留在下面一层。");
      });
    }

    function showBooking(page) {
      const detail = page.detail;
      const attendance = byId("mini-route-party");
      const submit = byId("mini-route-submit");
      panel.querySelector(".mini-detail-slot").textContent = detail.activity.title + " · " + detail.activity.time;
      attendance.value = detail.party;
      function showResult() {
        attendance.disabled = detail.confirmed;
        submit.setAttribute("aria-disabled", String(detail.confirmed));
        if (detail.confirmed) {
          submit.textContent = "模拟报名已确认";
          feedback.textContent = "已确认 " + detail.party + " 人 · " + detail.activity.place + "。";
        }
      }
      attendance.addEventListener("change", () => { detail.party = attendance.value; });
      panel.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        if (detail.confirmed) return;
        detail.confirmed = true;
        showResult();
      });
      showResult();
    }

    function render(message, focusTarget) {
      const page = current();
      panel.dataset.page = page.kind;
      panel.replaceChildren(byId("mini-" + page.kind + "-page").content.cloneNode(true));
      panel.querySelector("h3").id = "mini-route-heading";
      back.hidden = pages.length === 1;
      feedback.textContent = message;
      if (page.kind === "list") showList(page);
      if (page.kind === "detail") showDetail(page);
      if (page.kind === "booking") showBooking(page);
      showStack();
      if (focusTarget) byId(focusTarget)?.focus({ preventScroll: true });
    }

    function push(page, message) {
      logAction(current().kind, "onHide");
      pages.push(page);
      logAction(page.kind, "onLoad");
      logAction(page.kind, "onShow");
      render(message, "mini-route-heading");
    }

    function openActivity(activity) {
      if (fetchTimer) return;
      const detail = { kind: "detail", activity, party: "1", confirmed: false };
      if (packageLoads) {
        showPackage("ready", " · 本次复用");
        push(detail, "活动分包已就绪。");
        return;
      }
      showPackage("loading", " · 正在准备");
      feedback.textContent = "正在模拟加载活动分包。";
      byId("mini-route-filter").disabled = true;
      panel.querySelectorAll("li button").forEach((button) => button.setAttribute("aria-disabled", "true"));
      fetchTimer = window.setTimeout(() => {
        fetchTimer = undefined;
        packageLoads += 1;
        showPackage("ready");
        push(detail, "活动分包已就绪，进入详情。");
      }, 430);
    }

    function reset(restoreFocus = false) {
      window.clearTimeout(fetchTimer);
      fetchTimer = undefined;
      pages = [{ kind: "list", filter: "all" }];
      packageLoads = 0;
      log.replaceChildren();
      logAction("list", "onLoad");
      logAction("list", "onShow");
      showPackage("cold");
      render("从活动列表出发。", restoreFocus ? "mini-route-filter" : null);
    }

    back.addEventListener("click", () => {
      if (pages.length === 1) return;
      const removed = pages.pop();
      const shown = current();
      logAction(removed.kind, "onUnload");
      logAction(shown.kind, "onShow");
      if (shown.kind === "list") {
        render("已返回列表，上次的筛选仍然保留。", "mini-route-" + removed.activity.id);
      } else {
        render("已返回这场活动的详情。", "mini-route-book");
      }
    });
    byId("mini-route-reset").addEventListener("click", () => reset(true));
    reset();
  }

  function setupComponents() {
    const samples = byId("mini-component-samples");
    const status = byId("mini-component-status");
    let order = [...activities];

    function render() {
      samples.replaceChildren(...order.map(activityCard));
      status.textContent = "第一张 · " + order[0].title + "，第二张 · " + order[1].title;
    }

    byId("mini-component-swap").addEventListener("click", () => {
      order = [...order].reverse();
      render();
    });
    render();
  }

  function setupCapsule() {
    const frame = byId("mini-capsule-frame");
    const reserve = byId("mini-capsule-reserve");
    const status = byId("mini-capsule-status");
    const title = frame.querySelector(".mini-capsule-title");
    const platform = frame.querySelector(".mini-capsule-platform");

    function render() {
      const selected = document.querySelector("input[name='mini-capsule-width']:checked");
      frame.dataset.width = selected.value;
      frame.dataset.reserve = String(reserve.checked);
      if (reserve.checked) {
        status.textContent = title.scrollWidth > title.clientWidth
          ? "已预留空间，长标题显示省略号。"
          : "已预留空间，标题仍能完整显示。";
        return;
      }
      const text = document.createRange();
      text.selectNodeContents(title);
      const overlaps = text.getBoundingClientRect().right > platform.getBoundingClientRect().left;
      status.textContent = overlaps ? "标题和右上角系统区域重叠了。" : "这个宽度下，标题暂时没有碰到系统区域。";
    }

    document.querySelector("#mp-capsule .mini-stage").addEventListener("change", render);
    window.addEventListener("resize", render);
    render();
  }

  document.querySelectorAll("[data-mini-demo]").forEach((demo) => { demo.hidden = false; });
  setupRouter();
  setupComponents();
  setupCapsule();
})();
