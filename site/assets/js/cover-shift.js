(() => {
  const play = document.getElementById("cover-play");
  const status = document.getElementById("cover-status");
  const cards = Array.from(document.querySelectorAll("[data-cover-card]"), panel => ({
    panel,
    action: panel.querySelector(".cover-action"),
    slot: panel.querySelector(".cover-slot"),
    print: panel.querySelector(".cover-print"),
    placeholder: panel.querySelector(".cover-placeholder"),
    marker: panel.querySelector(".cover-marker"),
    result: panel.nextElementSibling.querySelector("[data-cover-result]")
  }));
  let loading = false;
  let loaded = false;

  function setCovers(visible) {
    for (const card of cards) {
      card.panel.toggleAttribute("data-waiting", !visible);
      card.print.hidden = !visible;
      if (card.placeholder) card.placeholder.hidden = visible;
    }
  }

  function drawReadings() {
    for (const card of cards) {
      // The unreserved slot enters normal flow only once the cover is visible.
      const moved = loaded && !card.placeholder ? card.slot.getBoundingClientRect().height : 0;
      const actionTop = card.action.getBoundingClientRect().top - card.panel.getBoundingClientRect().top;
      card.marker.style.setProperty("--cover-marker-y", `${actionTop - moved}px`);
      card.result.textContent = loaded ? (moved ? `下移 ${Math.round(moved)} 像素` : "位置没变") : "待观察";
    }
  }

  play.addEventListener("click", () => {
    if (loading) return;
    loading = true;
    loaded = false;
    play.setAttribute("aria-disabled", "true");
    status.textContent = "正在等待封面出现…";
    setCovers(false);
    drawReadings();

    window.setTimeout(() => {
      setCovers(true);
      loading = false;
      loaded = true;
      drawReadings();
      status.textContent = "两张封面已出现。没留位置的按钮下移，先留位置的按钮留在原处。";
      play.textContent = "重播加载";
      play.removeAttribute("aria-disabled");
    }, 1200);
  });

  const panelSize = new ResizeObserver(drawReadings);
  document.getElementById("cover-controls").hidden = false;
  setCovers(false);
  for (const card of cards) {
    card.marker.hidden = false;
    card.result.parentElement.hidden = false;
    panelSize.observe(card.panel);
  }
  drawReadings();
})();
