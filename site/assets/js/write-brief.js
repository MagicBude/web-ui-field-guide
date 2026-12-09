(() => {
  const form = document.getElementById("brief-form");
  const fields = [...form.querySelectorAll("textarea")];
  const examples = document.querySelectorAll("[data-example]");
  const outputArea = document.getElementById("brief-output-area");
  const output = document.getElementById("brief-output");
  const copyStatus = document.getElementById("brief-copy-status");
  const fillStatus = document.getElementById("brief-fill-status");
  const copyButton = document.getElementById("brief-copy");
  const draftStatus = document.getElementById("brief-draft-status");
  const clearButton = document.getElementById("brief-clear");
  const clearConfirm = document.getElementById("brief-clear-confirm");
  const keepButton = document.getElementById("brief-keep");
  const draftKey = "web-ui-field-guide:write-brief:draft:v1";
  const storageUnavailable = "浏览器暂时无法保存草稿。生成需求后可以下载 TXT 或复制文字。";

  function showDraftStatus(message) {
    if (draftStatus.textContent !== message) draftStatus.textContent = message;
  }

  function restoreDraft() {
    let raw;
    try {
      raw = localStorage.getItem(draftKey);
    } catch {
      showDraftStatus(storageUnavailable);
      return;
    }

    try {
      const values = JSON.parse(raw);
      for (const field of fields) {
        if (typeof values?.[field.id] === "string") field.value = values[field.id];
      }
    } catch {
      // A damaged local record can be replaced as soon as the visitor edits a field.
    }
    clearButton.disabled = !fields.some(field => field.value);
    showDraftStatus(clearButton.disabled ? "填写后会在此处显示草稿保存状态。" : "已恢复此浏览器保存的草稿。");
  }

  function saveDraft() {
    const values = Object.fromEntries(fields.map(field => [field.id, field.value]));
    const hasDraft = Object.values(values).some(Boolean);
    clearButton.disabled = !hasDraft;
    if (!hasDraft && !clearConfirm.hidden) showClearConfirmation(false);
    try {
      if (hasDraft) localStorage.setItem(draftKey, JSON.stringify(values));
      else localStorage.removeItem(draftKey);
      showDraftStatus(hasDraft ? "草稿已保存在此浏览器。" : "草稿已清空。");
    } catch {
      showDraftStatus(hasDraft ? storageUnavailable : "页面已清空。浏览器暂时无法更新本地草稿。");
    }
  }

  function hideOutput() {
    outputArea.hidden = true;
    copyStatus.textContent = "";
  }

  form.addEventListener("input", () => {
    hideOutput();
    saveDraft();
  });

  function showClearConfirmation(open) {
    clearButton.setAttribute("aria-expanded", String(open));
    clearConfirm.hidden = !open;
  }

  clearButton.addEventListener("click", () => {
    if (clearConfirm.hidden) {
      showClearConfirmation(true);
      keepButton.focus();
    } else {
      showClearConfirmation(false);
    }
  });
  keepButton.addEventListener("click", () => {
    showClearConfirmation(false);
    clearButton.focus();
  });
  document.getElementById("brief-confirm-clear").addEventListener("click", () => {
    form.reset();
    hideOutput();
    showClearConfirmation(false);
    fillStatus.textContent = "";
    saveDraft();
    fields[0].focus();
  });

  document.getElementById("brief-fill").addEventListener("click", () => {
    let filled = 0;
    for (const example of examples) {
      const field = document.getElementById(example.dataset.example);
      if (field.value.trim()) continue;
      field.value = example.textContent.trim();
      filled++;
    }
    if (filled) {
      hideOutput();
      saveDraft();
    }
    fillStatus.textContent = filled
      ? `已用示例填入 ${filled} 项。可以继续改写。`
      : "每项都已填写。可以直接编辑或生成需求。";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const field of fields) field.value = field.value.trim();
    saveDraft();
    if (!form.reportValidity()) return;
    const parts = fields.map(field => `${field.labels[0].textContent}\n${field.value}`);
    const delivery = "请根据下面的要求制作一个能在浏览器打开的网页。请给我完整文件夹，首页用 index.html，CSS 文件负责样式，需要的交互放在 JavaScript 文件。请告诉我如何打开和验证。";
    output.value = [delivery, ...parts].join("\n\n");
    outputArea.hidden = false;
    copyStatus.textContent = "";
    output.focus();
    output.scrollTop = 0;
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      copyStatus.textContent = "已复制。可以粘贴到你的 AI 对话里。";
    } catch {
      output.focus();
      output.select();
      copyStatus.textContent = "需求已选中。按 Ctrl+C 或使用系统的复制操作。";
    }
  });

  document.getElementById("brief-download").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([output.value], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "网页需求.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    copyStatus.textContent = "已开始下载网页需求。";
  });

  restoreDraft();
  form.hidden = false;

  const motionControls = document.getElementById("brief-motion-controls");
  const motionResult = document.getElementById("brief-motion-result");
  const motionMode = document.getElementById("brief-motion-mode");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let resultAnimation;

  motionControls.hidden = false;
  document.getElementById("brief-motion-show").addEventListener("click", () => {
    const wantsTransition = motionControls.querySelector('input[name="brief-motion"]:checked').value === "short";
    resultAnimation?.cancel();
    motionResult.hidden = false;
    motionMode.hidden = false;
    if (wantsTransition && !reduceMotion.matches && motionResult.animate) {
      resultAnimation = motionResult.animate(
        [{ transform: "translateY(7px)", opacity: 0.55 }, { transform: "none", opacity: 1 }],
        { duration: 220, easing: "ease-out" }
      );
      motionMode.textContent = "结果出现时有一次短过渡。";
    } else {
      motionMode.textContent = wantsTransition && reduceMotion.matches
        ? "浏览器已开启减少动态效果，结果直接显示。"
        : "结果直接显示。";
    }
  });
  reduceMotion.addEventListener("change", () => {
    if (!reduceMotion.matches || resultAnimation?.playState !== "running") return;
    resultAnimation.cancel();
    motionMode.textContent = "浏览器已开启减少动态效果，结果直接显示。";
  });
})();
