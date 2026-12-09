(() => {
  "use strict";

  const books = [
    "林间手记", "河流来信", "窗外的鸟鸣", "草木四季", "纸间花园",
    "沿着山脊走", "旧街一公里", "桥下之后", "晚归的路灯", "山顶的邮局",
    "在雨中读诗", "开往海边", "两座钟楼", "冬日下午", "回到小书店"
  ];
  const byId = (id) => document.getElementById(id);

  function bookRow(index) {
    const row = document.createElement("li");
    const number = document.createElement("span");
    const name = document.createElement("strong");
    number.className = "loading-book-number";
    number.textContent = String(index + 1);
    name.textContent = books[index % books.length];
    row.append(number, name);
    return row;
  }

  function setupInfinite() {
    const scroll = byId("infinite-viewport");
    const list = byId("infinite-books");
    const next = byId("infinite-next");
    const status = byId("infinite-status");
    let count = 0;
    let pending;

    function appendBatch() {
      const batchEnd = Math.min(count + 5, books.length);
      while (count < batchEnd) {
        list.append(bookRow(count));
        count += 1;
      }
      const complete = count === books.length;
      next.setAttribute("aria-disabled", String(complete));
      status.textContent = complete
        ? "已接入 15 / 15 本 · 已经到底"
        : "已接入 " + count + " / " + books.length + " 本";
    }

    function checkBottom() {
      const remaining = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop;
      if (pending || count === books.length || remaining > 12) return;
      next.setAttribute("aria-disabled", "true");
      status.textContent = "已接入 " + count + " / " + books.length + " 本 · 正在追加";
      pending = window.setTimeout(() => {
        pending = undefined;
        appendBatch();
      }, 430);
    }

    scroll.addEventListener("scroll", checkBottom, { passive: true });
    next.addEventListener("click", () => {
      if (next.getAttribute("aria-disabled") === "true") return;
      scroll.scrollTop = scroll.scrollHeight;
      checkBottom();
    });
    byId("infinite-reset").addEventListener("click", () => {
      window.clearTimeout(pending);
      pending = undefined;
      count = 0;
      list.replaceChildren();
      appendBatch();
      scroll.scrollTop = 0;
    });
    appendBatch();
  }

  function setupVirtual() {
    const scroll = byId("virtual-viewport");
    const track = byId("virtual-height");
    const list = byId("virtual-books");
    const status = byId("virtual-status");
    const rowHeight = 38;
    const total = 1000;
    let previousRange = "";
    let announce;
    list.style.setProperty("--book-row-height", rowHeight + "px");
    track.style.height = total * rowHeight + "px";

    function draw() {
      const firstVisible = Math.floor(scroll.scrollTop / rowHeight);
      const endVisible = Math.min(total, Math.ceil((scroll.scrollTop + scroll.clientHeight) / rowHeight));
      const start = Math.max(0, firstVisible - 1);
      const end = Math.min(total, endVisible + 1);
      const range = start + ":" + end;
      if (range === previousRange) return;
      previousRange = range;
      const rows = [];
      for (let index = start; index < end; index += 1) {
        const row = bookRow(index);
        row.setAttribute("aria-posinset", String(index + 1));
        row.setAttribute("aria-setsize", String(total));
        rows.push(row);
      }
      list.style.transform = "translateY(" + start * rowHeight + "px)";
      list.replaceChildren(...rows);
      window.clearTimeout(announce);
      announce = window.setTimeout(() => {
        status.textContent = "书单共 1,000 本 · 实际绘制第 " + (start + 1) + "–" + end + " 行，共 " + rows.length + " 行";
      }, 110);
    }

    scroll.addEventListener("scroll", draw, { passive: true });
    byId("virtual-start").addEventListener("click", () => {
      scroll.scrollTop = 0;
      draw();
    });
    byId("virtual-end").addEventListener("click", () => {
      scroll.scrollTop = scroll.scrollHeight;
      draw();
    });
    draw();
  }

  function setupOptimistic() {
    const save = byId("optimistic-save");
    const fail = byId("optimistic-fail");
    const shown = byId("optimistic-shown");
    const confirmed = byId("optimistic-confirmed");
    const status = byId("optimistic-status");
    let serverSaved = false;
    let queued = false;

    function show(saved) {
      save.setAttribute("aria-pressed", String(saved));
      shown.textContent = saved ? "已收藏" : "未收藏";
    }

    save.addEventListener("click", () => {
      if (queued) return;
      const nextSaved = !serverSaved;
      const willFail = fail.checked;
      fail.checked = false;
      queued = true;
      show(nextSaved);
      save.setAttribute("aria-disabled", "true");
      status.textContent = "操作已排队，等待模拟服务端回复。";
      window.setTimeout(() => {
        if (willFail) {
          show(serverSaved);
          status.textContent = "保存失败，已恢复原来的状态，可以再试一次。";
        } else {
          serverSaved = nextSaved;
          confirmed.textContent = shown.textContent;
          status.textContent = "保存成功，服务端记录已同步。";
        }
        queued = false;
        save.removeAttribute("aria-disabled");
      }, 900);
    });
  }

  function setupTiming() {
    const input = byId("timing-input");
    const status = byId("timing-status");
    const burst = byId("timing-burst");
    const counts = { raw: 0, debounce: 0, throttle: 0 };
    const interval = 320;
    let pauseTimer;
    let throttleTimer;
    let burstTimer;
    let lastThrottle = -Infinity;

    function record(kind) {
      counts[kind] += 1;
      byId("timing-" + kind).textContent = counts[kind] + " 次";
      byId("timing-" + kind + "-value").textContent = input.value || "（空关键词）";
    }

    function runThrottle() {
      throttleTimer = undefined;
      lastThrottle = performance.now();
      record("throttle");
    }

    function onInput() {
      record("raw");
      window.clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(() => {
        record("debounce");
        status.textContent = "停输后统计 · 每次输入 " + counts.raw
          + " 次，防抖 " + counts.debounce + " 次，节流 " + counts.throttle + " 次。";
      }, interval);
      const remaining = interval - (performance.now() - lastThrottle);
      if (remaining <= 0) {
        window.clearTimeout(throttleTimer);
        runThrottle();
      } else if (throttleTimer === undefined) {
        throttleTimer = window.setTimeout(runThrottle, Math.ceil(remaining));
      }
    }

    function reset() {
      window.clearTimeout(pauseTimer);
      window.clearTimeout(throttleTimer);
      window.clearTimeout(burstTimer);
      throttleTimer = undefined;
      lastThrottle = -Infinity;
      input.readOnly = false;
      input.value = "";
      burst.removeAttribute("aria-disabled");
      for (const kind of Object.keys(counts)) {
        counts[kind] = 0;
        byId("timing-" + kind).textContent = "0 次";
        byId("timing-" + kind + "-value").textContent = "尚未执行";
      }
      status.textContent = "两种做法都用 320 毫秒来比较。";
    }

    input.addEventListener("input", (event) => {
      if (!event.isComposing) onInput();
    });
    byId("timing-reset").addEventListener("click", reset);
    burst.addEventListener("click", () => {
      if (input.readOnly) return;
      reset();
      input.readOnly = true;
      burst.setAttribute("aria-disabled", "true");
      const words = [..."寻找河边的故事"];
      status.textContent = "正在逐字输入，停下来后比较次数。";

      function typeNext() {
        input.value += words.shift();
        onInput();
        if (words.length) {
          burstTimer = window.setTimeout(typeNext, 90);
        } else {
          input.readOnly = false;
          burst.removeAttribute("aria-disabled");
        }
      }

      typeNext();
    });
  }

  function setupLazy() {
    const scroll = byId("lazy-viewport");
    const gallery = byId("lazy-gallery");
    const eager = byId("lazy-eager");
    const status = byId("lazy-status");
    const tones = ["#365d4e", "#497276", "#87573b", "#485979"];
    const cards = books.slice(0, 8).map((book) => {
      const item = document.createElement("li");
      const slot = document.createElement("span");
      const title = document.createElement("strong");
      slot.className = "loading-cover-slot";
      slot.setAttribute("aria-hidden", "true");
      title.textContent = book;
      item.append(slot, title);
      gallery.append(item);
      return { item, slot };
    });

    function prepare() {
      let count = 0;
      cards.forEach(({ item, slot }, index) => {
        const entersView = item.offsetTop < scroll.scrollTop + scroll.clientHeight
          && item.offsetTop + item.offsetHeight > scroll.scrollTop;
        if ((eager.checked || entersView) && !slot.firstElementChild) {
          const cover = document.createElement("span");
          cover.className = "loading-cover-art";
          cover.style.setProperty("--cover-tone", tones[index % tones.length]);
          slot.replaceChildren(cover);
        }
        if (slot.firstElementChild) count += 1;
      });
      const text = "已准备 " + count + " / " + cards.length + " 张封面";
      if (status.textContent !== text) status.textContent = text;
    }

    function reset() {
      scroll.scrollTop = 0;
      cards.forEach(({ slot }) => { slot.textContent = "等封面"; });
      prepare();
    }

    scroll.addEventListener("scroll", prepare, { passive: true });
    eager.addEventListener("change", reset);
    byId("lazy-reset").addEventListener("click", reset);
    byId("lazy-next").addEventListener("click", () => {
      scroll.scrollTop += cards[2].item.offsetTop - cards[0].item.offsetTop;
      prepare();
    });
    reset();
  }

  function setupFirstScreen() {
    const select = byId("first-mode");
    const preview = byId("first-preview");
    const timeline = byId("first-timeline");
    const status = byId("first-status");
    let timers = [];
    const started = [0, "开始打开，预览区域暂时空白", 0];
    const timelines = {
      text: [
        started, [240, "活动标题出现，可以开始读", 1],
        [640, "报名入口准备好", 2], [1080, "活动封面出现", 3]
      ],
      together: [started, [1080, "标题、报名入口和封面同时出现", 3]]
    };

    function clearPlayback() {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers = [];
      timeline.replaceChildren(...timelines[select.value].map(([milliseconds, label]) => {
        const item = document.createElement("li");
        const time = document.createElement("time");
        time.dateTime = "PT" + milliseconds / 1000 + "S";
        time.textContent = milliseconds + " ms";
        item.append(time, label);
        return item;
      }));
      preview.dataset.stage = "3";
      status.textContent = "点“重放打开首页”开始计时。";
    }

    function play() {
      clearPlayback();
      timelines[select.value].forEach(([milliseconds, label, stage], index) => {
        const showStep = () => {
          preview.dataset.stage = String(stage);
          timeline.querySelector("[aria-current]")?.removeAttribute("aria-current");
          timeline.children[index].setAttribute("aria-current", "step");
          status.textContent = milliseconds + " 毫秒 · " + label + "。";
        };
        if (milliseconds === 0) {
          showStep();
        } else {
          timers.push(window.setTimeout(showStep, milliseconds));
        }
      });
    }

    select.addEventListener("change", clearPlayback);
    byId("first-run").addEventListener("click", play);
    clearPlayback();
  }

  function setupCache() {
    const copy = byId("cache-copy");
    const source = byId("cache-source");
    const route = byId("cache-route");
    const status = byId("cache-status");
    let serverVersion = 1;
    let cachedVersion = 0;
    let fresh = false;
    let requests = 0;
    let downloads = 0;

    function show(path, message) {
      copy.textContent = cachedVersion
        ? "第 " + cachedVersion + " 版 · " + (fresh ? "有效" : "已过期")
        : "尚未保存";
      source.textContent = "第 " + serverVersion + " 版";
      route.textContent = path;
      status.textContent = message + "已请求 " + requests + " 次，已下载正文 " + downloads + " 次。";
    }

    byId("cache-read").addEventListener("click", () => {
      if (fresh) {
        show("浏览器 → 直接读取本地副本（无需请求）", "复用已有版本。");
        return;
      }
      requests += 1;
      fresh = true;
      if (cachedVersion === serverVersion) {
        show("浏览器 → 携带本地版本标记询问服务器 → 304 → 复用副本", "服务器确认书单没有变化。");
      } else {
        const request = cachedVersion ? "核对本地版本" : "请求书单";
        downloads += 1;
        cachedVersion = serverVersion;
        show("浏览器 → " + request + " → 服务器返回 200 和正文", "已保存第 " + cachedVersion + " 版。");
      }
    });
    byId("cache-expire").addEventListener("click", () => {
      fresh = false;
      show("浏览器 → 下次读取时询问服务器", cachedVersion ? "现有副本已过期。" : "当前还没有副本。");
    });
    byId("cache-publish").addEventListener("click", () => {
      serverVersion += 1;
      show("服务器 → 发布第 " + serverVersion + " 版", fresh ? "本地副本仍在有效期内。" : "");
    });
  }

  function setupCors() {
    const origin = byId("cors-origin");
    const policy = byId("cors-policy");
    const request = byId("cors-request");
    const response = byId("cors-response");
    const result = byId("cors-status");
    const allowedOrigins = { allow: "https://shop.example", other: "https://another.example" };

    function show() {
      const cross = origin.value === "cross";
      const host = cross ? "catalog.example" : "shop.example";
      const allowedOrigin = allowedOrigins[policy.value];
      const canRead = !cross || policy.value === "allow";
      request.textContent = "网页 → 请求 https://" + host + " 的书单";
      response.textContent = "服务器返回 200，" + (allowedOrigin
        ? "Access-Control-Allow-Origin 指向 " + allowedOrigin
        : "没有提供跨源许可");
      result.toggleAttribute("data-blocked", !canRead);
      result.textContent = canRead
        ? "网页可以读取书单。" + (cross ? " 来源与许可相符。" : " 网页和接口同源。")
        : "浏览器拦截读取。服务器已响应，网页拿不到内容。";
    }

    origin.addEventListener("change", show);
    policy.addEventListener("change", show);
    show();
  }

  document.querySelectorAll("[data-loading-demo]").forEach((demo) => { demo.hidden = false; });
  setupInfinite();
  setupVirtual();
  setupOptimistic();
  setupTiming();
  setupLazy();
  setupFirstScreen();
  setupCache();
  setupCors();
})();
