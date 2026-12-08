(() => {
  const drawer = document.getElementById('product-drawer');
  if (drawer) {
    const sizes = {
      'A-10': '24 × 12 mm',
      'B-20': '32 × 18 mm',
      'C-30': '40 × 20 mm'
    };
    const closeButton = document.getElementById('close-product');
    let opener;

    for (const button of document.querySelectorAll('[data-drawer-model]')) {
      button.addEventListener('click', () => {
        const model = button.dataset.drawerModel;
        opener = button;
        document.getElementById('product-title').textContent = model;
        document.getElementById('product-size').textContent = sizes[model];
        drawer.showModal();
      });
    }
    closeButton.addEventListener('click', () => drawer.close());
    drawer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
    drawer.addEventListener('click', event => {
      if (event.target === drawer && event.clientX < drawer.getBoundingClientRect().left) {
        drawer.close();
      }
    });
    drawer.addEventListener('keydown', event => {
      // The close button is the only interactive element inside this example.
      if (event.key === 'Tab') {
        event.preventDefault();
        closeButton.focus();
      }
    });

    document.getElementById('copy-drawer-request').addEventListener('click', async () => {
      const request = document.getElementById('drawer-request');
      const status = document.getElementById('copy-status');
      try {
        await navigator.clipboard.writeText(request.textContent.trim());
        status.textContent = '已复制';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(request);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = '已选中这段话，可用系统的复制操作。';
      }
    });
  }

  const filters = document.querySelector('.res-filters');
  if (filters) {
    const buttons = Array.from(filters.querySelectorAll('[data-format]'));
    const examples = Array.from(document.querySelectorAll('[data-example]'));
    function showFormat() {
      const requested = new URLSearchParams(location.hash.slice(1)).get('format');
      const format = buttons.some(button => button.dataset.format === requested) ? requested : 'all';
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.format === format));
      }
      let visible = 0;
      for (const example of examples) {
        example.hidden = format !== 'all' && example.dataset.example !== format;
        if (!example.hidden) visible++;
      }
      document.getElementById('example-count').textContent = visible + ' 个精选示例';
    }
    for (const button of buttons) {
      button.addEventListener('click', () => {
        location.hash = 'format=' + button.dataset.format;
      });
    }
    window.addEventListener('hashchange', showFormat);
    showFormat();
    filters.hidden = false;
  }
})();
