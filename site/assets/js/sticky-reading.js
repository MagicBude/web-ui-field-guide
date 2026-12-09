(() => {
  const lab = document.querySelector(".reading-lab");
  const controls = lab.querySelector(".reading-controls");
  const scroller = document.getElementById("reading-scroll");
  const position = document.getElementById("reading-position");
  const firstGroup = scroller.querySelector(".reading-group");
  const firstHeading = firstGroup.querySelector("h3");
  const topics = document.querySelectorAll(".reading-topics a");

  function describePosition() {
    const offset = scroller.scrollTop;
    const groupHeight = firstGroup.offsetHeight;
    const headingHeight = firstHeading.offsetHeight;
    const sticky = scroller.dataset.headingMode === "sticky";
    let message;
    if (offset < 1) {
      message = "在开头，两种排法的标题都在书单上沿。";
    } else if (offset < headingHeight) {
      message = sticky ? "第一组标题已经贴住上沿。" : "第一组标题跟着书目向上移动。";
    } else if (offset < groupHeight - headingHeight) {
      message = sticky ? "还在第一组，“自然观察”贴住上沿。" : "还在第一组，“自然观察”已滚出框外。";
    } else if (offset < groupHeight) {
      message = sticky ? "下一组快到上沿，“自然观察”开始让位。" : "下一组标题继续跟着书目往上走。";
    } else {
      message = sticky ? "到第二组，“城市散步”贴住上沿。" : "到第二组，标题仍然会跟着书目滚走。";
    }
    if (position.textContent !== message) position.textContent = message;
  }

  function selectTopic() {
    const container = location.hash === "#scroll-container";
    const selected = container ? "scroll-container" : "sticky";
    lab.dataset.observe = container ? "container" : "heading";
    for (const topic of topics) {
      if (topic.id === selected) topic.setAttribute("aria-current", "true");
      else topic.removeAttribute("aria-current");
    }
    document.getElementById("reading-question").textContent = container
      ? "同一张网页，哪里在滚？"
      : "书名往上走，分组标题呢？";
    document.getElementById("reading-hint").textContent = container
      ? "先在棕色边框里滚动，观察书名与“山页书店”招牌各自的位置。再把手指或指针移出边框往下滚，看看整张网页怎样移动。"
      : "先点“读到组内”，再切到“贴住书单上沿”。书单留在原来的位置，看看上沿能不能读到“自然观察”。";
  }

  controls.addEventListener("change", (event) => {
    scroller.dataset.headingMode = event.target.value;
    describePosition();
  });
  controls.querySelector(".reading-jumps").addEventListener("click", (event) => {
    const jump = event.target.dataset.readingJump;
    if (!jump) return;
    const groupHeight = firstGroup.offsetHeight;
    const headingHeight = firstHeading.offsetHeight;
    const positions = {
      start: 0,
      middle: (groupHeight - headingHeight) / 2,
      handoff: groupHeight - headingHeight / 2,
      next: groupHeight
    };
    scroller.scrollTop = positions[jump];
    describePosition();
  });
  scroller.addEventListener("scroll", describePosition);
  window.addEventListener("hashchange", selectTopic);
  scroller.dataset.headingMode = controls.querySelector(":checked").value;
  controls.hidden = false;
  position.hidden = false;
  selectTopic();
  describePosition();
})();
