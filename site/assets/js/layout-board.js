(() => {
  const layoutPatterns = document.getElementById("layout-patterns");
  const layoutPreview = document.getElementById("layout-preview");
  const layoutObservation = document.getElementById("layout-observation");
  const layoutPrompt = document.getElementById("layout-prompt");
  const layoutChoices = Array.from(layoutPatterns.querySelectorAll("input"));
  const layouts = {
    "hero-module": {
      note: "把最重要的一块做得更大，叫主次布局（Hero Module）。先找书名，再看哪几项信息挨着它。",
      prompt: "报名页优先展示书名。宽窗口把书名做成一张大卡，时间、地点和人数放到右侧小卡里。窄屏依次往下排。"
    },
    "stacked-bands": {
      note: "让每组信息从预览左边排到右边，再把横带一条条叠起来，叫通栏横带（Stacked Bands）。沿着预览的一侧往下看，四条横带各占一行。",
      prompt: "把书名、时间、地点、人数各放在一条横带里。横带背景延伸到活动页两侧，带内文字统一左对齐，四条横带上下排列。"
    },
    "full-bleed-canvas": {
      note: "一个连续背景铺到预览的左右边缘，叫全幅画布（Full-Bleed Canvas）。顺着最外侧的细纹往下看，几块资料共享同一片背景。",
      prompt: "把活动介绍区的背景铺到预览左右两边。书名和报名信息留在内侧，几块内容共享连续背景，边缘留白从内层排版控制。"
    },
    "bento-grid": {
      note: "用大小不同的卡片填满同一组网格，叫便当盒布局（Bento Grid）。比较书名和时间的宽度，再看卡片之间的缝是否对齐。",
      prompt: "把活动资料排成便当盒布局。书名和人数各占两格，时间和地点各占一格，所有卡片共用对齐线和卡间距。窄屏保留卡片的阅读顺序。"
    }
  };

  function updateLayout() {
    const choice = layoutChoices.find((input) => input.checked).value;
    layoutPreview.dataset.layout = choice;
    layoutObservation.textContent = layouts[choice].note;
    layoutPrompt.textContent = layouts[choice].prompt;
  }

  function applyLinkedLayout() {
    const linkedChoice = layoutChoices.find((input) => input.value === location.hash.slice(1));
    if (linkedChoice) {
      linkedChoice.checked = true;
      updateLayout();
    }
  }

  layoutPatterns.hidden = false;
  applyLinkedLayout();
  layoutPatterns.addEventListener("change", updateLayout);
  window.addEventListener("hashchange", applyLinkedLayout);

  const gallery = document.getElementById("layout-gallery");
  const galleryItems = gallery.querySelectorAll("li");

  function moveGallery(direction) {
    const cardStep = galleryItems[1].offsetLeft - galleryItems[0].offsetLeft;
    gallery.scrollBy({ left: direction * cardStep });
  }

  document.getElementById("gallery-actions").hidden = false;
  document.getElementById("gallery-prev").addEventListener("click", () => moveGallery(-1));
  document.getElementById("gallery-next").addEventListener("click", () => moveGallery(1));
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveGallery(event.key === "ArrowRight" ? 1 : -1);
    }
  });

  const titleOptions = document.getElementById("title-options");
  titleOptions.addEventListener("change", (event) => {
    const title = event.target.value === "specific" ? "《林间手记》共读会" : "活动";
    document.getElementById("page-title-preview").textContent = title;
  });
  titleOptions.hidden = false;

  const contrastOptions = document.getElementById("contrast-options");
  const contrastSample = document.getElementById("layout-contrast-sample");
  const contrastScore = document.getElementById("layout-contrast-score");
  const luminanceWeights = [0.2126, 0.7152, 0.0722];

  function relativeLuminance(rgb) {
    const channels = rgb.match(/\d+(?:\.\d+)?/g).slice(0, 3);
    return channels.reduce((total, channel, index) => {
      const value = Number(channel) / 255;
      const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      return total + luminanceWeights[index] * linear;
    }, 0);
  }

  function updateContrast() {
    contrastSample.style.color = contrastOptions.querySelector(":checked").value;
    const { color, backgroundColor } = getComputedStyle(contrastSample);
    const foreground = relativeLuminance(color);
    const background = relativeLuminance(backgroundColor);
    const ratio = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    contrastScore.textContent = `“周六 10:30 · 二楼阅读桌”的对比度为 ${ratio.toFixed(2)}:1。普通文字可用 4.5:1 作对照。`;
  }

  contrastOptions.addEventListener("change", updateContrast);
  contrastOptions.hidden = false;
  updateContrast();

  const flexOptions = document.getElementById("flex-options");
  const flexRow = document.getElementById("layout-flex-row");
  const flexStatus = document.getElementById("layout-flex-status");

  function updateFlexStatus() {
    const rows = new Set(Array.from(flexRow.children, (item) => item.offsetTop));
    flexStatus.textContent = `操作栏宽 ${Math.round(flexRow.getBoundingClientRect().width)} 像素，内容排了 ${rows.size} 行。`;
  }

  flexOptions.addEventListener("change", (event) => {
    flexRow.dataset.width = event.target.value;
    updateFlexStatus();
  });
  flexOptions.hidden = false;
  new ResizeObserver(updateFlexStatus).observe(flexRow);

  const positionOptions = document.getElementById("position-options");
  const positionFrame = document.getElementById("layout-position-frame");
  const positionStatus = document.getElementById("layout-position-status");
  const positionDescriptions = {
    relative: "在原来的位置稍微挪动，下面仍给它留着空位。向下滚，提醒会随活动卡离开。",
    absolute: "贴在活动卡右上角，原来的位置腾给正文。向下滚，提醒会随活动卡离开。",
    fixed: "贴着小窗口的右上角。向下滚到下一场活动，提醒还在那里。",
    sticky: "先随正文滚动，碰到上沿时贴住。继续滚过《林间手记》的活动卡，提醒会随卡片离开。"
  };

  function updatePosition() {
    const choice = positionOptions.querySelector(":checked").value;
    positionStatus.textContent = `${positionDescriptions[choice]} 每次切换会回到窗口开头。`;
    positionFrame.srcdoc = `<!doctype html>
      <html lang="zh-CN">
      <meta charset="utf-8">
      <title>山页书店活动列表</title>
      <style>
        * { box-sizing: border-box; }
        body { margin: 0; padding: 10px; color: #20372e; background: #f3f6f0; font: 15px/1.55 system-ui, sans-serif; }
        article { position: relative; min-height: 340px; margin-bottom: 9px; padding: 11px; border: 1px solid #b1c1b6; background: #fffefa; }
        h1 { margin: 0 0 .5rem; font-size: 1rem; }
        h2 { margin: 0 0 .7rem; font-size: 1.05rem; }
        .marker { display: block; width: max-content; padding: .22rem .42rem; border: 1px solid #b29856; border-radius: 3px; color: #4d360d; background: #f6e8ca; font-size: .83rem; font-weight: 700; z-index: 1; }
        [data-position="relative"] .marker { position: relative; left: .38rem; top: .3rem; }
        [data-position="absolute"] .marker { position: absolute; top: .7rem; right: .7rem; }
        [data-position="fixed"] .marker { position: fixed; top: .7rem; right: .7rem; }
        [data-position="sticky"] .marker { position: sticky; top: 0; }
      </style>
      <body tabindex="0" data-position="${choice}">
        <h1>山页书店活动列表</h1>
        <article id="reading-card">
          <h2>《林间手记》</h2>
          <span class="marker">每单限 4 人</span>
          <p>周六 10:30 · 二楼阅读桌</p>
          <p>从各自选出的一页读起，聊聊书中描写的树林。</p>
          <p>带上你的书或笔记，结束后可以交换一张书签。</p>
        </article>
        <article><h2>手工书签课</h2><p>周日 14:00 · 一楼长桌</p></article>
      </body>
      </html>`;
  }

  positionOptions.addEventListener("change", updatePosition);
  positionOptions.hidden = false;
  positionFrame.hidden = false;
  updatePosition();
})();
