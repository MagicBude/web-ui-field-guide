(() => {
  const saveButton = document.getElementById("book-tools-save");
  const tipTarget = document.getElementById("book-tools-tip-target");
  const tip = document.getElementById("book-tools-tip");
  const accessibleName = document.getElementById("book-tools-accessible-name");
  const savedState = document.getElementById("book-tools-saved-state");
  const rulesButton = document.getElementById("book-tools-rules");
  const popoverControl = document.getElementById("book-tools-popover-control");
  const popover = document.getElementById("book-tools-loan");
  const sort = document.getElementById("book-tools-sort");
  const books = document.getElementById("book-tools-list");
  const sortStatus = document.getElementById("book-tools-sort-status");
  let pointerOverTip = false;
  let tipDismissed = false;

  function renderTip() {
    const active = pointerOverTip || document.activeElement === saveButton;
    if (!active) tipDismissed = false;
    tip.hidden = !active || tipDismissed;
  }

  function showRules(show) {
    popover.hidden = !show;
    rulesButton.setAttribute("aria-expanded", String(show));
  }

  tipTarget.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch") return;
    pointerOverTip = true;
    renderTip();
  });
  tipTarget.addEventListener("pointerleave", () => {
    pointerOverTip = false;
    renderTip();
  });
  saveButton.addEventListener("focus", renderTip);
  saveButton.addEventListener("blur", renderTip);
  saveButton.addEventListener("click", () => {
    const saved = saveButton.getAttribute("aria-pressed") === "true";
    saveButton.setAttribute("aria-pressed", String(!saved));
    saveButton.firstElementChild.textContent = saved ? "☆" : "★";
    savedState.textContent = saved ? "未收藏" : "已收藏";
    tipDismissed = true;
    renderTip();
  });
  accessibleName.textContent = saveButton.getAttribute("aria-label");

  rulesButton.addEventListener("click", () => showRules(popover.hidden));
  popoverControl.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !popoverControl.contains(event.relatedTarget)) showRules(false);
  });
  document.addEventListener("pointerdown", (event) => {
    if (!popover.hidden && !popoverControl.contains(event.target)) showRules(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!popover.hidden) showRules(false);
    if (!tip.hidden) {
      tipDismissed = true;
      renderTip();
    }
  });

  function sortBooks() {
    const ordered = Array.from(books.children);
    ordered.sort((first, second) => first.querySelector("time").dateTime.localeCompare(second.querySelector("time").dateTime));
    if (sort.value === "recent") ordered.reverse();
    const firstTitle = ordered[0].querySelector("strong").textContent;
    books.append(...ordered);
    sortStatus.textContent = sort.selectedOptions[0].textContent + " · 首本是《" + firstTitle + "》";
  }

  sort.addEventListener("change", sortBooks);
  sortBooks();
  tipTarget.hidden = false;
  popoverControl.hidden = false;
  document.getElementById("book-tools-save-link").hidden = false;
  document.getElementById("book-tools-sort-control").hidden = false;
  document.querySelectorAll(".book-tools-static").forEach((element) => {
    element.hidden = true;
  });
})();
