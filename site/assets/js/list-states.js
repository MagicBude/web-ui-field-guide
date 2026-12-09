(() => {
  const get = id => document.getElementById(id);
  const scene = get('ls-scene');
  const hold = get('ls-hold');
  const action = get('ls-action');
  const textStyle = document.querySelector('input[name="ls-style"][value="text"]');
  const bonesStyle = document.querySelector('input[name="ls-style"][value="bones"]');
  const labels = {
    found: ['已找到 2 本', '再查一次'],
    loading: ['正在查询…', '显示查询结果'],
    empty: ['查询完成 · 0 本', '清除筛选'],
    error: ['未取得查询结果', '用原条件重试']
  };
  let state = 'found';
  let nextResult = 'found';
  let timer;

  function show(nextState) {
    state = nextState;
    const loading = state === 'loading';
    const skeleton = loading && bonesStyle.checked;
    get('ls-well').setAttribute('aria-busy', String(loading));
    get('ls-filter').textContent = scene.value === 'empty'
      ? '筛选 · 本周上架 / 仅看签名本' : '筛选 · 本周上架';
    get('ls-books').hidden = state !== 'found';
    get('ls-bones').hidden = !skeleton;
    get('ls-message').hidden = skeleton || state === 'found';
    if (loading) {
      get('ls-title').textContent = '正在查找书单…';
      get('ls-description').textContent = '结果出来后会显示在这里。';
    } else if (state === 'empty') {
      get('ls-title').textContent = '本周上架的书里还没有签名本';
      get('ls-description').textContent = '清除签名本筛选，可以看本周上架的全部图书。';
    } else if (state === 'error') {
      get('ls-title').textContent = '这次没能连上书架';
      get('ls-description').textContent = '已保留“本周上架”。现在可以用同一条件重新查询。';
    }
    const [message, button] = labels[state];
    get('ls-status').textContent = loading && hold.checked ? '等待画面已停住' : message;
    action.textContent = button;
  }

  function finish() {
    clearTimeout(timer);
    show(nextResult);
  }

  function schedule() {
    clearTimeout(timer);
    if (!hold.checked) timer = setTimeout(finish, 2200);
  }

  function start(result) {
    nextResult = result;
    show('loading');
    schedule();
  }

  action.addEventListener('click', () => {
    if (state === 'loading') return finish();
    if (state === 'empty') scene.value = 'found';
    start(state === 'error' ? 'found' : scene.value);
  });
  scene.addEventListener('change', () => start(scene.value));
  for (const style of [textStyle, bonesStyle]) {
    style.addEventListener('change', () => {
      if (state === 'loading') show('loading');
      else start(scene.value);
    });
  }
  hold.addEventListener('change', () => {
    if (state === 'loading') {
      show('loading');
      schedule();
    } else if (hold.checked) {
      start(scene.value);
    }
  });

  function enterFromLink() {
    clearTimeout(timer);
    const key = location.hash.slice(1);
    hold.checked = key === 'loading-state' || key === 'skeleton';
    textStyle.checked = key === 'loading-state';
    bonesStyle.checked = !textStyle.checked;
    if (key === 'empty-state') {
      scene.value = 'empty';
    } else if (key === 'error-state' || key === 'retry') {
      scene.value = 'error';
    } else {
      scene.value = 'found';
    }
    if (hold.checked) start('found');
    else show(scene.value);
  }
  enterFromLink();
  window.addEventListener('hashchange', enterFromLink);
})();
