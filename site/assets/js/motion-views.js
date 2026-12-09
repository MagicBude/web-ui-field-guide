(() => {
  "use strict";

  const lab = document.querySelector(".motion-lab");
  const byId = (id) => document.getElementById(id);
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const quiet = byId("motion-quiet");
  const running = new Set();
  const changes = [];
  const motionAllowed = () => !preference.matches && !quiet.checked;

  function play(node, frames, duration, options = {}) {
    if (!motionAllowed() || !node.animate) return null;
    const animation = node.animate(frames, { duration, easing: "cubic-bezier(.22,.68,.3,1)", ...options });
    running.add(animation);
    const release = () => running.delete(animation);
    animation.finished.then(release, release);
    return animation;
  }

  function applyPreference() {
    lab.toggleAttribute("data-quiet", !motionAllowed());
    if (!motionAllowed()) running.forEach((animation) => animation.cancel());
    changes.forEach((update) => update());
  }

  function setupPage() {
    const toggle = byId("motion-book-toggle");
    const frame = byId("motion-book-frame");
    const cover = byId("motion-book-cover");
    const copy = frame.querySelector(".motion-book-copy");
    const status = byId("motion-book-status");
    const shared = byId("transition-mode-shared");
    let animations = [];

    toggle.addEventListener("click", () => {
      const nextIsDetail = frame.dataset.view === "list";
      const before = cover.getBoundingClientRect();
      animations.forEach((animation) => animation.cancel());
      frame.dataset.view = nextIsDetail ? "detail" : "list";
      byId("motion-book-detail").hidden = !nextIsDetail;
      byId("motion-book-view-label").textContent = nextIsDetail ? "活动详情" : "书单";
      toggle.textContent = nextIsDetail ? "返回书单" : "查看详情";
      const viewName = nextIsDetail ? "活动详情" : "书单";
      if (shared.checked && motionAllowed()) {
        const after = cover.getBoundingClientRect();
        const offset = "translate(" + (before.left - after.left) + "px, " + (before.top - after.top) + "px)";
        const scale = "scale(" + before.width / after.width + ", " + before.height / after.height + ")";
        animations = [
          play(cover, [{ transform: offset + " " + scale }, { transform: "none" }], 460),
          play(copy, [{ opacity: .15 }, { opacity: 1 }], 370)
        ].filter(Boolean);
        status.textContent = viewName + " · 同一张封面接到新位置。";
      } else {
        animations = [play(frame, [{ opacity: .22 }, { opacity: 1 }], 360)].filter(Boolean);
        status.textContent = viewName + (motionAllowed() ? " · 整块内容一起淡入。" : " · 已直接显示。");
      }
    });
  }

  function setupStagger() {
    const list = byId("stagger-list");
    const status = byId("stagger-status");
    let animations = [];
    byId("stagger-play").addEventListener("click", () => {
      animations.forEach((animation) => animation.cancel());
      list.dataset.visible = "true";
      animations = Array.from(list.children, (item, index) =>
        play(item, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
          280, { delay: index * 100, fill: "backwards" })).filter(Boolean);
      status.textContent = animations.length ? "三条安排依次入场，间隔 100 毫秒。" : "三条安排已显示。";
    });
    changes.push(() => {
      if (!motionAllowed() && list.dataset.visible === "true") status.textContent = "三条安排已显示。";
    });
  }

  function setupScroll() {
    const scroll = byId("motion-scroll-viewport");
    const story = byId("motion-scroll-reveal");
    const layer = byId("motion-parallax-layer");
    const status = byId("motion-scroll-status");
    const distance = byId("motion-parallax-distance");
    let entry;

    function update() {
      const position = scroll.scrollTop;
      const parallax = motionAllowed() && position > 0;
      layer.style.transform = parallax ? "translateY(" + position * .55 + "px)" : "";
      distance.textContent = "内容 " + Math.round(position) + " px · 背景 "
        + Math.round(parallax ? position * .45 : position) + " px";
      const closeEnough = story.getBoundingClientRect().top < scroll.getBoundingClientRect().bottom - 24;
      if (story.dataset.revealed === "false" && closeEnough) {
        story.dataset.revealed = "true";
        entry = play(story, [{ opacity: .1, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 350);
        status.textContent = "活动步骤已经揭示，滚回去也可再读。";
      }
    }

    scroll.addEventListener("scroll", update, { passive: true });
    scroll.addEventListener("keydown", (event) => {
      if (event.key !== "Home" && event.key !== "End") return;
      event.preventDefault();
      scroll.scrollTop = event.key === "Home" ? 0 : scroll.scrollHeight;
      update();
    });
    byId("motion-scroll-next").addEventListener("click", () => {
      scroll.scrollTop += story.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
      update();
    });
    byId("motion-scroll-reset").addEventListener("click", () => {
      entry?.cancel();
      scroll.scrollTop = 0;
      story.dataset.revealed = "false";
      status.textContent = "活动步骤还在窗口下方。";
      update();
    });
    changes.push(update);
  }

  function setupWait() {
    const stage = byId("motion-wait-stage");
    const start = byId("motion-wait-start");
    const shimmer = byId("motion-shimmer-toggle");
    const ghost = stage.querySelector(".motion-wait-ghost");
    const content = stage.querySelector(".motion-wait-content");
    const status = byId("motion-wait-status");

    start.addEventListener("click", () => {
      if (stage.dataset.state === "loading") return;
      const sweep = shimmer.checked && motionAllowed();
      stage.dataset.state = "loading";
      start.setAttribute("aria-disabled", "true");
      ghost.dataset.sweep = String(sweep);
      content.hidden = true;
      ghost.hidden = false;
      status.textContent = sweep ? "活动加载中，微光扫过一次。" : "活动加载中，显示静态占位。";
      window.setTimeout(() => {
        stage.dataset.state = "ready";
        ghost.hidden = true;
        delete ghost.dataset.sweep;
        content.hidden = false;
        start.removeAttribute("aria-disabled");
        status.textContent = "活动内容已落位，场次摘要的位置保持原样。";
      }, 860);
    });
    changes.push(() => {
      if (!motionAllowed() && stage.dataset.state === "loading") {
        delete ghost.dataset.sweep;
        status.textContent = "活动加载中，显示静态占位。";
      }
    });
  }

  function setupFlip() {
    const card = byId("motion-flip-card");
    const button = byId("motion-flip");
    const status = byId("motion-flip-status");

    button.addEventListener("click", () => {
      const showBack = card.dataset.face === "front";
      card.dataset.face = showBack ? "back" : "front";
      card.querySelector(".motion-front").setAttribute("aria-hidden", String(showBack));
      card.querySelector(".motion-back").setAttribute("aria-hidden", String(!showBack));
      button.textContent = showBack ? "翻回正面" : "翻看背面";
      status.textContent = showBack ? "背面 · 在二楼阅读桌签到。" : "正面 · 周六 10:30。";
    });
  }

  function bindDrag(handle, axis, { start, move, finish }) {
    let gesture;
    const coordinate = axis === "x" ? "clientX" : "clientY";
    handle.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0 || gesture || start() === false) return;
      gesture = { id: event.pointerId, origin: event[coordinate] };
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener("pointermove", (event) => {
      if (gesture?.id === event.pointerId) move(event[coordinate] - gesture.origin);
    });

    function end(event) {
      if (gesture?.id !== event.pointerId) return;
      const cancelled = event.type !== "pointerup";
      const offset = cancelled ? 0 : event[coordinate] - gesture.origin;
      gesture = undefined;
      finish(offset, cancelled);
    }

    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
    handle.addEventListener("lostpointercapture", end);
  }

  function setupStack() {
    const card = byId("motion-stack-card");
    const title = byId("motion-stack-title");
    const time = byId("motion-stack-time");
    const status = byId("motion-stack-status");
    const tickets = [
      ["林间手记", "周六 10:30"], ["河流来信", "周日 14:00"], ["窗外的鸟鸣", "下周六 10:30"]
    ];
    let index = 0;
    let outgoing;
    let dragging = false;

    function show() {
      const [name, slot] = tickets[index];
      title.textContent = "《" + name + "》";
      time.textContent = slot;
      status.textContent = "第 " + (index + 1) + " / " + tickets.length + " 张 · " + name;
      card.style.transform = "";
    }

    function next(direction) {
      if (outgoing) return;
      const from = getComputedStyle(card).transform;
      card.style.transform = "";
      const exit = "translateX(" + direction * (card.offsetWidth + 20) + "px)";
      const animation = play(card, [{ transform: from }, { transform: exit, opacity: .3 }], 230);
      const commit = () => { index = (index + 1) % tickets.length; show(); };
      if (!animation) {
        commit();
        return;
      }
      outgoing = animation;
      const finish = () => {
        if (outgoing !== animation) return;
        outgoing = undefined;
        commit();
      };
      animation.finished.then(finish, finish);
    }

    bindDrag(card, "x", {
      start() {
        if (outgoing) return false;
        dragging = true;
        return true;
      },
      move(offset) {
        if (dragging && motionAllowed()) card.style.transform = "translateX(" + offset + "px)";
      },
      finish(offset, cancelled) {
        if (!dragging) return;
        dragging = false;
        if (!cancelled && Math.abs(offset) > card.offsetWidth / 3) {
          next(Math.sign(offset));
        } else {
          const from = getComputedStyle(card).transform;
          card.style.transform = "";
          play(card, [{ transform: from }, { transform: "none" }], 175);
        }
      }
    });

    byId("motion-stack-next").addEventListener("click", () => {
      dragging = false;
      next(-1);
    });
    byId("motion-stack-reset").addEventListener("click", () => {
      dragging = false;
      const old = outgoing;
      outgoing = undefined;
      old?.cancel();
      index = 0;
      show();
    });
    changes.push(() => {
      if (!motionAllowed()) card.style.transform = "";
    });
  }

  function setupSheet() {
    const sheet = byId("motion-sheet");
    const content = byId("motion-sheet-content");
    const extra = byId("motion-sheet-extra");
    const status = byId("motion-sheet-status");
    const offsets = { closed: 203, peek: 102, full: 14 };
    const stops = {
      closed: ["motion-sheet-close", "面板已收起。"],
      peek: ["motion-sheet-peek", "停在半开 · 可以查看签到提示。"],
      full: ["motion-sheet-full", "停在展开 · 可以读完整的入场信息。"]
    };
    let animation;
    let resting = "closed";
    let origin;

    function offsetAtMoment() {
      const transform = getComputedStyle(sheet).transform;
      return new DOMMatrixReadOnly(transform).m42;
    }

    function setOffset(offset) {
      sheet.style.setProperty("--sheet-offset", offset + "px");
    }

    function settle(stop) {
      const from = getComputedStyle(sheet).transform;
      animation?.cancel();
      origin = undefined;
      resting = stop;
      const target = offsets[stop];
      setOffset(target);
      sheet.dataset.stop = stop;
      content.hidden = stop === "closed";
      extra.hidden = stop !== "full";
      animation = play(sheet, [{ transform: from }, { transform: "translateY(" + target + "px)" }], 230);
      Object.entries(stops).forEach(([key, [id]]) => byId(id).setAttribute("aria-pressed", String(key === stop)));
      status.textContent = stops[stop][1];
    }

    bindDrag(byId("motion-sheet-handle"), "y", {
      start() {
        origin = offsetAtMoment();
        animation?.cancel();
        if (motionAllowed()) {
          setOffset(origin);
          content.hidden = false;
        }
      },
      move(delta) {
        if (origin === undefined || !motionAllowed()) return;
        setOffset(Math.min(offsets.closed, Math.max(offsets.full, origin + delta)));
      },
      finish(delta, cancelled) {
        if (origin === undefined) return;
        const projected = origin + delta;
        const nearest = Object.keys(offsets).reduce((best, key) =>
          Math.abs(offsets[key] - projected) < Math.abs(offsets[best] - projected) ? key : best, resting);
        settle(cancelled ? resting : nearest);
      }
    });

    Object.entries(stops).forEach(([stop, [id]]) => byId(id).addEventListener("click", () => settle(stop)));
    changes.push(() => {
      if (!motionAllowed() && origin !== undefined) settle(resting);
    });
  }

  document.querySelectorAll("[data-motion-demo]").forEach((demo) => { demo.hidden = false; });
  setupPage();
  setupStagger();
  setupScroll();
  setupWait();
  setupFlip();
  setupStack();
  setupSheet();
  quiet.addEventListener("change", applyPreference);
  preference.addEventListener("change", applyPreference);
  applyPreference();
})();
