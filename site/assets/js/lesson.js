(() => {
  "use strict";

  const products = [
    { id: "A-10", purpose: "工件定位", size: "24 × 12 mm", mount: "螺钉固定" },
    { id: "B-20", purpose: "距离检测", size: "32 × 18 mm", mount: "支架固定" },
    { id: "C-30", purpose: "流水计数", size: "40 × 20 mm", mount: "导轨固定" }
  ];
  const observation = {
    detail: "详情页（Detail page）给一款型号单独一页。点开 B-20 时，列表去了哪里？用页内的返回按钮或浏览器的后退键，看看从哪一行接着读。",
    inline: "行内展开（Inline expansion）把参数放在当前行下面。先打开 A-10，再打开 B-20。两份参数能一起看吗？第三行去了哪里？",
    drawer: "侧边面板打开时，还能看见哪些型号？关掉面板后，看看高亮的是哪一行。有键盘的话，按 Tab 键继续到下一款。"
  };
  const reference = {
    detail: "点型号旁的“看参数”时，进入这款型号的单独详情页，列出尺寸和安装方式。点“返回型号列表”或浏览器后退时，回到刚才那一行，再按 Tab 可以继续看下一款。",
    inline: "点型号旁的“看参数”时，把尺寸和安装方式展开在这一行下面，再点一次就收起。打开第二款时保留第一款的参数，让我能一起比较两款的尺寸。",
    drawer: "点型号旁的“看参数”时，从右侧打开该型号的尺寸表。关掉面板后，列表仍停在刚才读到的那一行，按 Tab 可以继续往下看。"
  };

  const lab = document.querySelector(".lesson-lab");
  const list = lab.querySelector("#model-list");
  const listScreen = lab.querySelector(".lab-list");
  const drawer = lab.querySelector(".lab-drawer");
  const detailScreen = lab.querySelector(".lab-detail");
  const drawerClose = lab.querySelector("#drawer-close");
  const detailBack = lab.querySelector("#detail-back");
  const reset = lab.querySelector("#lab-reset");
  const modes = [...lab.querySelectorAll("[data-mode]")];
  const rowButtons = new Map();
  let mode = "drawer";
  let drawerId = "";
  let detailId = "";
  let afterBack = null;
  let feedbackTimer;

  function specs(product) {
    const dl = document.createElement("dl");
    const values = [["安装尺寸", product.size], ["安装方式", product.mount]];
    for (const [name, value] of values) {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = name;
      dd.textContent = value;
      row.append(dt, dd);
      dl.append(row);
    }
    return dl;
  }

  for (const product of products) {
    const li = document.createElement("li");
    li.className = "lab-row";
    const main = document.createElement("div");
    main.className = "lab-row-main";
    const name = document.createElement("strong");
    name.className = "lab-model";
    name.textContent = product.id;
    const purpose = document.createElement("span");
    purpose.className = "lab-purpose";
    purpose.textContent = product.purpose;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "lab-open";
    trigger.dataset.model = product.id;
    const inline = document.createElement("div");
    inline.className = "lab-inline";
    inline.id = "inline-" + product.id;
    inline.hidden = true;
    inline.append(specs(product));
    trigger.addEventListener("click", () => activate(product));
    rowButtons.set(product.id, { li, trigger, inline });
    main.append(name, purpose, trigger);
    li.append(main, inline);
    list.append(li);
  }

  function updateRows() {
    for (const [id, { li, trigger, inline }] of rowButtons) {
      const expanded = mode === "inline" ? !inline.hidden : drawerId === id;
      li.classList.toggle("is-selected", expanded);
      trigger.inert = Boolean(drawerId);
      trigger.textContent = mode === "inline" && expanded ? "收起参数" : "看参数";
      trigger.setAttribute("aria-label", id + " " + trigger.textContent);
      if (mode === "detail") {
        trigger.removeAttribute("aria-expanded");
        trigger.removeAttribute("aria-controls");
      } else {
        trigger.setAttribute("aria-expanded", String(expanded));
        trigger.setAttribute("aria-controls", mode === "inline" ? inline.id : drawer.id);
      }
    }
  }

  function switchMode(next) {
    mode = next;
    detailId = "";
    drawerId = "";
    drawer.hidden = true;
    detailScreen.hidden = true;
    listScreen.hidden = false;
    for (const { inline } of rowButtons.values()) inline.hidden = true;
    for (const control of modes) control.setAttribute("aria-pressed", String(control.dataset.mode === mode));
    document.querySelector("#observation").textContent = observation[mode];
    document.querySelector("#reference-mode").textContent = "（" + modes.find(control => control.dataset.mode === mode).textContent + "）";
    document.querySelector("#reference-text").textContent = reference[mode];
    document.querySelector("#reference-status").textContent = "";
    updateRows();
  }

  function fillPanel(panel, product, headingTag) {
    const heading = document.createElement(headingTag);
    heading.textContent = product.id;
    const content = panel.querySelector(".spec-body");
    content.replaceChildren(heading, specs(product));
  }

  function showDrawer(product, interactive) {
    drawerId = product.id;
    fillPanel(drawer, product, "h3");
    drawer.classList.toggle("is-opening", interactive);
    drawer.hidden = false;
    updateRows();
    if (interactive) drawerClose.focus({ preventScroll: true });
  }

  function closeDrawer() {
    const origin = rowButtons.get(drawerId);
    drawerId = "";
    drawer.hidden = true;
    drawer.classList.remove("is-opening");
    updateRows();
    origin.trigger.focus({ preventScroll: true });
  }

  function showDetail(product, focus) {
    switchMode("detail");
    detailId = product.id;
    fillPanel(detailScreen, product, "h3");
    listScreen.hidden = true;
    detailScreen.hidden = false;
    if (focus) detailBack.focus({ preventScroll: true });
  }

  function activate(product) {
    if (mode === "drawer") {
      showDrawer(product, true);
    } else if (mode === "inline") {
      const { inline, trigger } = rowButtons.get(product.id);
      inline.hidden = !inline.hidden;
      updateRows();
      trigger.focus({ preventScroll: true });
    } else {
      history.pushState({ lessonProduct: product.id }, "", "#model-" + product.id);
      showDetail(product, true);
    }
  }

  function resetDemo() {
    switchMode("drawer");
    showDrawer(products[1], false);
    reset.textContent = "已重置";
    lab.querySelector("#lab-feedback").textContent = "演示已回到 B-20 的侧边抽屉。";
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      reset.textContent = "重置演示";
      lab.querySelector("#lab-feedback").textContent = "";
    }, 2200);
  }

  function leaveDetail(action) {
    if (!detailId) {
      action();
    } else if (history.state?.lessonProduct === detailId) {
      if (afterBack) return;
      afterBack = action;
      history.back();
    } else {
      // A shared detail link has no list entry behind it.
      history.replaceState(null, "", "#compare");
      action();
    }
  }

  function returnToRow() {
    const { trigger } = rowButtons.get(detailId);
    switchMode("detail");
    trigger.focus({ preventScroll: true });
  }

  function productInAddress() {
    return products.find(product => location.hash === "#model-" + product.id);
  }

  window.addEventListener("popstate", () => {
    const product = productInAddress();
    if (afterBack) {
      const finish = afterBack;
      afterBack = null;
      finish();
    } else if (product) {
      showDetail(product, true);
    } else if (detailId) {
      returnToRow();
    }
  });
  for (const control of modes) {
    control.addEventListener("click", () => {
      if (control.dataset.mode !== mode) leaveDetail(() => switchMode(control.dataset.mode));
    });
  }
  drawerClose.addEventListener("click", closeDrawer);
  detailBack.addEventListener("click", () => leaveDetail(returnToRow));
  reset.addEventListener("click", () => leaveDetail(resetDemo));
  lab.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (drawerId) {
      closeDrawer();
    } else if (detailId) {
      leaveDetail(returnToRow);
    } else if (mode === "inline") {
      const trigger = event.target.closest("[data-model]");
      if (!trigger || rowButtons.get(trigger.dataset.model).inline.hidden) return;
      rowButtons.get(trigger.dataset.model).inline.hidden = true;
      updateRows();
      trigger.focus({ preventScroll: true });
    } else {
      return;
    }
    event.preventDefault();
  });

  const initialProduct = productInAddress();
  if (initialProduct) {
    showDetail(initialProduct, false);
  } else {
    switchMode("drawer");
    showDrawer(products[1], false);
  }

  const draft = document.querySelector("#request-draft");
  const copyDraft = document.querySelector("#copy-draft");
  const draftStatus = document.querySelector("#draft-status");
  const storageKey = "web-ui-field-guide:compare-product-details:draft";
  try {
    draft.value = localStorage.getItem(storageKey) || "";
    if (draft.value) draftStatus.textContent = "已恢复上次写的需求。";
  } catch {
    // Editing and copying also work when browser storage is unavailable.
  }
  copyDraft.disabled = !draft.value.trim();
  draft.addEventListener("input", () => {
    copyDraft.disabled = !draft.value.trim();
    try {
      if (draft.value) localStorage.setItem(storageKey, draft.value);
      else localStorage.removeItem(storageKey);
      draftStatus.textContent = draft.value ? "草稿已保存在此浏览器。" : "";
    } catch {
      draftStatus.textContent = "草稿可在当前页面编辑。";
    }
  });

  async function copyText(source, status, success) {
    const isDraft = source === draft;
    const value = isDraft ? draft.value : source.textContent;
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = success;
    } catch {
      if (isDraft) {
        draft.focus();
        draft.select();
      } else {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = "文字已选中，可用系统的复制操作。";
    }
  }
  copyDraft.addEventListener("click", () => copyText(draft, draftStatus, "已复制你的需求。"));
  document.querySelector("#copy-reference").addEventListener("click", () =>
    copyText(document.querySelector("#reference-text"), document.querySelector("#reference-status"), "已复制参考说法。")
  );
  const mobileNav = document.querySelector(".mobile-lesson-nav");
  mobileNav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    mobileNav.open = false;
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  });
})();
