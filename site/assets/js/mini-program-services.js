(() => {
  const demo = document.querySelector('.mini-program-services');
  const get = name => demo.querySelector(`#mps-${name}`);
  const sessions = {
    riverside: { branch: '河畔店', time: '周六 10:30', room: '二楼' },
    pine: { branch: '松林店', time: '周日 10:30', room: '一楼' },
  };
  const visitors = { a: '甲', b: '乙' };
  let activeId = 'riverside';
  let loggedIn = false;
  let pendingTimer = 0;

  function sessionText(session) {
    return `${session.branch} · ${session.time} · ${session.room}`;
  }

  function restoreSessions() {
    for (const session of Object.values(sessions)) {
      session.remaining = 1;
      session.bookings = new Map();
      session.attempts = {};
      session.notice = '两台设备读取同一份余位。';
    }
  }

  const share = get('share-select');
  function updateShare() {
    const session = sessions[share.value];
    get('share-card-title').textContent = `周末共读 · ${session.branch}`;
    get('share-card-time').textContent = `${session.time} · ${session.room}`;
  }

  function renderCloud() {
    const session = sessions[activeId];
    get('active-capacity').textContent = `当前余位 ${session.remaining} 席`;
    get('cloud-session').textContent = sessionText(session);
    get('cloud-capacity').textContent = `共享余位 ${session.remaining} 席`;
    for (const id of Object.keys(visitors)) {
      const attempt = session.attempts[id];
      const outlet = get(`result-${id}`);
      outlet.textContent = attempt ? `提交时看到 ${attempt.seen} 席。${attempt.text}` : '尚未提交。';
      outlet.dataset.result = attempt?.kind || '';
    }
    get('cloud-status').textContent = session.notice;
    for (const control of ['race', 'try-a', 'try-b']) {
      get(control).setAttribute('aria-disabled', String(Boolean(pendingTimer)));
    }
  }

  const account = get('account');
  const viewAccount = get('open-account');
  const myRecord = get('my-record');
  const loginPrompt = get('login-prompt');
  const signIn = get('sign-in');
  const signOut = get('sign-out');
  const recordList = get('record-list');

  function renderAccount() {
    const existing = Object.values(sessions).filter(session => session.bookings.has('a'));
    recordList.replaceChildren(...existing.map(session => {
      const row = document.createElement('li');
      row.textContent = `周末共读 · ${sessionText(session)}`;
      return row;
    }));
    recordList.hidden = existing.length === 0;
    get('record-empty').hidden = existing.length !== 0;
    loginPrompt.hidden = loggedIn;
    myRecord.hidden = !loggedIn;
    signOut.hidden = !loggedIn;
  }

  function showAccount(show) {
    account.hidden = !show;
    viewAccount.setAttribute('aria-expanded', String(show));
  }

  const subControls = get('sub-controls');
  const subAllow = get('sub-allow');
  const subDecline = get('sub-decline');
  const subRecord = get('sub-record');
  const viewBooking = get('view-booking');

  function showSubRecord(show) {
    subRecord.hidden = !show;
    viewBooking.setAttribute('aria-expanded', String(show));
  }

  function renderSubscription() {
    const session = sessions[activeId];
    const booking = session.bookings.get('a');
    const hasBooking = loggedIn && Boolean(booking);
    subControls.hidden = !hasBooking;
    get('sub-empty').hidden = hasBooking;
    if (!hasBooking) {
      showSubRecord(false);
      return;
    }
    const { reminder } = booking;
    get('sub-caption').textContent = `${session.branch} · 到场提醒`;
    subAllow.setAttribute('aria-pressed', String(reminder === 'allowed'));
    subDecline.setAttribute('aria-pressed', String(reminder === 'declined'));
    const statuses = {
      pending: '还没有选择是否订阅。',
      allowed: '已允许本场到场提醒。这是模拟同意的结果。',
      declined: '已拒绝本场到场提醒。原有报名仍可查看。',
    };
    get('sub-status').textContent = statuses[reminder];
    subRecord.textContent = `报名已确认 · 周末共读 · ${sessionText(session)}`;
  }

  function renderSession() {
    const session = sessions[activeId];
    get('active-title').textContent = `周末共读 · ${session.branch}`;
    get('active-time').textContent = `${session.time} · ${session.room}`;
    get('alternate').textContent = activeId === 'riverside' ? '改看松林店场次' : '改看河畔店场次';
    renderCloud();
    renderAccount();
    renderSubscription();
  }

  function openSession(id, source) {
    activeId = id;
    get('entry-source').textContent = `当前通过${source}打开`;
    showSubRecord(false);
    renderSession();
  }

  share.addEventListener('change', updateShare);
  get('open-share').addEventListener('click', () => openSession(share.value, '分享卡'));
  for (const code of demo.querySelectorAll('[data-mps-code]')) {
    code.addEventListener('click', () => openSession(code.dataset.mpsCode, '小程序码'));
  }
  get('alternate').addEventListener('click', () => {
    openSession(activeId === 'riverside' ? 'pine' : 'riverside', '分店切换');
  });

  viewAccount.addEventListener('click', () => {
    const show = account.hidden;
    showAccount(show);
    if (show) (loggedIn ? myRecord : signIn).focus();
  });
  signIn.addEventListener('click', () => {
    loggedIn = true;
    get('login-status').textContent = '已模拟登录为甲访客。';
    renderAccount();
    renderSubscription();
    myRecord.focus();
  });
  get('cancel-login').addEventListener('click', () => {
    showAccount(false);
    get('login-status').textContent = '已取消登录，仍可浏览原场次。';
    viewAccount.focus();
  });
  signOut.addEventListener('click', () => {
    loggedIn = false;
    showAccount(false);
    get('login-status').textContent = '已退出模拟登录，可以继续浏览场次。';
    renderAccount();
    renderSubscription();
    viewAccount.focus();
  });

  function confirmBooking(session, visitor) {
    if (session.bookings.has(visitor)) return { kind: 'confirmed', text: '已报名，沿用原记录。' };
    if (session.remaining === 0) return { kind: 'full', text: '已满，报名未成功。' };
    session.remaining -= 1;
    session.bookings.set(visitor, { reminder: 'pending' });
    return { kind: 'confirmed', text: '报名成功。' };
  }

  function submitRequests(requesters) {
    if (pendingTimer) return;
    const session = sessions[activeId];
    const seen = session.remaining;
    for (const visitor of requesters) {
      session.attempts[visitor] = { seen, kind: 'pending', text: '等待确认…' };
    }
    session.notice = '请求已发出，正在等待共享余位确认。';
    pendingTimer = setTimeout(() => {
      const messages = requesters.map(visitor => {
        const result = confirmBooking(session, visitor);
        session.attempts[visitor] = { seen, ...result };
        const outcome = result.kind === 'full' ? '报名未成功，场次已满。' : result.text;
        return `${visitors[visitor]}访客${outcome}`;
      });
      session.notice = messages.join('');
      pendingTimer = 0;
      renderSession();
    }, 400);
    renderCloud();
  }

  get('race').addEventListener('click', () => {
    const first = get('order').value;
    submitRequests([first, first === 'a' ? 'b' : 'a']);
  });
  for (const id of Object.keys(visitors)) {
    get(`try-${id}`).addEventListener('click', () => submitRequests([id]));
  }

  function setReminder(reminder) {
    const booking = sessions[activeId].bookings.get('a');
    if (!loggedIn || !booking) return;
    booking.reminder = reminder;
    renderSubscription();
  }

  subAllow.addEventListener('click', () => setReminder('allowed'));
  subDecline.addEventListener('click', () => setReminder('declined'));
  viewBooking.addEventListener('click', () => showSubRecord(subRecord.hidden));

  get('reset').addEventListener('click', () => {
    clearTimeout(pendingTimer);
    pendingTimer = 0;
    loggedIn = false;
    restoreSessions();
    showAccount(false);
    get('login-status').textContent = '访客模式，可以浏览场次。';
    share.value = 'riverside';
    get('order').value = 'a';
    updateShare();
    sessions.riverside.notice = '模拟已重置。两台设备读取同一份余位。';
    openSession('riverside', '默认入口');
  });

  restoreSessions();
  renderSession();
  for (const item of demo.querySelectorAll('[data-mps-enable]')) item.hidden = false;
})();
