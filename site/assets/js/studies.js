(() => {
  const ticket = document.getElementById('ticket-dialog');
  if (ticket) {
    const open = document.getElementById('open-ticket');
    open.addEventListener('click', () => {
      ticket.dataset.arrival = document.querySelector('input[name="arrival"]:checked').value;
      ticket.showModal();
    });
    document.getElementById('close-ticket').addEventListener('click', () => ticket.close());
    ticket.addEventListener('close', () => open.focus({ preventScroll: true }));
  }

  const list = document.getElementById('guest-list');
  if (!list) return;

  const people = [
    { name: '许禾', session: '下午场 · 14:00' },
    { name: '叶遥', session: '上午场 · 09:30' },
    { name: '林栀', session: '上午场 · 09:30' }
  ];
  const checkedIn = new Set(['林栀']);
  let selected = people[0];
  const filter = document.getElementById('pending-only');
  const detail = document.getElementById('guest-detail');
  const toggle = document.getElementById('toggle-checkin');
  const status = document.getElementById('desk-status');
  const empty = document.createElement('p');
  empty.textContent = '所有人都已签到。取消“仅看待签到”可查看全员。';
  const rows = people.map(person => {
    const button = document.createElement('button');
    const name = document.createElement('strong');
    const state = document.createElement('span');
    name.textContent = person.name;
    button.type = 'button';
    button.setAttribute('aria-controls', 'guest-detail');
    button.append(name, state);
    button.addEventListener('click', () => {
      selected = person;
      render();
    });
    list.append(button);
    return { button, state, person };
  });
  list.append(empty);

  function render() {
    const visible = people.filter(person => !filter.checked || !checkedIn.has(person.name));
    if (!visible.includes(selected)) selected = visible[0];
    for (const { button, state, person } of rows) {
      button.hidden = !visible.includes(person);
      button.setAttribute('aria-pressed', String(person === selected));
      state.textContent = checkedIn.has(person.name) ? '已签到' : '待签到';
    }
    empty.hidden = Boolean(selected);
    toggle.hidden = !selected;
    if (!selected) {
      detail.textContent = '当前筛选下没有报名人。';
      return;
    }
    const done = checkedIn.has(selected.name);
    // Every interpolated value here comes from the three fixed sample records.
    detail.innerHTML = `<h3>${selected.name}</h3><dl><div><dt>场次</dt><dd>${selected.session}</dd></div><div><dt>状态</dt><dd>${done ? '已签到' : '待签到'}</dd></div></dl>`;
    toggle.textContent = done ? '撤销签到' : '登记签到';
    toggle.setAttribute('aria-label', toggle.textContent + '，' + selected.name);
  }
  filter.addEventListener('change', () => {
    render();
    status.textContent = filter.checked ? '已筛选待签到的人。' : '已显示全员。';
  });
  toggle.addEventListener('click', () => {
    if (!selected) return;
    const { name } = selected;
    const done = checkedIn.delete(name);
    if (!done) checkedIn.add(name);
    render();
    status.textContent = name + (done ? '已撤销签到。' : '已签到。');
    if (filter.checked) {
      // The old record has left the filtered list. Put focus on its replacement.
      const next = rows.find(row => row.person === selected);
      (next?.button ?? filter).focus();
    }
  });
  document.getElementById('reset-desk').addEventListener('click', () => {
    checkedIn.clear();
    checkedIn.add('林栀');
    filter.checked = false;
    selected = people[0];
    render();
    status.textContent = '名单已恢复到起始状态。';
  });
  render();
})();
