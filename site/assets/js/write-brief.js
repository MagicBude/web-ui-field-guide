(() => {
  const form = document.getElementById("brief-form");
  const fields = [...form.querySelectorAll("textarea")];
  const examples = document.querySelectorAll("[data-example]");
  const outputArea = document.getElementById("brief-output-area");
  const output = document.getElementById("brief-output");
  const copyStatus = document.getElementById("brief-copy-status");
  const fillStatus = document.getElementById("brief-fill-status");
  const copyButton = document.getElementById("brief-copy");

  function hideOutput() {
    outputArea.hidden = true;
    copyStatus.textContent = "";
  }

  form.addEventListener("input", hideOutput);

  document.getElementById("brief-fill").addEventListener("click", () => {
    let filled = 0;
    for (const example of examples) {
      const field = document.getElementById(example.dataset.example);
      if (field.value.trim()) continue;
      field.value = example.textContent.trim();
      filled++;
    }
    if (filled) hideOutput();
    fillStatus.textContent = filled
      ? `已用示例填入 ${filled} 项。可以继续改写。`
      : "每项都已填写。可以直接编辑或生成需求。";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const field of fields) field.value = field.value.trim();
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

  form.hidden = false;
})();
