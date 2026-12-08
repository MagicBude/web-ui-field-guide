(() => {
  const header = document.querySelector('[data-site-header]');
  const footer = document.querySelector('[data-site-footer]');
  if (header) {
    const root = header.dataset.root;
    const active = header.dataset.active;
    const mainId = document.querySelector('main[id]').id;
    const destinations = [['learn', '学做网页'], ['terms', '查术语'], ['examples', '看示例']];
    const current = key => key === active ? ' aria-current="location"' : '';
    header.innerHTML = `
      <a class="skip-link" href="#${mainId}">跳到正文</a>
      <div class="shell-inner shell-bar">
        <a class="shell-brand" href="${root}index.html"><span class="shell-mark" aria-hidden="true"><i></i><i></i><i></i></span>网页表达课</a>
        <nav id="site-navigation" class="shell-nav" aria-label="主导航">
          ${destinations.map(([key, label]) => `<a href="${root}${key}/index.html"${current(key)}>${label}</a>`).join('')}
        </nav>
        <div class="shell-utilities">
          <a class="shell-search" href="${root}search/index.html"${current('search')}><span class="search-lens" aria-hidden="true"></span>全站搜索</a>
          <button type="button" class="shell-menu" aria-controls="site-navigation" aria-expanded="false">菜单</button>
        </div>
      </div>`;
    const menu = header.querySelector('.shell-menu');
    const nav = header.querySelector('.shell-nav');
    const toggle = open => {
      nav.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? '收起' : '菜单';
    };
    menu.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      toggle(open);
      if (open) nav.querySelector('a').focus();
    });
    header.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle(false);
        menu.focus();
      }
    });
    header.addEventListener('focusout', event => {
      if (event.relatedTarget && !header.contains(event.relatedTarget)) toggle(false);
    });
    document.addEventListener('pointerdown', event => {
      if (!header.contains(event.target)) toggle(false);
    });
    matchMedia('(max-width: 700px)').addEventListener('change', () => toggle(false));
  }
  if (footer) {
    const root = footer.dataset.root;
    footer.innerHTML = `<div class="shell-inner shell-foot"><strong>网页表达课</strong>
      <nav aria-label="项目资料"><a href="${root}learn/page-anatomy/index.html">认识网页区域</a>
      <a href="${root}about/index.html">关于与致谢</a>
      <a href="https://github.com/MagicBude/web-ui-field-guide">GitHub 仓库</a></nav></div>`;
  }
})();
