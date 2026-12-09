(() => {
  const form = document.getElementById("signup-form");
  const fields = document.getElementById("signup-fields");
  const modes = document.getElementById("inline-message");
  const inlineMode = modes.querySelector('[value="inline"]');
  const generalMode = modes.querySelector('[value="summary"]');
  const name = document.getElementById("signup-name");
  const count = document.getElementById("signup-count");
  const nameError = document.getElementById("signup-name-error");
  const countError = document.getElementById("signup-count-error");
  const result = document.getElementById("signup-result");
  let reviewingErrors = false;

  function showResult(message, tone) {
    if (result.textContent !== message) result.textContent = message;
    if (tone) result.dataset.tone = tone;
    else delete result.dataset.tone;
  }

  function countProblem() {
    const validity = count.validity;
    if (validity.badInput) return "请输入 1 至 4 之间的整数。";
    if (validity.valueMissing) return "请填写报名人数。";
    if (validity.rangeUnderflow) return "至少报名 1 人。";
    if (validity.rangeOverflow) return "一张报名单最多可报 4 人。";
    if (validity.stepMismatch) return "人数请填写整数。";
    return "";
  }

  function showFieldError(input, error, message, hint) {
    error.hidden = !message;
    if (error.textContent !== message) error.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    const description = [message && error.id, hint].filter(Boolean).join(" ");
    if (description) input.setAttribute("aria-describedby", description);
    else input.removeAttribute("aria-describedby");
  }

  function checkInputs() {
    const nameProblem = name.value.trim() ? "" : "请填写昵称。";
    const countMessage = countProblem();
    showFieldError(name, nameError, inlineMode.checked ? nameProblem : "");
    showFieldError(count, countError, inlineMode.checked ? countMessage : "", "signup-count-help");
    return nameProblem ? name : countMessage ? count : null;
  }

  function showProblems(focus) {
    if (inlineMode.checked) {
      showResult("报名未提交。请检查标出的输入框。", "error");
      if (focus) focus.focus();
    } else {
      showResult("报名未提交。请检查报名信息。", "error");
      if (focus) result.focus();
    }
  }

  function reviewInputs() {
    const firstInvalid = checkInputs();
    if (firstInvalid) showProblems();
    else showResult("报名信息已改好，可以再次提交。", "ready");
  }

  function selectTopic() {
    if (location.hash === "#inline-message") inlineMode.checked = true;
    if (location.hash === "#form-validation") generalMode.checked = true;
    if (reviewingErrors) reviewInputs();
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const firstInvalid = checkInputs();
    reviewingErrors = Boolean(firstInvalid);
    if (firstInvalid) showProblems(firstInvalid);
    else showResult("模拟报名成功。", "ready");
  });

  form.addEventListener("input", () => {
    if (reviewingErrors) reviewInputs();
    else showResult("");
  });

  form.addEventListener("reset", () => {
    reviewingErrors = false;
    showFieldError(name, nameError, "");
    showFieldError(count, countError, "", "signup-count-help");
    showResult("已恢复练习，可以重新提交。", "ready");
  });

  modes.addEventListener("change", () => {
    if (reviewingErrors) reviewInputs();
  });

  window.addEventListener("hashchange", selectTopic);
  selectTopic();
  form.noValidate = true;
  fields.disabled = false;
  modes.hidden = false;
  document.getElementById("signup-static-hint").hidden = true;
})();
