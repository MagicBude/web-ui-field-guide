const form = document.getElementById("booking-form");
const fields = document.getElementById("booking-fields");
const nickname = document.getElementById("booking-nickname");
const people = document.getElementById("booking-people");
const failureSwitch = document.getElementById("booking-fail-next");
const submit = document.getElementById("booking-submit");
const result = document.getElementById("booking-status");
const restart = document.getElementById("booking-restart");
let submitting = false;
let completed = false;

function peopleError() {
  if (people.validity.badInput) return "请输入 1 至 4 之间的整数。";
  if (people.validity.valueMissing) return "请填写报名人数。";
  if (people.validity.rangeUnderflow) return "至少报名 1 人";
  if (people.validity.rangeOverflow) return "每单最多报名 4 人。";
  if (people.validity.stepMismatch) return "请填写整数。";
  return "";
}

function showFieldError(field, message, hint = "") {
  const error = document.getElementById(field.id + "-error");
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  const description = [message ? error.id : "", hint].filter(Boolean).join(" ");
  if (description) field.setAttribute("aria-describedby", description);
  else field.removeAttribute("aria-describedby");
}

function checkForm() {
  const nicknameError = nickname.value.trim() ? "" : "请填写昵称。";
  const countError = peopleError();
  showFieldError(nickname, nicknameError);
  showFieldError(people, countError, "booking-people-hint");
  return nicknameError ? nickname : countError ? people : null;
}

function showResult(message, state) {
  result.textContent = message;
  if (state) result.dataset.state = state;
  else delete result.dataset.state;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (submitting || completed) return;

  const invalid = checkForm();
  if (invalid) {
    showResult("");
    invalid.focus();
    return;
  }

  const shouldFail = failureSwitch.checked;
  const count = people.valueAsNumber;
  submitting = true;
  nickname.readOnly = true;
  people.readOnly = true;
  failureSwitch.disabled = true;
  submit.setAttribute("aria-disabled", "true");
  submit.textContent = "正在报名…";
  showResult("正在报名，请等一下。", "waiting");

  // A local timer stands in for the service while practicing the acceptance checks.
  window.setTimeout(() => {
    submitting = false;
    submit.textContent = "提交报名";
    if (shouldFail) {
      nickname.readOnly = false;
      people.readOnly = false;
      failureSwitch.checked = false;
      failureSwitch.disabled = false;
      submit.removeAttribute("aria-disabled");
      showResult("报名提交失败。已保留昵称和人数，请再次点“提交报名”。", "failure");
      return;
    }

    completed = true;
    showResult(`报名成功。场次为周六 10:30，山页书店二楼，共 ${count} 人。`, "success");
    restart.hidden = false;
    result.focus();
    submit.hidden = true;
  }, 850);
});

form.addEventListener("input", event => {
  if (event.target.getAttribute("aria-invalid") === "true") checkForm();
  if (result.dataset.state === "failure") showResult("");
});

form.addEventListener("reset", () => {
  completed = false;
  nickname.readOnly = false;
  people.readOnly = false;
  failureSwitch.disabled = false;
  submit.hidden = false;
  submit.removeAttribute("aria-disabled");
  showFieldError(nickname, "");
  showFieldError(people, "", "booking-people-hint");
  showResult("");
  restart.hidden = true;
  nickname.focus();
});

form.noValidate = true;
fields.disabled = false;
document.getElementById("booking-simulation").hidden = false;
document.getElementById("booking-fallback").hidden = true;
