(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const selected = (group) => document.querySelector("input[name='" + group + "']:checked").value;

  function setupWindow() {
    const preview = byId("mobile-preview");
    const system = byId("mobile-system-bar");
    const systemBottom = byId("mobile-system-bottom");
    const hostBar = byId("mobile-host-bar");
    const pageBack = byId("mobile-page-back");
    const hidePageBack = byId("mobile-hide-page-back");
    const status = byId("mobile-shell-status");
    const explanations = {
      normal: "系统栏单独占一层",
      edge: "背景延伸至系统栏背后，状态栏文字仍可见",
      immersive: "模拟隐藏顶部状态栏和底部手势区"
    };

    function show() {
      const host = selected("mobile-host");
      const screen = selected("mobile-screen");
      const inApp = host === "app";
      preview.dataset.host = host;
      preview.dataset.screen = screen;
      system.hidden = screen === "immersive";
      systemBottom.hidden = screen === "immersive";
      hostBar.textContent = inApp ? "App 标题栏 · 返回 App" : "浏览器栏 · shan.example";
      pageBack.hidden = hidePageBack.checked;
      const mode = inApp ? "App 窗口" : "浏览器窗口";
      const returns = hidePageBack.checked ? "网页返回已收起" : "网页返回可见";
      status.textContent = mode + "。 " + explanations[screen] + "。 " + returns + "。";
    }

    document.querySelector(".mobile-shell-controls").addEventListener("change", show);
    show();
  }

  function setupHaptic() {
    const enable = byId("haptic-enable");
    const tap = byId("haptic-tap");
    const pulse = byId("haptic-pulse");
    const status = byId("haptic-status");
    let saved = false;

    tap.addEventListener("click", () => {
      saved = !saved;
      tap.setAttribute("aria-pressed", String(saved));
      pulse.dataset.pulse = enable.checked ? "on" : "off";
      status.textContent = (saved ? "已收藏" : "已取消收藏")
        + (enable.checked ? " · 图示模拟一次轻振" : " · 文字确认");
    });
  }

  function setupOrientation() {
    const orientation = byId("orientation-window");
    const status = byId("orientation-status");

    function show() {
      const direction = selected("mobile-orientation");
      orientation.dataset.orientation = direction;
      status.textContent = direction === "landscape"
        ? "横向窗口 · 活动图和场次并排"
        : "竖向窗口 · 活动图在场次上方";
    }

    document.querySelector("#orientation .mobile-options").addEventListener("change", show);
    show();
  }

  function setupShare() {
    const metadata = byId("share-metadata");
    const title = byId("share-card-title");
    const summary = byId("share-card-summary");
    const art = byId("share-art");
    const status = byId("share-status");
    const address = "https://shan.example/reading";

    function show() {
      const rich = selected("mobile-share") === "complete";
      title.hidden = !rich;
      summary.hidden = !rich;
      art.hidden = !rich;
      const fields = rich ? [
        ["og:title", title.textContent],
        ["og:description", summary.textContent],
        ["og:image", "https://shan.example/reading.jpg"],
        ["og:type", "website"],
        ["og:url", address]
      ] : [["链接地址", address]];

      metadata.replaceChildren(...fields.map(([field, value]) => {
        const row = document.createElement("div");
        const key = document.createElement("dt");
        const detail = document.createElement("dd");
        key.textContent = field;
        detail.textContent = value;
        row.append(key, detail);
        return row;
      }));
      status.textContent = rich ? "聊天预览示意 · 标题、摘要和图像" : "聊天预览示意 · 只有链接";
    }

    document.querySelector("#share-preview .mobile-options").addEventListener("change", show);
    show();
  }

  function setupOffline() {
    const disconnect = byId("offline-disconnect");
    const connection = byId("offline-connection");
    const info = byId("offline-info");
    const save = byId("offline-save");
    const submit = byId("offline-submit");
    const result = byId("offline-result");
    const event = "林间手记读书会，周六 10:30，二楼阅读桌。";
    let cached = false;
    let registration = "waiting";

    function show() {
      const offline = disconnect.checked;
      connection.textContent = offline ? "模拟离线" : "模拟在线";
      connection.toggleAttribute("data-offline", offline);
      if (offline) {
        info.textContent = cached ? "来自本地副本 · " + event : "离线时没有已保存的活动说明。";
      } else {
        info.textContent = "活动说明 · " + event;
      }
      save.setAttribute("aria-disabled", String(offline || cached));
      save.textContent = cached ? "说明已保留" : "保存活动说明";
      submit.setAttribute("aria-disabled", String(registration === "confirmed"));
    }

    disconnect.addEventListener("change", () => {
      show();
      if (registration === "failed" && !disconnect.checked) {
        result.textContent = "已模拟恢复连接。刚才的报名未提交，可以重新提交。";
      }
    });

    save.addEventListener("click", () => {
      if (disconnect.checked || cached) return;
      cached = true;
      show();
      result.textContent = "已为本次演示保存活动说明，可以试着断网。";
    });

    submit.addEventListener("click", () => {
      if (registration === "confirmed") return;
      if (disconnect.checked) {
        registration = "failed";
        result.textContent = "当前离线，报名未提交。恢复连接后可再试。";
      } else {
        registration = "confirmed";
        result.textContent = "模拟报名成功 · 林间手记读书会";
      }
      show();
    });

    show();
  }

  document.querySelectorAll("[data-mobile-demo]").forEach((demo) => { demo.hidden = false; });
  setupWindow();
  setupHaptic();
  setupOrientation();
  setupShare();
  setupOffline();
})();
