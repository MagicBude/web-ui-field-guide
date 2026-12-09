(() => {
  const byId = (id) => document.getElementById(id);

  function connect(groupId, sample, property, update) {
    const group = byId(groupId);
    const checkbox = group.querySelector("input[type=checkbox]");

    function updateSample() {
      sample.dataset[property] = checkbox ? checkbox.checked : group.querySelector("input:checked").value;
      update();
    }

    group.addEventListener("change", updateSample);
    group.hidden = false;
    updateSample();
  }

  const typeSample = byId("style-type-sample");
  const typeTitle = byId("style-type-title");
  const typeMeta = byId("style-type-meta");
  const typeReadout = byId("style-type-readout");

  function updateType() {
    const title = getComputedStyle(typeTitle);
    const meta = getComputedStyle(typeMeta);
    typeReadout.textContent = `标题是 ${parseFloat(title.fontSize)} CSS 像素，字重 ${title.fontWeight}。时间是 ${parseFloat(meta.fontSize)} CSS 像素，字重 ${meta.fontWeight}。`;
  }

  connect("style-scale-options", typeSample, "scale", updateType);
  connect("style-weight-options", typeSample, "weight", updateType);

  const surfaceSample = byId("style-surface-sample");
  const surfaceReadout = byId("style-surface-readout");

  function updateSurface() {
    const style = getComputedStyle(surfaceSample);
    const down = parseFloat(style.getPropertyValue("--sample-shadow-y"));
    const blur = parseFloat(style.getPropertyValue("--sample-shadow-blur"));
    const shadow = surfaceSample.dataset.shadow === "none" ? "当前无影。" : `投影下移 ${down} CSS 像素，模糊半径 ${blur} CSS 像素。`;
    const surface = surfaceSample.dataset.surface === "uniform" ? "三层底色相同。" : "页面、卡片和须知用了不同深浅。";
    surfaceReadout.textContent = shadow + surface;
  }

  connect("style-shadow-options", surfaceSample, "shadow", updateSurface);
  connect("style-surface-options", surfaceSample, "surface", updateSurface);

  const glassSample = byId("style-glass-sample");
  const glassPanel = byId("style-glass-panel");
  const glassReadout = byId("style-glass-readout");

  if (CSS.supports("backdrop-filter", "blur(1px)")) {
    connect("style-glass-options", glassSample, "blur", () => {
      const filter = getComputedStyle(glassPanel).backdropFilter;
      glassReadout.textContent = filter === "none"
        ? "背景纹路透过来了，边缘依然清楚。"
        : `背景模糊半径 ${parseFloat(filter.slice(5))} CSS 像素。前景文字保持清楚。`;
    });
  } else {
    glassReadout.textContent = "当前浏览器显示浅色实底。支持背景滤镜时，可以切换面板背后的模糊。";
  }

  const coverSample = byId("style-cover-sample");
  const coverReadout = byId("style-cover-readout");

  function makeGrain() {
    const tile = document.createElement("canvas");
    tile.width = 73;
    tile.height = 79;
    const context = tile.getContext("2d");
    if (!context) return "";

    const pixels = context.createImageData(tile.width, tile.height);
    let seed = 73;
    for (let index = 0; index < pixels.data.length; index += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const tone = seed >>> 24;
      pixels.data[index] = tone;
      pixels.data[index + 1] = tone;
      pixels.data[index + 2] = tone;
      pixels.data[index + 3] = 255;
    }
    context.putImageData(pixels, 0, 0);
    return tile.toDataURL();
  }

  function updateCover() {
    const grain = coverSample.dataset.grain === "true" ? "开启" : "关闭";
    const vignette = coverSample.dataset.vignette === "true" ? "开启" : "关闭";
    coverReadout.textContent = `颗粒${grain}，边缘暗角${vignette}。书名仍在纯色底上。`;
  }

  const grainUrl = makeGrain();
  if (grainUrl) {
    coverSample.style.setProperty("--style-grain-texture", `url("${grainUrl}")`);
    connect("style-grain-options", coverSample, "grain", updateCover);
  }
  connect("style-vignette-options", coverSample, "vignette", updateCover);

  const accentSample = byId("style-accent-sample");
  const accentBar = byId("style-accent-bar");
  const accentReadout = byId("style-accent-readout");
  const accentBoxes = [accentSample, byId("style-accent-inner"), byId("style-accent-action")];

  function updateAccent() {
    const colored = Number(accentSample.dataset.accent);
    Array.from(accentBar.children).forEach((cell, index) => cell.classList.toggle("marked", index < colored));
    const radii = accentBoxes.map((box) => parseFloat(getComputedStyle(box).borderTopLeftRadius));
    accentReadout.textContent = `示意色条 ${colored} 格，占 ${colored * 10}%。活动卡外框、内框、提示的圆角依次为 ${radii.join("、")} CSS 像素。`;
  }

  connect("style-accent-options", accentSample, "accent", updateAccent);
  connect("style-radius-options", accentSample, "radius", updateAccent);
})();
