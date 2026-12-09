(() => {
  const byId = (id) => document.getElementById(id);

  function showChoices(id, update) {
    const choices = byId(id);
    choices.addEventListener("change", update);
    choices.hidden = false;
    return choices;
  }

  function checkedValue(group) {
    return group.querySelector("input[type=radio]:checked").value;
  }

  const sizing = byId("mobile-sizing");
  const sizingFrame = byId("mobile-sizing-frame");
  const sizingReadout = byId("mobile-sizing-readout");
  const frameOptions = showChoices("mobile-frame-options", updateSizing);
  const viewportOptions = showChoices("mobile-viewport-options", updateSizing);

  function updateSizing() {
    sizing.dataset.frame = checkedValue(frameOptions);
    const sample = sizingFrame.contentDocument?.getElementById("screen");
    if (!sample) return;

    const mode = checkedValue(viewportOptions);
    const width = sizingFrame.contentDocument.documentElement.clientWidth;
    sample.dataset.viewport = mode;
    sample.style.setProperty("--preview-scale", width / 980);
    if (mode === "legacy") {
      sizingReadout.textContent = `窗口实际宽 ${width} CSS 像素。示意把 980 CSS 像素内容缩到 ${(width / 980 * 100).toFixed(0)}%，字号跟着看小了。`;
      return;
    }

    const rem = sample.querySelector(".rem").getBoundingClientRect().width;
    const vw = sample.querySelector(".vw").getBoundingClientRect().width;
    sizingReadout.textContent = `窗口实际宽 ${width} CSS 像素。示意窗中 1rem 为 ${rem.toFixed(1)} CSS 像素，5vw 为 ${vw.toFixed(1)} CSS 像素。`;
  }

  sizingFrame.addEventListener("load", updateSizing);
  sizingFrame.srcdoc = `<!doctype html>
    <html lang="zh-CN">
    <meta charset="utf-8">
    <title>同一场共读会的排版</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; overflow: clip; color: #244239; background: #fcfbf7; font: 1rem/1.4 system-ui, sans-serif; }
      #screen { width: 100%; padding: .55rem .7rem; }
      #screen[data-viewport="legacy"] { width: 980px; transform: scale(var(--preview-scale, 1)); transform-origin: left top; }
      #screen[data-viewport="legacy"] .rulers { display: none; }
      small { color: #4b645c; }
      h1 { margin: 0; font-size: 1.12rem; }
      p { margin: .1rem 0 .4rem; }
      .rulers span { display: flex; align-items: center; gap: 5px; font-size: .8rem; }
      .rulers i { display: inline-block; height: 8px; background: #3d6952; }
      i.rem { width: 1rem; }
      i.vw { width: 5vw; }
    </style>
    <body><main id="screen" data-viewport="fit">
      <small>山页书店</small><h1>《林间手记》共读会</h1><p>周六 10:30 · 二楼阅读桌</p>
      <div class="rulers"><span>1rem <i class="rem"></i></span><span>5vw <i class="vw"></i></span></div>
    </main></body></html>`;
  sizingFrame.hidden = false;
  new ResizeObserver(updateSizing).observe(sizingFrame);

  const densityReadout = byId("mobile-density-readout");
  const densityLine = byId("mobile-ruler-line");
  const pixelGrid = byId("mobile-pixels");
  const actualDpr = byId("mobile-actual-dpr");
  const dprOptions = showChoices("mobile-dpr-options", updateDensity);
  const hairlineOptions = showChoices("mobile-hairline-options", updateDensity);

  function updateDensity() {
    const modelRatio = Number(checkedValue(dprOptions));
    const fineLine = checkedValue(hairlineOptions) === "thin";
    const markedRows = fineLine ? 1 : modelRatio;
    densityLine.style.height = `${fineLine ? 1 / modelRatio : 1}px`;
    const rows = Array.from({ length: modelRatio }, (_, index) => {
      const row = document.createElement("div");
      row.className = "mobile-pixel-row";
      row.classList.toggle("marked", index < markedRows);
      for (let cell = 0; cell < 5; cell++) row.append(document.createElement("i"));
      return row;
    });
    pixelGrid.replaceChildren(...rows);
    const height = densityLine.getBoundingClientRect().height;
    densityReadout.textContent = `样本实测高度 ${Number(height.toFixed(2))} CSS 像素。方格是 ${modelRatio} 倍示意，深色占 ${markedRows} 行，实际屏幕的成像要看设备和浏览器。`;
  }

  function updateActualDpr() {
    actualDpr.textContent = `当前浏览器报告的像素比是 ${window.devicePixelRatio}。上方的倍数只改变示意。`;
  }

  pixelGrid.hidden = false;
  updateDensity();
  updateActualDpr();
  window.addEventListener("resize", updateActualDpr);

  const thumbMap = byId("mobile-thumb-map");
  const addGuest = byId("mobile-add-guest");
  const guestCount = byId("mobile-guest-count");
  const leftHand = byId("mobile-left-hand");
  const targetReadout = byId("mobile-target-readout");
  const hotspotOptions = showChoices("mobile-hotspot-options", updateTouch);
  const thumbOptions = showChoices("mobile-thumb-options", updateTouch);
  let guests = 1;

  function updateTouch() {
    thumbMap.dataset.target = checkedValue(hotspotOptions);
    thumbMap.dataset.location = checkedValue(thumbOptions);
    thumbMap.dataset.hand = leftHand.checked ? "left" : "right";
    const { width, height } = addGuest.getBoundingClientRect();
    const location = thumbMap.dataset.location === "top" ? "上方" : "下方";
    const hand = leftHand.checked ? "左手" : "右手";
    targetReadout.textContent = `按钮实际可点范围 ${width} × ${height} CSS 像素，位于${location}。弧形是${hand}握持方向示意，请用自己的握法试。`;
  }

  function increaseGuests() {
    guests = Math.min(4, guests + 1);
    guestCount.textContent = guests < 4 ? `当前 ${guests} 人 · 最多 4 人` : "当前 4 人 · 已到每单上限";
  }

  addGuest.hidden = false;
  addGuest.addEventListener("click", increaseGuests);
  updateTouch();

  const footerPhone = byId("mobile-footer-phone");
  const footerBar = byId("mobile-footer-bar");
  const footerReadout = byId("mobile-footer-readout");
  const systemBand = byId("mobile-system-region");
  const realInset = byId("mobile-real-inset");
  const sticky = byId("mobile-stick-action");
  const inset = byId("mobile-inset-action");
  const showBand = byId("mobile-system-band");
  const signup = byId("mobile-try-signup");

  function updateFooter() {
    footerPhone.dataset.sticky = sticky.checked;
    footerPhone.dataset.band = showBand.checked;
    footerPhone.dataset.inset = inset.checked;
    const position = sticky.checked ? "报名栏贴在预览底部" : "报名栏在正文之后";
    const padding = parseFloat(getComputedStyle(footerBar).paddingBottom);
    const simulated = systemBand.getBoundingClientRect().height;
    const reported = realInset.getBoundingClientRect().height;
    footerReadout.textContent = `${position}。底栏实际下内距 ${padding} CSS 像素，模拟系统区高 ${simulated}，当前页面读到的系统安全区为 ${reported}。`;
  }

  signup.addEventListener("click", () => {
    byId("mobile-signup-confirmation").textContent = "已点到报名按钮。这里是练习，人数没有发送。";
  });
  showChoices("mobile-sticky-options", updateFooter);
  showChoices("mobile-safe-options", updateFooter);
  signup.hidden = false;
  updateFooter();
  window.addEventListener("resize", updateFooter);
})();
