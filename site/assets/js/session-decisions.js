(() => {
  const exercise = document.getElementById("choose-interruption");
  if (!exercise) return;

  const weekChoice = exercise.querySelector("#session-week-choice");
  const weekStatus = exercise.querySelector("#session-week-status");
  const weekLists = exercise.querySelectorAll("[data-session-week]");
  function showWeek(week) {
    for (const list of weekLists) list.hidden = list.dataset.sessionWeek !== week;
    weekStatus.textContent = week === "next" ? "正在查看下周场次" : "正在查看本周场次";
  }

  weekChoice.addEventListener("change", (event) => showWeek(event.target.value));
  showWeek(weekChoice.querySelector(":checked").value);
  weekChoice.hidden = false;

  const dialog = exercise.querySelector("#session-release-dialog");
  if (typeof dialog.showModal !== "function") return;

  const trigger = exercise.querySelector("#session-release-trigger");
  const reset = exercise.querySelector("#session-release-reset");
  const reservation = exercise.querySelector("#session-reservation-status");
  trigger.hidden = false;

  trigger.addEventListener("click", () => {
    dialog.returnValue = "";
    dialog.showModal();
  });

  dialog.addEventListener("close", () => {
    if (dialog.returnValue === "release") {
      reservation.textContent = "已释放，原预约不再保留名额。";
      trigger.hidden = true;
      reset.hidden = false;
      reset.focus();
    } else {
      trigger.focus();
    }
  });

  reset.addEventListener("click", () => {
    reservation.textContent = "已留位，保留 1 个名额。";
    reset.hidden = true;
    trigger.hidden = false;
    trigger.focus();
  });
})();
