(() => {
  const total = 800;
  const topics = {
    transition: {
      title: "能看见它移过去吗？",
      definition: "从开始的样子逐渐变到结束的样子，叫过渡（Transition）。留意上下两行的书分别怎样到达右端。",
      labels: ["直接归架", "滑动归架"],
      durations: [0, total],
      question: "停在 400 毫秒，看哪本书已经到达终点，哪本还在途中。",
      answer: "直接归架的书已经在右端。用 800 毫秒匀速滑动的书刚走了一半。",
      prompt: "点“归架”后，把书从待归架的位置平滑移到右端书架，在途中能看见同一张书封。"
    },
    duration: {
      title: "谁先到书架？",
      definition: "从动作发生到停稳经过的时间叫时长（Duration）。两本书同时匀速出发，上面用 400 毫秒，下面用 800 毫秒。",
      labels: ["400 毫秒", "800 毫秒"],
      durations: [400, total],
      question: "点“停在 400 毫秒”。同样从左边出发，两本书分别到了哪里？",
      answer: "上面已经走完，同一时刻下面只走了一半。两本书的起点和终点都相同。",
      prompt: "点“归架”后，让封面在 400 毫秒内匀速移入右侧书架，停在最右端。"
    },
    easing: {
      title: "同一时间到达，中途也一样快吗？",
      definition: "移动过程中的速度怎样变化，叫缓动（Easing）。两本书都用 800 毫秒，观察下面那本怎样逐渐减速。",
      labels: ["匀速前进", "先快后慢"],
      durations: [total, total],
      question: "停在一半时间，看相邻刻度。下面那本书比匀速移动的多走了多少？",
      answer: "400 毫秒时，上面走了全程的 50%，下面走了 75%。下面还剩较短的一段路，在剩余时间里慢慢靠近终点。",
      prompt: "归架动效用 800 毫秒，刚出发时快，靠近书架时慢下来。和匀速版本在同一位置停稳。"
    },
    "reduced-motion": {
      title: "省去滑动，还能认出结果吗？",
      definition: "减弱动效（Reduced Motion）可以给希望减少移动的读者另一种呈现。上行演示常规滑动，下行在操作后直接显示归架结果。",
      labels: ["常规滑动", "减弱动效"],
      durations: [total, 0],
      question: "停在 400 毫秒，读下行的文字。没有移动过程时，你从哪里知道归架已经完成？",
      answer: "下行在归架触发后直接到书架，旁边写“已归架”。两种呈现最后显示同一结果。",
      prompt: "点“归架”后把书移到右侧书架；设备开启减少动态效果时直接显示右端的书。两种情况下都用文字提示“已归架”。"
    }
  };
  const byId = id => document.getElementById(id);
  const links = [...document.querySelectorAll(".mt-topics a")];
  const books = [...document.querySelectorAll(".mt-book")];
  const labels = [byId("label-a"), byId("label-b")];
  const positions = [byId("position-a"), byId("position-b")];
  const slider = byId("motion-time");
  const play = byId("play-motion");
  const status = byId("motion-status");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const curves = ["linear", "cubic-bezier(.333333, .666667, .666667, 1)"];
  let topicId;
  let frame = 0;

  function positionAt(lane, elapsed, started) {
    if (!started) return 0;
    const duration = topics[topicId].durations[lane];
    const ratio = duration ? Math.min(1, elapsed / duration) : 1;
    // The second curve has uniformly spaced x control points, so x = time.
    return lane === 1 && topicId === "easing" ? 1 - (1 - ratio) ** 2 : ratio;
  }

  function showTime(elapsed, started, freeze) {
    slider.value = Math.round(elapsed / 10) * 10;
    slider.setAttribute("aria-valuetext", slider.value + " 毫秒");
    byId("time-readout").textContent = slider.value + " / 800 毫秒";
    books.forEach((book, lane) => {
      const position = positionAt(lane, elapsed, started);
      if (freeze) {
        book.style.transition = "none";
        book.style.left = position * 100 + "%";
      }
      positions[lane].textContent = position === 0 ? "起点" : position === 1 ? "已归架" : "已走 " + Math.round(position * 100) + "%";
    });
  }

  function freezeAt(elapsed) {
    cancelAnimationFrame(frame);
    showTime(elapsed, elapsed > 0, true);
  }

  function setTopic() {
    topicId = links.find(link => link.hash === location.hash)?.id || "transition";
    const topic = topics[topicId];
    const active = byId(topicId);
    for (const link of links) {
      if (link === active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    byId("topic-title").textContent = topic.title;
    byId("topic-definition").textContent = topic.definition;
    labels.forEach((label, lane) => { label.textContent = topic.labels[lane]; });
    byId("observation").textContent = topic.question;
    byId("answer").open = false;
    byId("answer-text").textContent = topic.answer;
    byId("ai-prompt").textContent = topic.prompt;
    byId("term-link").textContent = "读“" + active.textContent + "”的词条 →";
    byId("term-link").href = "../../terms/entry/index.html?id=" + topicId;
    freezeAt(0);
    play.textContent = reduced.matches ? "直接看终点" : "重播归架";
    status.textContent = reduced.matches
      ? "系统已开启减少动态效果。拖动时间尺可看各个瞬间，点“直接看终点”可查看归架结果。"
      : "从起点开始。点“重播归架”，两行会同时出发。";
  }

  play.addEventListener("click", () => {
    if (reduced.matches) {
      freezeAt(total);
      status.textContent = "两本书都已归架。拖动时间尺可以逐帧查看途中位置。";
      return;
    }
    freezeAt(0);
    // Commit the starting positions so an immediate replay also starts on the left.
    books[0].getBoundingClientRect();
    const start = performance.now();
    books.forEach((book, lane) => {
      const curve = topicId === "easing" && lane === 1 ? curves[1] : curves[0];
      book.style.transition = "left " + topics[topicId].durations[lane] + "ms " + curve;
      book.style.left = "100%";
    });
    status.textContent = "正在回放。也可以用时间尺停在途中。";
    function update(now) {
      const elapsed = Math.min(total, Math.max(0, now - start));
      showTime(elapsed, true, elapsed === total);
      if (elapsed < total) frame = requestAnimationFrame(update);
      else status.textContent = "两本书都已归架。可再次回放，或停在 400 毫秒作比较。";
    }
    frame = requestAnimationFrame(update);
  });
  byId("half-time").addEventListener("click", () => {
    freezeAt(total / 2);
    status.textContent = "已停在 400 毫秒。看两本书分别走了多远。";
  });
  slider.addEventListener("input", () => {
    freezeAt(Number(slider.value));
    status.textContent = "当前显示手动选定的瞬间。";
  });
  window.addEventListener("hashchange", setTopic);
  reduced.addEventListener("change", setTopic);
  setTopic();
})();
