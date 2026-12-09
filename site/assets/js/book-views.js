(() => {
  const tablist = document.getElementById("book-view-tabs");
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));

  function selectTab(activeTab) {
    for (const [index, tab] of tabs.entries()) {
      const selected = tab === activeTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    }
  }

  for (const [index, tab] of tabs.entries()) {
    const panel = panels[index];
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", () => selectTab(tab));
  }

  tablist.addEventListener("keydown", event => {
    const current = tabs.indexOf(event.target);
    const positions = {
      ArrowLeft: (current + tabs.length - 1) % tabs.length,
      ArrowRight: (current + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    const next = tabs[positions[event.key]];
    if (!next || current < 0) return;
    event.preventDefault();
    selectTab(next);
    next.focus();
  });

  selectTab(tabs[0]);
  tablist.hidden = false;

  const times = document.getElementById("book-view-times");
  const sessions = [...document.querySelectorAll("#book-view-sessions li")];
  const timeStatus = document.getElementById("book-time-status");
  function filterSessions() {
    const chosen = times.querySelector(":checked");
    let count = 0;
    for (const session of sessions) {
      session.hidden = session.dataset.time !== chosen.value;
      if (!session.hidden) count++;
    }
    timeStatus.textContent = chosen.labels[0].textContent.trim() + " · 共 " + count + " 场";
  }

  times.addEventListener("change", filterSessions);
  filterSessions();
  times.hidden = false;

  const guide = document.getElementById("book-focus-guide");
  const seatForm = document.getElementById("book-seat-form");
  const seatName = document.getElementById("book-seat-name");
  const seatPlace = document.getElementById("book-seat-place");
  const focusPosition = document.getElementById("book-focus-position");
  const seatResult = document.getElementById("book-seat-result");
  const focusItems = [...guide.querySelectorAll("[data-focus-for]")];

  function markFocus(id) {
    let description = "焦点在表单外。";
    for (const [index, item] of focusItems.entries()) {
      if (item.dataset.focusFor === id) {
        item.setAttribute("aria-current", "true");
        description = "当前第 " + (index + 1) + " 项 · " + item.textContent;
      } else {
        item.removeAttribute("aria-current");
      }
    }
    focusPosition.textContent = description;
  }

  document.getElementById("book-focus-start").addEventListener("click", () => seatName.focus());
  seatForm.addEventListener("focusin", event => markFocus(event.target.id));
  seatForm.addEventListener("focusout", event => {
    if (!seatForm.contains(event.relatedTarget)) markFocus("");
  });
  seatForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = seatName.value.trim();
    if (!name) {
      seatResult.textContent = "请填写昵称。";
      seatName.focus();
      return;
    }
    seatResult.textContent = "已为「" + name + "」记录" + seatPlace.value + "座位。本次仅用于练习。";
  });
  seatForm.addEventListener("input", () => { seatResult.textContent = ""; });
  guide.hidden = false;
  seatForm.hidden = false;
})();
