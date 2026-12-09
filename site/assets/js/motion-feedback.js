(() => {
  const demo = document.querySelector('.motion-feedback');
  const get = name => demo.querySelector(`#mf-${name}`);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function animate(element, frames, options) {
    if (!reduced.matches) element.animate(frames, options);
  }

  function stopAnimations(region) {
    for (const animation of region.getAnimations({ subtree: true })) animation.cancel();
  }

  const pressStage = get('press-stage');
  const press = get('press');
  const ripple = get('ripple');
  const pressChoices = get('press-choices');
  const pressStatus = get('press-status');
  const pressFeedback = {
    'scale-feedback': '短暂缩放后回到原尺寸。',
    'press-rebound': '松手后略微放大，再回到原尺寸。',
    spring: '越过虚线原位，经过几次小幅摆动后停稳。',
    'tap-ripple': '水波从触点扩散，在按钮边缘截住。',
  };

  press.addEventListener('click', event => {
    stopAnimations(pressStage);
    const effect = pressStage.dataset.effect;
    if (effect === 'tap-ripple') {
      const bounds = press.getBoundingClientRect();
      const x = event.detail ? event.clientX - bounds.left : bounds.width / 2;
      const y = event.detail ? event.clientY - bounds.top : bounds.height / 2;
      const radius = Math.hypot(Math.max(x, bounds.width - x), Math.max(y, bounds.height - y));
      ripple.style.left = `${x - 5}px`;
      ripple.style.top = `${y - 5}px`;
      animate(ripple, [{ transform: 'scale(.2)', opacity: .86 }, { transform: `scale(${radius / 5})`, opacity: 0 }], { duration: 390, easing: 'ease-out' });
    } else if (effect === 'spring') {
      const positions = [12, -5, 2.2, -.8, 0];
      animate(press, positions.map(y => ({ transform: `translateY(${y}px)`, easing: 'ease-out' })), { duration: 480 });
    } else {
      const scales = effect === 'press-rebound' ? [.93, 1.065, 1] : [.93, 1];
      animate(press, scales.map(scale => ({ transform: `scale(${scale})`, easing: 'ease-out' })), { duration: effect === 'press-rebound' ? 365 : 205 });
    }
    pressStatus.textContent = reduced.matches ? '已收到按压，按钮停在原位。' : pressFeedback[effect];
  });

  function setPressMode(effect) {
    stopAnimations(pressStage);
    pressStage.dataset.effect = effect;
    pressStatus.textContent = '等待试按。';
  }

  pressChoices.addEventListener('change', event => setPressMode(event.target.value));

  const save = get('save');
  const saveChoices = get('save-choices');
  const saveFeedback = demo.querySelector('.mf-save-feedback');
  const saveStatus = get('save-status');
  const replaySave = get('replay-save');
  const checkmark = get('checkmark');
  const dots = save.querySelectorAll('.mf-burst i');
  let saveMode = 'micro-interaction';
  let saved = false;

  function showSaved() {
    save.setAttribute('aria-pressed', String(saved));
    get('star').textContent = saved ? '★' : '☆';
    saveStatus.textContent = saved ? '已收藏' : '未收藏';
    checkmark.hidden = !saved || saveMode !== 'checkmark-draw';
    replaySave.setAttribute('aria-disabled', String(!saved));
  }

  function playSaved() {
    stopAnimations(saveFeedback);
    if (saveMode === 'like-burst') {
      dots.forEach((dot, index) => {
        const angle = index * Math.PI / 3 + .24;
        const distance = 23 + (index % 2) * 5;
        animate(dot, [
          { transform: 'translate(0, 0) scale(.65)', opacity: 1 },
          { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(.48)`, opacity: 0 },
        ], { duration: 395, easing: 'ease-out' });
      });
    } else if (saveMode === 'checkmark-draw') {
      const [start, end] = checkmark.children;
      animate(start, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 125, easing: 'ease-out' });
      animate(end, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 225, delay: 115, fill: 'backwards', easing: 'ease-out' });
    }
  }

  function setSaveMode(mode) {
    stopAnimations(saveFeedback);
    saveMode = mode;
    showSaved();
  }

  saveChoices.addEventListener('change', event => setSaveMode(event.target.value));
  save.addEventListener('click', () => {
    saved = !saved;
    showSaved();
    if (saved) playSaved();
    else stopAnimations(saveFeedback);
  });
  replaySave.addEventListener('click', () => {
    if (saved) playSaved();
  });

  const toggle = get('toggle');
  const thumb = get('thumb');
  toggle.addEventListener('click', () => {
    const enabled = toggle.getAttribute('aria-checked') !== 'true';
    const current = getComputedStyle(thumb).transform;
    stopAnimations(toggle);
    toggle.setAttribute('aria-checked', String(enabled));
    get('toggle-label').textContent = enabled ? '提醒已开启' : '提醒已关闭';
    animate(thumb, [
      { transform: current },
      { transform: `translateX(${enabled ? '.64rem' : '.46rem'}) scaleX(1.32)`, offset: .5 },
      { transform: enabled ? 'translateX(1.16rem)' : 'translateX(0)' },
    ], { duration: 315, easing: 'ease-in-out' });
  });

  const morph = get('morph');
  const lines = Array.from(morph.querySelectorAll('i'));
  morph.addEventListener('click', () => {
    const open = morph.getAttribute('aria-expanded') !== 'true';
    const from = lines.map(line => getComputedStyle(line).transform);
    stopAnimations(morph);
    morph.setAttribute('aria-expanded', String(open));
    get('morph-label').textContent = open ? '关闭收藏选项' : '打开收藏选项';
    get('options').hidden = !open;
    lines.forEach((line, index) => {
      animate(line, [{ transform: from[index] }, { transform: getComputedStyle(line).transform }], { duration: 275, easing: 'ease-in-out' });
    });
  });

  const range = get('range');
  const count = get('count');
  const countStatus = get('count-status');
  const replayCount = get('replay-count');
  const initialTotal = Number(count.textContent);
  let total = initialTotal;
  let previousTotal = initialTotal;
  let countFrame = 0;

  function syncRange() {
    const selected = range.valueAsNumber;
    const ratio = (selected - Number(range.min)) / (Number(range.max) - Number(range.min));
    get('range-wrap').style.setProperty('--mf-ratio', ratio);
    range.style.setProperty('--mf-fill', `${ratio * 100}%`);
    get('range-value').textContent = selected;
    range.setAttribute('aria-valuetext', `${selected} 人`);
  }

  function stopCount() {
    cancelAnimationFrame(countFrame);
    countFrame = 0;
    count.textContent = total;
  }

  function rollCount() {
    stopCount();
    if (reduced.matches || previousTotal === total) return;
    const startedAt = performance.now();
    count.textContent = previousTotal;
    function step(now) {
      const progress = Math.min((now - startedAt) / 525, 1);
      count.textContent = Math.floor(previousTotal + (total - previousTotal) * progress);
      countFrame = progress < 1 ? requestAnimationFrame(step) : 0;
    }
    countFrame = requestAnimationFrame(step);
  }

  range.addEventListener('input', syncRange);
  get('submit').addEventListener('click', () => {
    previousTotal = total;
    total += range.valueAsNumber;
    rollCount();
    countStatus.textContent = `已登记 ${range.value} 人，目前 ${total} 人。`;
    replayCount.setAttribute('aria-disabled', 'false');
  });
  replayCount.addEventListener('click', rollCount);
  get('reset-count').addEventListener('click', () => {
    previousTotal = initialTotal;
    total = initialTotal;
    stopCount();
    range.value = range.min;
    syncRange();
    countStatus.textContent = `已还原，目前 ${total} 人。`;
    replayCount.setAttribute('aria-disabled', 'true');
  });

  for (const button of demo.querySelectorAll('[data-mf-stop]')) {
    button.addEventListener('click', () => {
      stopAnimations(button.closest('.mf-study'));
      if (button.id === 'mf-stop-count') stopCount();
    });
  }
  reduced.addEventListener('change', () => {
    stopAnimations(demo);
    stopCount();
  });

  const pressModes = Array.from(pressChoices.querySelectorAll('input'));
  const saveModes = Array.from(saveChoices.querySelectorAll('input'));
  function selectExample(mode) {
    const pressRadio = pressModes.find(input => input.value === mode);
    if (pressRadio) {
      pressRadio.checked = true;
      setPressMode(mode);
      return pressRadio;
    }
    const saveRadio = saveModes.find(input => input.value === mode);
    if (saveRadio) {
      saveRadio.checked = true;
      setSaveMode(mode);
      return saveRadio;
    }
  }

  for (const link of demo.querySelectorAll('[data-mf-mode]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      selectExample(link.dataset.mfMode).focus();
    });
  }
  for (const item of demo.querySelectorAll('[data-mf-enable]')) item.hidden = false;
  syncRange();
  selectExample(location.hash.slice(1));
  window.addEventListener('hashchange', () => selectExample(location.hash.slice(1)));
})();
