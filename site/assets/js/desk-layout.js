(() => {
  const taskControls = document.querySelector('#desk-task-controls');
  const kanban = document.querySelector('#desk-kanban');
  const timeline = document.querySelector('#desk-timeline');
  const finishControls = document.querySelector('#desk-finish-controls');
  const taskToFinish = kanban.querySelector('[data-finish-task]');
  const finish = document.querySelector('#desk-finish');
  const taskStatus = document.querySelector('#desk-task-status');

  function renderTimeline() {
    for (const lane of timeline.querySelectorAll('[data-lane]')) {
      const matching = Array.from(kanban.querySelectorAll('.desk-task'))
        .filter(task => task.dataset.owner === lane.dataset.lane)
        .sort((first, second) => Number(first.dataset.start) - Number(second.dataset.start));
      const cards = matching.map(task => {
        const card = task.cloneNode(true);
        card.style.setProperty('--desk-start', task.dataset.start);
        card.style.setProperty('--desk-length', task.dataset.length);
        const status = document.createElement('span');
        status.textContent = task.closest('.desk-column').querySelector('h3').textContent;
        card.append(status);
        return card;
      });
      lane.replaceChildren(...cards);
    }
  }

  function showTaskView(view) {
    const showKanban = view === 'kanban';
    kanban.hidden = !showKanban;
    timeline.hidden = showKanban;
    finishControls.hidden = !showKanban;
    if (!showKanban) renderTimeline();
  }

  taskControls.addEventListener('change', event => showTaskView(event.target.value));
  finish.addEventListener('click', () => {
    const markDone = taskToFinish.closest('[data-status]').dataset.status !== 'done';
    const targetColumn = kanban.querySelector(markDone ? '[data-status="done"] ul' : '[data-status="doing"] ul');
    targetColumn.append(taskToFinish);
    finish.textContent = markDone ? '撤销完成「校对书单」' : '把「校对书单」标为完成';
    taskStatus.textContent = markDone ? '「校对书单」已移到「已完成」。' : '「校对书单」已移回「进行中」。';
  });

  const navControls = document.querySelector('#desk-nav-controls');
  const workspace = document.querySelector('#desk-workspace');
  const entries = document.querySelector('#desk-workspace-entries');
  const panelTitle = document.querySelector('#desk-panel-title');
  const panelText = document.querySelector('#desk-panel-text');
  const draft = document.querySelector('#desk-draft');
  const quickTools = document.querySelector('#desk-quick-tools');
  const draftButton = document.querySelector('#desk-add-draft');
  const actionStatus = document.querySelector('#desk-action-status');
  const panels = {
    schedule: '周末读书会 14:00 在二楼开始。',
    books: '留言桌上备有《林间手记》和《给河流写信》。',
    'check-in': '签到台设在一楼入口，目前已有 6 人报名。',
  };

  function showNavMode(mode) {
    workspace.dataset.mode = mode;
    quickTools.hidden = mode !== 'quick-actions';
  }

  navControls.addEventListener('change', event => showNavMode(event.target.value));
  entries.addEventListener('click', event => {
    const selected = event.target.closest('button[data-panel]');
    if (!selected) return;
    for (const button of entries.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    panelTitle.textContent = selected.getAttribute('aria-label');
    panelText.textContent = panels[selected.dataset.panel];
  });
  for (const button of entries.querySelectorAll('button')) {
    button.addEventListener('pointerleave', () => { delete button.dataset.tipDismissed; });
    button.addEventListener('blur', () => { delete button.dataset.tipDismissed; });
  }
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.key !== 'Escape' || workspace.dataset.mode !== 'icon-rail') return;
    for (const button of entries.querySelectorAll('button:is(:hover, :focus-visible)')) {
      button.dataset.tipDismissed = '';
    }
  });
  draftButton.addEventListener('click', () => {
    const add = draft.hidden;
    draft.hidden = !add;
    draftButton.textContent = add ? '撤销新增任务草稿' : '新增任务草稿';
    actionStatus.textContent = add ? `已在「${panelTitle.textContent}」新增任务草稿。` : '任务草稿已撤销。';
  });

  const coverWindow = document.querySelector('#desk-preview-scroll');
  const cover = coverWindow.querySelector('.desk-cover');
  const previewNav = coverWindow.querySelector('.desk-preview-nav');
  const coverScroll = document.querySelector('#desk-cover-scroll');
  const coverState = document.querySelector('#desk-cover-state');
  const coverDetails = document.querySelector('#desk-cover-details');

  function coverEnd() {
    return cover.offsetHeight - previewNav.offsetHeight;
  }

  function updateCover() {
    const overBody = coverWindow.scrollTop >= coverEnd();
    if (coverWindow.hasAttribute('data-scrolled') === overBody) return;
    coverWindow.toggleAttribute('data-scrolled', overBody);
    coverScroll.textContent = overBody ? '回到封面' : '滚到正文';
    coverState.textContent = overBody ? '顶栏换成实底。' : '顶栏背景透明。';
  }

  coverWindow.addEventListener('scroll', updateCover, { passive: true });
  coverScroll.addEventListener('click', () => {
    coverWindow.scrollTop = coverWindow.hasAttribute('data-scrolled') ? 0 : coverEnd();
    updateCover();
  });
  document.querySelector('#desk-preview-jump').addEventListener('click', event => {
    event.preventDefault();
    coverWindow.scrollTop = coverEnd();
    coverDetails.focus({ preventScroll: true });
    updateCover();
  });

  const layerControls = document.querySelector('#desk-layer-controls');
  const stack = document.querySelector('#desk-stack');
  layerControls.addEventListener('change', event => { stack.dataset.layer = event.target.value; });

  const termViews = new Map([
    ['kanban-columns', [taskControls, 'kanban', showTaskView]],
    ['timeline-swimlanes', [taskControls, 'timeline', showTaskView]],
    ...Array.from(navControls.querySelectorAll('input'), input => [input.value, [navControls, input.value, showNavMode]]),
  ]);

  function selectTermView(term) {
    const choice = termViews.get(term);
    if (!choice) return;
    const [controls, value, show] = choice;
    const radio = Array.from(controls.querySelectorAll('input')).find(input => input.value === value);
    radio.checked = true;
    show(value);
    return radio;
  }

  for (const link of document.querySelectorAll('[data-desk-jump]')) {
    link.hidden = false;
    link.addEventListener('click', event => {
      event.preventDefault();
      selectTermView(link.dataset.deskJump).focus();
    });
  }
  function applyHashView() {
    selectTermView(location.hash.slice(1));
  }

  taskControls.hidden = false;
  finishControls.hidden = false;
  navControls.hidden = false;
  entries.hidden = false;
  workspace.querySelector('.desk-entry-static').hidden = true;
  document.querySelector('#desk-cover-controls').hidden = false;
  layerControls.hidden = false;
  updateCover();
  applyHashView();
  window.addEventListener('hashchange', applyHashView);
})();
