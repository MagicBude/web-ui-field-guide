(() => {
  function scrolling(lab) {
    lab.innerHTML = `
      <p>右侧的场次表可以滚动，底下是较长的活动页。先把鼠标或手指放在场次表里，滑到底后，再继续向下滑。</p>
      <label class="tl-switch"><input type="checkbox" data-lock> 锁定背景滚动</label>
      <div class="tl-fakepage" tabindex="0" aria-label="可滚动的示例活动页">
        <div class="tl-pin"><div class="tl-sheet"><strong>可选场次</strong><div class="tl-slots" tabindex="0" aria-label="可滚动的场次表"></div></div></div>
        <div class="tl-activities"></div>
      </div>
      <div class="tl-actions"><button type="button" data-step>在场次表里滑下一格</button><button type="button" data-reset>回到起点</button></div>
      <p class="tl-position" aria-live="off"></p>
      <p>勾选“锁定背景滚动”后，再滑到底试一次。留意活动页停在哪里。也可以按上面的按钮逐格比较。</p>`;
    const page = lab.querySelector('.tl-fakepage');
    const slots = lab.querySelector('.tl-slots');
    const lock = lab.querySelector('[data-lock]');
    const activities = ['活动介绍', '集合地图', '沿途植物', '领队介绍', '路线安排', '随身用品', '休息地点', '常见问题', '报名须知', '开放时间'];
    const activityList = lab.querySelector('.tl-activities');
    for (const title of activities) {
      const row = document.createElement('div');
      row.textContent = title;
      activityList.append(row);
    }
    for (const time of ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']) {
      const row = document.createElement('span');
      row.textContent = '周六 ' + time;
      slots.append(row);
    }
    function update() {
      const last = slots.scrollHeight - slots.clientHeight - slots.scrollTop < 1;
      lab.querySelector('.tl-position').textContent = (last ? '场次表已到底' : '场次表还可以下滑') + ' · 背景已移动 ' + Math.round(page.scrollTop) + ' 像素';
    }
    lock.addEventListener('change', () => page.classList.toggle('is-locked', lock.checked));
    slots.addEventListener('scroll', update);
    page.addEventListener('scroll', update);
    lab.querySelector('[data-step]').addEventListener('click', () => {
      if (slots.scrollHeight - slots.clientHeight - slots.scrollTop > 1) slots.scrollTop += 46;
      else if (!lock.checked) page.scrollTop += 46;
      update();
    });
    lab.querySelector('[data-reset]').addEventListener('click', () => {
      slots.scrollTop = 0;
      page.scrollTop = 0;
      update();
    });
    update();
  }

  function keyboard(lab) {
    lab.innerHTML = `
      <p>下面是一部模拟手机。先打开模拟键盘，看看表单底部的保存按钮去了哪里，再试着给键盘留出空间。</p>
      <div class="tl-actions"><button type="button" data-key aria-pressed="false">打开模拟键盘</button>
        <label class="tl-switch"><input type="checkbox" data-adjust> 让按钮避开键盘</label></div>
      <div class="tl-phone"><strong>编辑报名信息</strong><span class="tl-field">报名人　叶遥</span>
        <button type="button" class="tl-save">保存示例姓名</button>
        <div class="tl-keyboard" aria-hidden="true" hidden><div><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div><i></i><i></i><i></i><i></i><i></i><i></i></div><small>模拟键盘</small></div>
      </div>
      <p class="tl-position" role="status">键盘收起时，保存按钮贴近表单底边。</p>`;
    const toggle = lab.querySelector('[data-key]');
    const adjust = lab.querySelector('[data-adjust]');
    const keys = lab.querySelector('.tl-keyboard');
    const save = lab.querySelector('.tl-save');
    const status = lab.querySelector('[role="status"]');
    function update() {
      const opened = !keys.hidden;
      toggle.setAttribute('aria-pressed', String(opened));
      toggle.textContent = opened ? '收起模拟键盘' : '打开模拟键盘';
      save.classList.toggle('is-raised', opened && adjust.checked);
      save.inert = opened && !adjust.checked;
      status.textContent = !opened ? '键盘收起时，保存按钮贴近表单底边。' : adjust.checked ? '保存按钮移到键盘上方，现在可以点它。' : '键盘覆盖了保存按钮。试着勾选“让按钮避开键盘”。';
    }
    toggle.addEventListener('click', () => { keys.hidden = !keys.hidden; update(); });
    adjust.addEventListener('change', update);
    save.addEventListener('click', () => { status.textContent = '示例姓名已保存。'; });
  }

  function truncate(lab) {
    lab.innerHTML = `
      <p>活动卡默认只显示两行摘要。展开全文，找出最后一句里的集合地点，再把它收起看高度怎么变。</p>
      <article class="tl-excerpt"><strong>河岸植物走读</strong>
      <p>沿着河边的小路，一起看手掌形的叶片和细长的柳叶，试试只靠轮廓认出三种植物。第二站可以画一张河岸地图，记下它们分别长在哪里。出发前请在南桥步道入口集合。</p>
      <button type="button" aria-expanded="false">展开全文</button></article>
      <p>如果集合地点决定读者能否参加，最好把它单独放在卡片上，让收起摘要的人也能看到。</p>`;
    const article = lab.querySelector('.tl-excerpt');
    const button = article.querySelector('button');
    button.addEventListener('click', () => {
      const open = article.classList.toggle('is-expanded');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? '收起摘要' : '展开全文';
    });
  }

  const labs = { 'scroll-lock': scrolling, 'keyboard-push': keyboard, truncate };
  window.renderTermLab = (host, id) => {
    if (!Object.hasOwn(labs, id)) return false;
    const lab = document.createElement('div');
    lab.className = 'tl-demo';
    host.replaceChildren(lab);
    labs[id](lab);
    return true;
  };
})();
