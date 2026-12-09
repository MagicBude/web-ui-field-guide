(() => {
  const form = document.getElementById("booking-steps-form");
  const panels = [...form.querySelectorAll("[data-step-panel]")];
  const stepItems = [...document.getElementById("steps-tracker").children];
  const progress = document.getElementById("booking-progress");
  const progressCount = document.getElementById("booking-progress-count");
  const previous = document.getElementById("booking-previous");
  const next = document.getElementById("booking-next");
  const finished = document.getElementById("booking-finished");
  const party = document.getElementById("booking-party");
  let step = 0;

  function showStep(value, moveFocus = true) {
    step = value;
    const complete = step === panels.length;
    for (const [index, panel] of panels.entries()) {
      const active = index === step;
      panel.hidden = !active;
      panel.disabled = !active;
      const item = stepItems[index];
      if (active) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
      item.toggleAttribute("data-complete", index < step);
      item.querySelector("small").textContent = active ? "当前" : index < step ? "已完成" : "待完成";
    }
    progress.value = step;
    progressCount.textContent = step + " / " + panels.length;
    next.textContent = step === panels.length - 1 ? "确认报名" : "下一步";
    previous.hidden = step === 0;
    form.hidden = complete;
    finished.hidden = !complete;
    if (moveFocus) {
      const heading = complete ? document.getElementById("booking-finished-heading") : panels[step].querySelector("legend");
      heading.focus();
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const session = form.elements["booking-session"].value;
    const partyText = party.value + " 人";
    if (step === 1) {
      document.getElementById("booking-review-session").textContent = session;
      document.getElementById("booking-review-party").textContent = partyText;
    } else if (step === 2) {
      document.getElementById("booking-finished-summary").textContent = session + " · " + partyText;
    }
    showStep(step + 1);
  });
  previous.addEventListener("click", () => showStep(step - 1));
  document.getElementById("booking-restart").addEventListener("click", () => {
    form.reset();
    showStep(0);
  });
  showStep(0, false);

  const pickup = document.getElementById("pickup-one");
  const pickupCount = document.getElementById("pickup-count");
  const pickupStatus = document.getElementById("pickup-status");
  const pickupReset = document.getElementById("pickup-reset");
  const books = [...document.getElementById("pickup-items").children];
  let remaining = books.length;

  function showBooks() {
    for (const [index, book] of books.entries()) book.hidden = index < books.length - remaining;
    pickupCount.textContent = remaining;
    pickupCount.hidden = remaining === 0;
    pickup.disabled = remaining === 0;
    pickupStatus.textContent = remaining ? "还有 " + remaining + " 本待取。" : "没有待取书。";
  }

  pickup.addEventListener("click", () => {
    remaining--;
    showBooks();
    if (remaining === 0) pickupReset.focus();
  });
  pickupReset.addEventListener("click", () => {
    remaining = books.length;
    showBooks();
    pickup.focus();
  });
  document.getElementById("pickup-actions").hidden = false;
})();
