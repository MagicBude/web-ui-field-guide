(() => {
  const tags = document.getElementById("basics-tags");
  const plain = document.getElementById("basics-plain");
  const semantic = document.getElementById("basics-semantic");
  const tagOutput = document.getElementById("basics-tag-output");
  tags.addEventListener("change", (event) => {
    const useSemantic = event.target.value === "semantic";
    plain.hidden = useSemantic;
    semantic.hidden = !useSemantic;
    const layout = useSemantic ? semantic : plain;
    const labels = Array.from(layout.children, (node) => node.tagName.toLowerCase());
    tagOutput.textContent = "实际标签 " + labels.join(" → ");
  });

  const card = document.getElementById("basics-outer-card");
  const star = document.getElementById("basics-star");
  const eventLog = document.getElementById("basics-event-log");
  star.addEventListener("click", (event) => {
    const saved = star.getAttribute("aria-pressed") === "true";
    star.setAttribute("aria-pressed", String(!saved));
    star.firstElementChild.textContent = saved ? "☆" : "★";
    eventLog.textContent = "① 星标收到点击，" + (saved ? "已取消收藏。" : "已收藏。");
    if (document.getElementById("basics-stop-bubble").checked) event.stopPropagation();
  });
  card.addEventListener("click", (event) => {
    if (star.contains(event.target)) {
      eventLog.textContent += " ② 外层书卡收到同一次点击。";
    } else {
      eventLog.textContent = "外层书卡收到点击。";
    }
  });

  const preference = document.getElementById("basics-pref");
  const storageStatus = document.getElementById("basics-storage-status");
  const key = "web-ui-field-guide:browser-basics:genre";
  try {
    preference.value = localStorage.getItem(key) || "";
    storageStatus.textContent = preference.value
      ? "重新打开后读到了偏好 " + preference.value + "。"
      : "这里还没有保存过书架偏好。";
  } catch {
    storageStatus.textContent = "浏览器暂时无法读取本地记录。";
  }
  document.getElementById("basics-store").addEventListener("click", () => {
    if (!preference.value) {
      storageStatus.textContent = "先选一个类别。";
      return;
    }
    try {
      localStorage.setItem(key, preference.value);
      storageStatus.textContent = "已保存 " + preference.value + "。请重新打开检查。";
    } catch {
      storageStatus.textContent = "浏览器暂时无法保存本地记录。";
    }
  });
  document.getElementById("basics-forget").addEventListener("click", () => {
    try {
      localStorage.removeItem(key);
      preference.value = "";
      storageStatus.textContent = "本例的书架偏好已清除。";
    } catch {
      storageStatus.textContent = "浏览器暂时无法清除本地记录。";
    }
  });
  document.getElementById("basics-reopen").addEventListener("click", () => location.reload());

  const host = document.getElementById("basics-host-area");
  const bridgeLog = document.getElementById("basics-bridge-log");
  host.addEventListener("change", () => {
    bridgeLog.textContent = "等待当前环境中的请求。";
  });
  document.getElementById("basics-send").addEventListener("click", () => {
    const app = host.querySelector("input:checked").value === "app";
    bridgeLog.textContent = app
      ? "网页发出扫码请求 → App 接收 → 网页收到回执，借阅码是 SAMPLE-014。"
      : "网页尝试请求扫码 → 当前环境未提供这项能力 → 提示读者手动输入借阅码。";
  });

  tags.hidden = false;
  document.getElementById("basics-click-area").hidden = false;
  document.getElementById("basics-pref-area").hidden = false;
  host.hidden = false;
})();
