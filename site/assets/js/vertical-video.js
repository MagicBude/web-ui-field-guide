(() => {
  const lab = document.querySelector('#vertical-lab');
  if (!lab) return;

  const preview = lab.querySelector('#vertical-preview');
  const placement = lab.querySelector('#vertical-placement');
  const controls = lab.querySelector('#vertical-controls');
  const platform = lab.querySelector('#vertical-platform');
  const guide = lab.querySelector('#vertical-guide');
  const platformLayer = lab.querySelector('#vertical-platform-layer');
  const guideLayer = lab.querySelector('#vertical-guide-layer');
  const title = lab.querySelector('#vertical-frame-title');
  const caption = lab.querySelector('#vertical-caption');
  const callToAction = lab.querySelector('#vertical-cta');
  const observation = lab.querySelector('#vertical-observation');
  const transcript = lab.querySelector('#vertical-transcript');
  const buttons = lab.querySelectorAll('[data-vertical-beat]');
  const beats = {
    open: ['同一张纸，两种光泽', '同一张纸，为什么会变色？'],
    detail: ['转向光源，近看纸纹', '转个角度，光泽就变了。'],
    close: ['02 月白 · 样册 01', '这款叫 02 月白。'],
  };

  function render(beat) {
    const [heading, line] = beats[beat];
    const layout = placement.querySelector(':checked').value;
    const hasCallToAction = beat === 'close';
    preview.dataset.beat = beat;
    preview.dataset.placement = layout;
    platformLayer.hidden = !platform.checked;
    guideLayer.hidden = !guide.checked;
    title.textContent = heading;
    caption.textContent = line;
    callToAction.hidden = !hasCallToAction;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.verticalBeat === beat));
    }

    if (!platform.checked) {
      observation.textContent = hasCallToAction
        ? '关掉遮挡后，字幕和结尾提示都能读完。'
        : '关掉遮挡后，字幕可以完整读完。';
    } else if (layout === 'edge') {
      observation.textContent = hasCallToAction
        ? '底栏挡住字幕，右边的按钮挡住了部分结尾提示。'
        : '模拟底栏挡住了这一幕的字幕。';
    } else {
      observation.textContent = hasCallToAction
        ? '字幕和结尾提示都移进了安全区，可以完整读完。'
        : '字幕在界面底栏上方，可以完整读完。';
    }
    transcript.textContent = hasCallToAction
      ? `字幕“${line}” · 结尾提示“${callToAction.textContent}”`
      : `这一幕的字幕是“${line}”`;
  }

  placement.addEventListener('change', () => render(preview.dataset.beat));
  controls.addEventListener('change', () => render(preview.dataset.beat));
  for (const button of buttons) {
    button.addEventListener('click', () => render(button.dataset.verticalBeat));
  }
  render('open');
  placement.hidden = false;
  controls.hidden = false;
})();
