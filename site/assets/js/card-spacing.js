(() => {
  const form = document.getElementById("spacing-controls");
  const stack = document.getElementById("spacing-stack");
  const inset = document.getElementById("spacing-inset");
  const outside = document.getElementById("spacing-outside");
  const marked = document.getElementById("spacing-marked");
  const verdict = document.getElementById("spacing-verdict");

  function updateSpacing() {
    stack.style.setProperty("--card-padding", inset.value + "px");
    stack.style.setProperty("--card-margin", outside.value + "px");
    stack.dataset.marked = String(marked.checked);
    verdict.textContent = "";
    for (const [control, reading] of [[inset, "inset-reading"], [outside, "outside-reading"]]) {
      document.getElementById(reading).value = control.value + " px";
      control.setAttribute("aria-valuetext", control.value + " 像素");
    }
  }
  form.addEventListener("input", updateSpacing);
  form.addEventListener("reset", () => requestAnimationFrame(updateSpacing));
  updateSpacing();
  document.getElementById("check-spacing").addEventListener("click", () => {
    if (outside.value !== "24") {
      verdict.textContent = "两卡目前相隔 " + outside.value + " 像素。观察第一张卡的下边框和第二张卡的上边框，再调一次。";
    } else if (inset.value !== "12") {
      verdict.textContent = "两卡距离已经正确。每张卡本身的高度也变了，试着把卡片里面的距离恢复到初始值。";
    } else {
      verdict.textContent = "排对了。两卡相隔 24 像素，内部仍是 12 像素，卡片本身保持原来的高度。";
    }
  });

  const grouping = document.querySelector(".spacing-group-controls fieldset");
  function describeGrouping() {
    const paired = grouping.querySelector("[value=paired]").checked;
    document.getElementById("spacing-group-result").textContent = paired
      ? "每个书名与自己的时间只隔 4 像素，两场之间留出 28 像素。三段合起来仍是 36 像素，清单总高度相同。"
      : "三段空白都是 12 像素，周六的时间和下一场的书名也隔得一样远。";
  }
  grouping.addEventListener("change", describeGrouping);
  describeGrouping();
})();
