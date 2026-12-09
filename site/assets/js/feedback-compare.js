(() => {
  const byId = id => document.getElementById(id);
  const form = byId("feedback-form");
  const modes = byId("feedback-modes");
  const inlineMode = byId("feedback-mode-inline");
  const nickname = byId("feedback-name");
  const count = byId("feedback-count");
  const inputs = [nickname, count];
  const toast = byId("feedback-toast");
  const success = byId("feedback-success");
  let toastTimer;

  function problemFor(input) {
    if (input === nickname) return input.value.trim() ? "" : "请填写昵称。";
    const validity = count.validity;
    if (validity.badInput || validity.stepMismatch) return "人数请填写整数。";
    if (validity.valueMissing) return "请填写报名人数。";
    if (validity.rangeUnderflow) return "至少报名 1 人。";
    if (validity.rangeOverflow) return "每张报名单最多可填 4 人。";
    return "";
  }

  function showError(input, message) {
    const error = byId(`${input.id}-error`);
    error.textContent = message;
    error.hidden = !message;

    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    const description = [message && error.id, input === count && "feedback-count-help"].filter(Boolean).join(" ");
    if (description) input.setAttribute("aria-describedby", description);
    else input.removeAttribute("aria-describedby");
  }

  function clearToast() {
    clearTimeout(toastTimer);
    toast.hidden = true;
    toast.textContent = "";
  }

  function clearSuccess() {
    success.textContent = "";
    delete success.dataset.tone;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    clearSuccess();
    clearToast();

    const messages = inputs.map(problemFor);
    const firstInvalid = messages.findIndex(Boolean);
    if (inlineMode.checked) inputs.forEach((input, index) => showError(input, messages[index]));
    if (firstInvalid === -1) {
      success.dataset.tone = "ready";
      success.textContent = `模拟报名成功。昵称 ${nickname.value.trim()} · 周六 10:30 · ${count.valueAsNumber} 人。`;
    } else if (inlineMode.checked) {
      inputs[firstInvalid].focus();
    } else {
      toast.hidden = false;
      toast.textContent = "报名未提交。";
      toastTimer = setTimeout(clearToast, 2500);
    }
  });

  form.addEventListener("input", event => {
    const input = event.target;
    if (!inputs.includes(input)) return;
    clearSuccess();
    clearToast();
    if (input.hasAttribute("aria-invalid")) showError(input, problemFor(input));
  });

  modes.addEventListener("change", () => {
    clearToast();
    clearSuccess();
    inputs.forEach(input => showError(input, ""));
  });

  byId("feedback-fields").disabled = false;
  byId("feedback-static").hidden = true;
  modes.hidden = false;
})();
