(() => {
  const range = document.getElementById("shelf-width");
  const frame = document.querySelector(".shelf-frame");
  const screen = frame.querySelector(".shelf-screen");
  const plot = screen.querySelector(".shelf-plot");
  const guides = document.getElementById("shelf-marks");
  const topics = [...document.querySelectorAll(".shelf-topics a")];
  const presets = [...document.querySelectorAll(".shelf-presets button")];
  document.querySelector(".shelf-controls").hidden = false;
  document.getElementById("guide-control").hidden = false;
  frame.classList.add("measured");

  function draw() {
    const width = Number(range.value);
    const scale = Math.min(1, frame.clientWidth / width);
    screen.style.width = width + "px";
    screen.style.setProperty("--shelf-scale", scale);
    frame.style.height = Math.ceil(screen.offsetHeight * scale) + "px";
    const columns = Number(getComputedStyle(plot).getPropertyValue("--columns"));
    const layout = ["", "1 列 · 3 行", "2 列 · 2 行", "3 列 · 1 行"][columns];
    const label = width + " 像素";
    document.getElementById("width-reading").value = label;
    document.getElementById("shelf-result").textContent = layout + (scale < 1 ? "（预览已等比缩小）" : "");
    range.setAttribute("aria-valuetext", label + "，" + layout);
    for (const button of presets) button.setAttribute("aria-pressed", String(button.dataset.width === range.value));
  }

  function selectTopic() {
    const grid = location.hash === "#grid-layout";
    const link = grid ? topics[1] : topics[0];
    for (const topic of topics) {
      if (topic === link) topic.setAttribute("aria-current", "true");
      else topic.removeAttribute("aria-current");
    }
    range.value = grid ? "360" : "540";
    guides.checked = grid;
    plot.classList.toggle("marked", grid);
    document.getElementById("shelf-question").textContent = grid ? "两列摆三本，空出来的位置在哪里？" : "只差一个像素，排法会变吗？";
    document.getElementById("shelf-hint").textContent = grid
      ? "把书架划成列、让书卡沿列排齐，就是栅格布局（Grid Layout）。两列时，看看第三本在哪一列、它右边留出了什么，再切到三列。"
      : "排版规则随可用宽度发生切换的位置，叫断点（Breakpoint）。先比较 540 和 539 像素，留意第三本书。";
    document.getElementById("shelf-prompt").textContent = grid
      ? "请把书单排在等宽的列里，列间留 12 像素。两列时让第三本从下一行左边开始，保留右侧空位。"
      : "请按书架能用的宽度排新书。宽度达到 540 像素时每行三本，缩到 539 像素时第三本换到下一行，保留原来的书目顺序。";
    const term = document.getElementById("shelf-term");
    term.href = "../../terms/entry/index.html?id=" + link.id;
    term.textContent = "读" + link.textContent + "词条 →";
    draw();
  }

  range.addEventListener("input", draw);
  for (const button of presets) button.addEventListener("click", () => {
    range.value = button.dataset.width;
    draw();
  });
  guides.addEventListener("change", () => plot.classList.toggle("marked", guides.checked));
  window.addEventListener("hashchange", selectTopic);
  new ResizeObserver(draw).observe(screen);
  window.addEventListener("resize", draw);
  selectTopic();
})();
