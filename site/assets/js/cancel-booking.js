(() => {
  const byId = id => document.getElementById(id);
  const concepts = {
    "confirm-dialog": {
      name: "二次确认 · Confirmation Dialog", policy: "confirm",
      text: "把决定放在操作之前。先选“保留预约”，名额会留在你手里。明确点“确认取消”时，预约才会改变。",
      prompt: "点“取消这次预约”后，先显示场次和两个选择。让键盘焦点停在“保留预约”按钮上，只有确认取消才释放名额。"
    },
    modal: {
      name: "模态框 · Modal Dialog", policy: "confirm",
      text: "对话框打开时，用 Tab 可以在里面的两个选项之间移动，背景暂时无法操作。按 Esc 后，焦点回到打开它的按钮。",
      prompt: "询问是否取消时，把焦点留在对话框内。按 Esc 视为保留预约，关闭后让我能接着操作原按钮。"
    },
    undo: {
      name: "撤销 · Undo", policy: "undo",
      text: "先完成取消，再给反悔的机会。点击“撤销取消”，原来的时间和名额一起恢复。本例在这一页为你保留撤销入口。",
      prompt: "取消后立即更新预约状态，并在原卡片下保留“撤销取消”。撤销后恢复周六 10:30 的同一个名额。"
    },
    toast: {
      name: "轻提示 · Toast", policy: "undo",
      text: "预约取消后，票旁边短暂出现一条消息。保持键盘焦点在提示之外，等它自动收起，票面仍能告诉你操作的结果。",
      prompt: "取消成功时，在票旁短暂显示“预约已取消”。提示消失后，把取消状态和撤销按钮留在原卡片里。"
    }
  };
  const cancel = byId("cancel-ticket");
  const undo = byId("undo-ticket");
  const reset = byId("reset-booking");
  const toast = byId("booking-toast");
  const dialog = byId("confirm-booking");
  const inputs = [...document.querySelectorAll('input[name="policy"]')];
  const links = [...document.querySelectorAll(".booking-concepts nav a")];
  const steps = [...document.querySelectorAll("#booking-steps li")];
  const status = byId("reservation-status");
  let policy = "confirm";
  let timer;

  function showStep(index, note) {
    steps.forEach((step, i) => {
      if (index === i) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    byId("booking-note").textContent = note;
  }

  function hideToast() {
    clearTimeout(timer);
    toast.hidden = true;
  }

  function armToastTimer() {
    clearTimeout(timer);
    if (toast.hidden || toast.contains(document.activeElement) || toast.matches(":hover")) return;
    timer = setTimeout(hideToast, 6000);
  }

  function setTicket(cancelled) {
    status.textContent = cancelled ? "已取消" : "已预约";
    status.toggleAttribute("data-cancelled", cancelled);
    cancel.hidden = cancelled;
    undo.hidden = !cancelled || policy !== "undo";
  }

  function startTicket() {
    hideToast();
    setTicket(false);
    const ask = policy === "confirm";
    byId("middle-step").textContent = ask ? "询问是否取消" : "已取消，可撤销";
    byId("last-step").textContent = ask ? "确认后释放名额" : "撤销后恢复原预约";
    showStep(0, ask ? "先点“取消这次预约”，留意你作决定之前名额是否还在。" :
      "点“取消这次预约”后，数数要经过多少步才能看到名额释放。");
  }

  function selectConcept(id) {
    const part = concepts[id];
    policy = part.policy;
    inputs.forEach(input => { input.checked = input.value === policy; });
    links.forEach(link => {
      if (link.id === id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    byId("concept-name").textContent = part.name;
    byId("concept-text").textContent = part.text;
    byId("concept-prompt").textContent = part.prompt;
    startTicket();
  }

  function readAddress() {
    const key = location.hash.slice(1);
    if (Object.hasOwn(concepts, key)) selectConcept(key);
  }
  selectConcept("confirm-dialog");
  readAddress();
  window.addEventListener("hashchange", readAddress);
  inputs.forEach(input => input.addEventListener("change", () => {
    const id = input.value === "confirm" ? "confirm-dialog" : "undo";
    history.replaceState(history.state, "", "#" + id);
    selectConcept(id);
  }));
  links.forEach(link => link.addEventListener("click", () => {
    if (location.hash === link.hash) selectConcept(link.id);
  }));
  byId("go-to-ticket").addEventListener("click", event => {
    event.preventDefault();
    const target = cancel.hidden ? (undo.hidden ? reset : undo) : cancel;
    target.focus();
    target.scrollIntoView({block: "center"});
  });
  cancel.addEventListener("click", () => {
    if (policy === "confirm") {
      dialog.returnValue = "";
      dialog.showModal();
      showStep(1, "对话框正在等你选择，此刻预约仍有效。试试按 Esc，或选“确认取消”。");
    } else {
      setTicket(true);
      toast.hidden = false;
      undo.focus({preventScroll: true});
      armToastTimer();
      showStep(1, "名额已释放。票面保存了“已取消”的状态，可以点“撤销取消”取回预约。");
    }
  });
  dialog.addEventListener("close", () => {
    if (dialog.returnValue === "cancel") {
      setTicket(true);
      showStep(2, "现在才释放名额。恢复起始预约，可以试另一种取消方式。");
      reset.focus({preventScroll: true});
    } else {
      showStep(0, "原预约保留，场次和名额都没变。");
      cancel.focus({preventScroll: true});
    }
  });
  undo.addEventListener("click", () => {
    hideToast();
    setTicket(false);
    showStep(2, "已撤销，周六 10:30 的一个名额回到了这张入场券里。");
    cancel.focus({preventScroll: true});
  });
  byId("dismiss-toast").addEventListener("click", () => {
    hideToast();
    undo.focus({preventScroll: true});
  });
  toast.addEventListener("pointerenter", () => clearTimeout(timer));
  toast.addEventListener("pointerleave", armToastTimer);
  toast.addEventListener("focusin", () => clearTimeout(timer));
  toast.addEventListener("focusout", () => queueMicrotask(armToastTimer));
  reset.addEventListener("click", startTicket);
})();
