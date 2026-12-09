(() => {
  const demo = document.querySelector('.mobile-gestures');
  const get = name => demo.querySelector(`#mg-${name}`);

  function trackPointer(surface, { canStart, start, move, release, cancel }) {
    let trace = null;
    surface.addEventListener('pointerdown', event => {
      if (trace || !event.isPrimary || event.button !== 0 || (canStart && !canStart())) return;
      trace = { id: event.pointerId, x: event.clientX, y: event.clientY, start: performance.now(), distance: 0 };
      surface.setPointerCapture(event.pointerId);
      start?.();
    });
    function delta(event) {
      const x = event.clientX - trace.x;
      const y = event.clientY - trace.y;
      trace.distance = Math.max(trace.distance, Math.hypot(x, y));
      return { x, y, distance: trace.distance, elapsed: performance.now() - trace.start };
    }
    surface.addEventListener('pointermove', event => {
      if (trace?.id === event.pointerId) move?.(delta(event));
    });
    surface.addEventListener('pointerup', event => {
      if (trace?.id !== event.pointerId) return;
      const movement = delta(event);
      trace = null;
      release(movement, event);
    });
    function cancelPointer(event) {
      if (trace?.id !== event.pointerId) return;
      trace = null;
      cancel?.();
    }
    surface.addEventListener('pointercancel', cancelPointer);
    surface.addEventListener('lostpointercapture', cancelPointer);
  }

  const tabs = get('tabs');
  const tap = get('tap');
  const pickup = get('pickup');
  const panels = {
    home: ['首页', '欢迎来到山页书店，读书会在周末举行。'],
    events: ['活动', '今天安排了周末共读和午后诗会。'],
    tickets: ['我的票', '周末共读 · 13:40 开放取票'],
  };
  let tapTimer;

  function showPickup(show) {
    pickup.hidden = !show;
    tap.setAttribute('aria-expanded', String(show));
    tap.textContent = show ? '收起取票口' : '查看取票口';
  }

  function openTab(tab) {
    const [title, intro] = panels[tab];
    get('panel-title').textContent = title;
    get('panel-intro').textContent = intro;
    get('ticket-pickup').hidden = tab !== 'tickets';
    for (const button of tabs.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.mgTab === tab));
    }
  }

  tabs.addEventListener('click', event => {
    const selected = event.target.closest('[data-mg-tab]');
    if (selected) openTab(selected.dataset.mgTab);
  });
  tap.addEventListener('click', () => {
    clearTimeout(tapTimer);
    tap.dataset.feedback = '';
    tapTimer = setTimeout(() => { delete tap.dataset.feedback; }, 360);
    showPickup(pickup.hidden);
  });

  const poster = get('poster');
  const reopen = get('reopen-poster');
  const underlay = get('underlay-action');
  const closePoster = get('close-poster');
  let underlayCount = 0;

  function openPoster(isOpen) {
    poster.hidden = !isOpen;
    reopen.disabled = isOpen;
    underlay.disabled = isOpen;
  }

  function updateUnderlayStatus() {
    get('close-status').textContent = `取票信息打开 ${underlayCount} 次。`;
  }

  underlay.addEventListener('click', () => {
    underlayCount += 1;
    updateUnderlayStatus();
  });
  closePoster.addEventListener('click', () => {
    openPoster(false);
    if (get('close-modes').querySelector('input:checked').value === 'simulate') underlay.click();
    reopen.focus();
  });
  reopen.addEventListener('click', () => {
    openPoster(true);
    closePoster.focus();
  });

  const scrollBox = get('scroll');
  const pullMeter = get('pull-meter');
  const refresh = get('refresh');
  const bounce = get('bounce');
  const newTicket = get('new-ticket');
  const refreshStatus = get('refresh-status');
  const refreshThreshold = 80;
  let bounceTimer;
  let refreshTimer;
  let refreshing = false;

  function setPull(distance) {
    scrollBox.style.setProperty('--mg-pull-offset', `${Math.min(distance * .8, 78)}px`);
    pullMeter.hidden = distance < 36;
    pullMeter.textContent = distance >= refreshThreshold ? '松手刷新' : '继续下拉';
  }

  function syncPullTop() {
    const away = scrollBox.scrollTop > 0;
    scrollBox.toggleAttribute('data-away', away);
    get('pull-handle').textContent = away ? '↑ 先滚回列表顶部' : '↓ 在这里下拉';
  }

  function stopPull() {
    delete scrollBox.dataset.dragging;
    setPull(0);
  }

  function announceBounce() {
    const total = newTicket.hidden ? 2 : 3;
    refreshStatus.textContent = `票夹已弹回。仍然有 ${total} 张票。`;
  }

  function refreshTickets() {
    if (refreshing) return;
    clearTimeout(bounceTimer);
    refreshing = true;
    stopPull();
    scrollBox.scrollTop = 0;
    refresh.setAttribute('aria-disabled', 'true');
    get('pull-list').setAttribute('aria-busy', 'true');
    refreshStatus.textContent = '正在刷新票夹…';
    refreshTimer = setTimeout(() => {
      refreshStatus.textContent = newTicket.hidden ? '刷新完成，新增 1 张票。' : '刷新完成，票夹仍有 3 张票。';
      newTicket.hidden = false;
      refresh.setAttribute('aria-disabled', 'false');
      get('pull-list').removeAttribute('aria-busy');
      refreshing = false;
    }, 360);
  }

  scrollBox.addEventListener('scroll', syncPullTop, { passive: true });
  syncPullTop();
  trackPointer(get('pull-handle'), {
    canStart: () => scrollBox.scrollTop <= 0 && !refreshing,
    start: () => {
      clearTimeout(bounceTimer);
      scrollBox.dataset.dragging = '';
    },
    move: ({ x, y }) => setPull(y > Math.abs(x) ? y : 0),
    release: ({ x, y }) => {
      stopPull();
      if (y >= refreshThreshold && y > Math.abs(x)) refreshTickets();
      else if (y > 8 && y > Math.abs(x)) announceBounce();
    },
    cancel: stopPull,
  });
  bounce.addEventListener('click', () => {
    if (refreshing) return;
    clearTimeout(bounceTimer);
    scrollBox.scrollTop = 0;
    setPull(42);
    bounceTimer = setTimeout(() => {
      stopPull();
      announceBounce();
    }, 150);
  });
  refresh.addEventListener('click', refreshTickets);

  const tickets = [
    { name: '周末共读', seat: '二楼 · A 排 3 座', details: '入场前在一楼取票，活动开始后从二楼东门进场。' },
    { name: '午后诗会', seat: '二楼 · B 排 2 座', details: '核验票后可从二楼西门进场，请先关闭手机铃声。' },
  ];
  const ticketPad = get('ticket-pad');
  const details = get('ticket-detail');
  const prev = get('prev');
  const next = get('next');
  const more = get('more');
  const ticketStatus = get('ticket-status');
  const reminders = new Set();
  const sheet = get('sheet');
  const sheetReminder = get('sheet-reminder');
  let ticketIndex = 0;
  let sheetOrigin;
  let longPressTimer;
  let skipTicketClick = false;

  function showDetails(show) {
    details.hidden = !show;
    ticketPad.setAttribute('aria-expanded', String(show));
  }

  function renderTicket() {
    const ticket = tickets[ticketIndex];
    get('ticket-name').textContent = ticket.name;
    get('ticket-seat').textContent = ticket.seat;
    get('ticket-count').textContent = `第 ${ticketIndex + 1} 张 / 共 ${tickets.length} 张`;
    details.textContent = ticket.details;
    get('seat-reminder').hidden = !reminders.has(ticketIndex);
    prev.setAttribute('aria-disabled', String(ticketIndex === 0));
    next.setAttribute('aria-disabled', String(ticketIndex === tickets.length - 1));
    showDetails(false);
  }

  function changeTicket(direction) {
    const nextIndex = ticketIndex + direction;
    if (!tickets[nextIndex]) {
      ticketStatus.textContent = direction > 0 ? '这是最后一张票。' : '这是第一张票。';
      return;
    }
    ticketIndex = nextIndex;
    renderTicket();
    ticketStatus.textContent = `已切换到「${tickets[ticketIndex].name}」。`;
  }

  function openSheet(origin) {
    if (sheet.open) return;
    sheetOrigin = origin;
    sheet.returnValue = '';
    get('sheet-ticket').textContent = `${tickets[ticketIndex].name} · ${tickets[ticketIndex].seat}`;
    sheetReminder.textContent = reminders.has(ticketIndex) ? '移除座位提醒' : '添加座位提醒';
    sheet.showModal();
  }

  function clearHold() {
    clearTimeout(longPressTimer);
    delete ticketPad.dataset.held;
  }

  ticketPad.addEventListener('contextmenu', event => event.preventDefault());
  trackPointer(ticketPad, {
    start: () => {
      skipTicketClick = false;
      longPressTimer = setTimeout(() => { ticketPad.dataset.held = ''; }, 510);
    },
    move: ({ distance }) => {
      if (distance > 10) clearHold();
    },
    release: ({ x, y, distance, elapsed }) => {
      clearHold();
      skipTicketClick = distance > 10 || elapsed >= 510;
      if (Math.abs(x) >= 46 && Math.abs(x) > Math.abs(y) * 1.25) changeTicket(x < 0 ? 1 : -1);
      else if (elapsed >= 510 && distance <= 10) openSheet(ticketPad);
    },
    cancel: () => {
      clearHold();
      skipTicketClick = true;
    },
  });
  ticketPad.addEventListener('click', event => {
    if (event.detail === 0 || !skipTicketClick) showDetails(details.hidden);
    skipTicketClick = false;
  });
  prev.addEventListener('click', () => {
    if (prev.getAttribute('aria-disabled') !== 'true') changeTicket(-1);
  });
  next.addEventListener('click', () => {
    if (next.getAttribute('aria-disabled') !== 'true') changeTicket(1);
  });
  more.addEventListener('click', () => openSheet(more));
  sheet.addEventListener('close', () => {
    if (sheet.returnValue === 'reminder') {
      const add = !reminders.has(ticketIndex);
      if (add) reminders.add(ticketIndex);
      else reminders.delete(ticketIndex);
      get('seat-reminder').hidden = !add;
      ticketStatus.textContent = add ? '座位提醒已添加。' : '座位提醒已移除。';
    }
    if (sheet.returnValue === 'details') showDetails(true);
    sheetOrigin?.focus();
  });

  const mapView = get('map-view');
  const map = get('map');
  const zoom = get('zoom');
  let lastTap;

  function showZoom(zoomed, event) {
    const bounds = mapView.getBoundingClientRect();
    const originX = event ? ((event.clientX - bounds.left) / bounds.width) * 100 : 55;
    const originY = event ? ((event.clientY - bounds.top) / bounds.height) * 100 : 55;
    if (zoomed) map.style.setProperty('--mg-map-origin', `${originX}% ${originY}%`);
    mapView.toggleAttribute('data-zoomed', zoomed);
    zoom.textContent = zoomed ? '还原座位图' : '放大座位图';
    get('zoom-status').textContent = zoomed ? '座位图已局部放大。' : '当前显示整张图。';
  }

  function toggleZoom(event) {
    showZoom(!mapView.hasAttribute('data-zoomed'), event);
  }

  trackPointer(mapView, {
    release: ({ elapsed, distance }, event) => {
      if (distance > 10 || elapsed > 350) {
        lastTap = null;
        return;
      }
      const time = performance.now();
      const { clientX: x, clientY: y } = event;
      if (lastTap && time - lastTap.time < 360 && Math.hypot(x - lastTap.x, y - lastTap.y) < 34) {
        toggleZoom(event);
        lastTap = null;
      } else lastTap = { x, y, time };
    },
    cancel: () => { lastTap = null; },
  });
  zoom.addEventListener('click', () => {
    lastTap = null;
    toggleZoom();
  });

  get('reset').addEventListener('click', () => {
    clearTimeout(tapTimer);
    delete tap.dataset.feedback;
    openTab('tickets');
    showPickup(false);
    get('close-modes').querySelector('input[value="safe"]').checked = true;
    openPoster(true);
    underlayCount = 0;
    updateUnderlayStatus();
    clearTimeout(bounceTimer);
    clearTimeout(refreshTimer);
    refreshing = false;
    newTicket.hidden = true;
    get('pull-list').removeAttribute('aria-busy');
    refresh.setAttribute('aria-disabled', 'false');
    scrollBox.scrollTop = 0;
    stopPull();
    refreshStatus.textContent = '票夹里有 2 张票。';
    reminders.clear();
    ticketIndex = 0;
    renderTicket();
    ticketStatus.textContent = '';
    lastTap = null;
    showZoom(false);
    get('reset-status').textContent = '票夹实验已重置。';
  });
  demo.querySelector('[data-mg-go="tap"]').addEventListener('click', () => openTab('tickets'));
  demo.querySelector('.mg-slip-static').hidden = true;
  for (const item of demo.querySelectorAll('[data-mg-enable]')) item.hidden = false;
})();
