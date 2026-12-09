(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const preview = byId("video-preview");
  const engineChoices = byId("video-engines");
  const range = byId("video-time");
  const timeOutput = byId("video-time-output");
  const playButton = byId("video-play");
  const beatState = byId("video-beat-state");
  const description = byId("video-description");
  const syncCue = byId("video-sync-cue");
  const audioChoice = byId("video-audio");
  const counter = byId("video-counter");
  const percentage = byId("video-percent");
  const cards = Array.from(preview.querySelectorAll(".video-album-card"));
  const dots = Array.from(preview.querySelectorAll(".video-dust"));
  const scenes = Array.from(preview.querySelectorAll("[data-video-scene]"));
  const keyframes = Array.from(document.querySelectorAll(".video-beat"));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = Number(range.max);
  const moveStart = 1000;
  const moveEnd = 2500;
  const finalBeat = 4000;
  const beatLabels = ["0–1 秒 · 开场", "1–2.5 秒 · 主要动作", "2.5–4 秒 · 看纸样就位", "4–6 秒 · 读落点"];

  const engines = {
    cube: {
      anchor: "poster-cube", label: "转到下一面", cue: "立方体开始旋转",
      frames: [
        "岚青色封面朝前，先认出立方体的正面。",
        "岚青与月白共用边线。随着盒子转动，两张封面自然交接。",
        "月白一面已经转正，可以读样纸的编号 02。",
        "月白停稳，纸名和样册名同时能读，适合作为封面。"
      ]
    },
    capsule: {
      anchor: "capsule-mask", label: "同一纸面，换光线", cue: "圆角遮罩开始展开",
      frames: [
        "米白底上是纸样 02。先记住纸样和编号的位置。",
        "圆角窗口经过哪里，哪里才显出夜色；窗外仍保持亮色。",
        "夜色铺满画面，纸样及编号的位置和刚开始一样。",
        "夜色停稳，留时间确认纸样编号和样册名。"
      ]
    },
    data: {
      anchor: "data-pulse", label: "纸样与数量", cue: "纸样边上的连线开始伸长",
      frames: [
        "先认出纸样 02 和十字标。此时环形进度还没有填色。",
        "沿伸长的连线看向数字。收录数上升，圆环同时填色。",
        "连线已接到统计，数字停在 6，圆环走完一圈。",
        "让观众读完数量和样册名，数字与圆环保持不动。"
      ]
    },
    particles: {
      anchor: "particle-album", label: "从一叠到六张", cue: "第一张纸样从纸堆弹开",
      frames: [
        "六张纸样叠在一起，只看得到最上面的一张。",
        "先后飞出的纸样带着几点纸屑，往各自的位置展开。",
        "六张纸样都已就位，可以顺着从 01 读到 06。",
        "六张纸样铺平、纸屑散完，最后落到样册名。"
      ]
    }
  };
  const engineAnchors = new Map(Object.entries(engines).map(([key, value]) => [value.anchor, key]));
  let engine = "cube";
  let time = 0;
  let activeFrame = null;
  let previousTick = 0;
  let audioContext;
  let audioBuffer;
  let sound;

  const clamp = (value) => Math.max(0, Math.min(1, value));

  function setText(node, value) {
    if (node.textContent !== value) node.textContent = value;
  }

  function renderScene() {
    const progress = clamp((time - moveStart) / (moveEnd - moveStart));
    const eased = progress * progress * (3 - 2 * progress);
    const end = clamp((time - finalBeat) / 350);
    preview.style.setProperty("--video-end", end);

    if (engine === "cube") {
      preview.style.setProperty("--cube-yaw", `${-8 - 82 * eased}deg`);
      preview.style.setProperty("--cube-pitch", `${-6 + 6 * eased}deg`);
      preview.style.setProperty("--cube-size", 0.88 + 0.12 * eased);
    } else if (engine === "capsule") {
      preview.style.setProperty("--mask-y", `${50 * (1 - eased)}%`);
      preview.style.setProperty("--mask-x", `${50 * (1 - eased ** 0.7)}%`);
      preview.style.setProperty("--mask-round", `${88 * (1 - eased ** 5)}px`);
    } else if (engine === "data") {
      const amount = Math.round(6 * progress);
      const percent = `${Math.round(100 * amount / 6)}%`;
      preview.style.setProperty("--thread", clamp(eased * 1.6));
      preview.style.setProperty("--percent", percent);
      setText(counter, String(amount));
      setText(percentage, percent);
    } else {
      cards.forEach((card, index) => {
        const spread = clamp((time - moveStart - index * 90) / 1050);
        const travel = 1 - (1 - spread) ** 3 + Math.sin(Math.PI * spread) * 0.2;
        const column = index % 3 - 1;
        const row = index < 3 ? -1 : 1;
        card.style.setProperty("--album-x", `calc(${column * travel} * min(24cqw, 121px))`);
        card.style.setProperty("--album-y", `${row * travel * 38}px`);
        card.style.setProperty("--album-angle", `${(1 - spread) * (index - 2.5) * 7}deg`);
      });
      dots.forEach((dot, index) => {
        const trail = clamp((time - moveStart - index * 35) / 900);
        const angle = index * Math.PI / 3;
        dot.style.setProperty("--dust-x", `calc(${trail * Math.cos(angle)} * 27cqw)`);
        dot.style.setProperty("--dust-y", `${trail * Math.sin(angle) * 85}px`);
        dot.style.setProperty("--dust-alpha", Math.sin(Math.PI * trail) * 0.72);
      });
    }
  }

  function render() {
    const beat = time < moveStart ? 0 : time < moveEnd ? 1 : time < finalBeat ? 2 : 3;
    const seconds = (time / 1000).toFixed(1);
    const scene = engines[engine];
    if (range.valueAsNumber !== time) range.value = time;
    range.setAttribute("aria-valuetext", `${seconds} 秒，${beatLabels[beat].split(" · ")[1]}`);
    setText(timeOutput, `${seconds} / 6.0 秒`);
    preview.dataset.beat = String(beat);
    setText(beatState, beatLabels[beat]);
    setText(description, scene.frames[beat]);
    setText(syncCue, time < moveStart
      ? `音画提示 · 1 秒，${scene.cue}，轻掠声在同一刻开始。`
      : beat === 1 ? `音画提示 · 刚才${scene.cue}时对齐了轻掠声。`
        : "音画提示 · 主动作已结束，留时间读画面。");
    keyframes.forEach((button, index) => {
      if (index === beat) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    renderScene();
  }

  function stopSound() {
    if (sound) {
      sound.stop();
      sound = undefined;
    }
  }

  function playSound() {
    if (!audioChoice.checked || audioContext?.state !== "running") return;
    stopSound();
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.onended = () => {
      source.disconnect();
      if (sound === source) sound = undefined;
    };
    sound = source;
    source.start();
  }

  audioChoice.addEventListener("change", async () => {
    if (!audioChoice.checked) {
      stopSound();
      return;
    }
    try {
      if (!audioContext) {
        audioContext = new AudioContext();
        audioBuffer = audioContext.createBuffer(1, Math.round(audioContext.sampleRate * 0.24), audioContext.sampleRate);
        const noise = audioBuffer.getChannelData(0);
        let soft = 0;
        for (let i = 0; i < noise.length; i++) {
          soft += 0.14 * (Math.random() * 2 - 1 - soft);
          noise[i] = soft * Math.sin(Math.PI * i / noise.length) ** 2 * 0.48;
        }
      }
      await audioContext.resume();
    } catch {
      audioChoice.checked = false;
      audioChoice.disabled = true;
      setText(byId("video-audio-status"), "这个浏览器无法试听。可以看时间轴的音画提示。");
    }
  });

  function pause() {
    if (activeFrame !== null) cancelAnimationFrame(activeFrame);
    activeFrame = null;
    stopSound();
    setText(playButton, time === duration ? "重播六秒" : time > 0 ? "继续播放" : "播放六秒");
  }

  function advance(tick) {
    const previousTime = time;
    time = Math.min(duration, time + tick - previousTick);
    previousTick = tick;
    if (previousTime < moveStart && time >= moveStart) playSound();
    render();
    if (time === duration) pause();
    else activeFrame = requestAnimationFrame(advance);
  }

  function goTo(value) {
    time = value;
    pause();
    render();
  }

  function setEngine(next) {
    pause();
    engine = next;
    preview.dataset.engine = engine;
    engineChoices.querySelector(`input[value="${engine}"]`).checked = true;
    scenes.forEach((scene) => { scene.hidden = scene.dataset.videoScene !== engine; });
    setText(byId("video-scene-label"), engines[engine].label);
    render();
  }

  function applyAnchor() {
    const next = engineAnchors.get(location.hash.slice(1));
    if (next) setEngine(next);
  }

  function applyMotionPreference() {
    if (reduceMotion.matches) pause();
    playButton.hidden = reduceMotion.matches;
    byId("video-reduced").hidden = !reduceMotion.matches;
    audioChoice.closest("label").hidden = reduceMotion.matches;
  }

  playButton.addEventListener("click", () => {
    if (activeFrame !== null) {
      pause();
      return;
    }
    if (time === duration) time = 0;
    previousTick = performance.now();
    setText(playButton, "暂停播放");
    activeFrame = requestAnimationFrame(advance);
  });
  range.addEventListener("input", () => goTo(range.valueAsNumber));
  engineChoices.addEventListener("change", (event) => setEngine(event.target.value));
  keyframes.forEach((button) => button.addEventListener("click", () => goTo(Number(button.dataset.videoTime))));
  document.querySelectorAll("[data-video-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      setEngine(link.dataset.videoJump);
      goTo(Number(link.dataset.videoTime));
    });
  });

  const copyButton = byId("video-copy");
  copyButton.addEventListener("click", async () => {
    const prompt = byId("video-prompt");
    const status = byId("video-copy-status");
    try {
      await navigator.clipboard.writeText(prompt.textContent.trim());
      setText(status, "已复制需求。");
    } catch {
      const selection = window.getSelection();
      const text = document.createRange();
      text.selectNodeContents(prompt);
      selection.removeAllRanges();
      selection.addRange(text);
      setText(status, "已选中文字，可以手动复制。");
    }
  });

  engineChoices.hidden = false;
  byId("video-controls").hidden = false;
  byId("video-static-note").hidden = true;
  copyButton.hidden = false;
  setEngine(engine);
  applyAnchor();
  applyMotionPreference();
  window.addEventListener("hashchange", applyAnchor);
  reduceMotion.addEventListener("change", applyMotionPreference);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
})();
