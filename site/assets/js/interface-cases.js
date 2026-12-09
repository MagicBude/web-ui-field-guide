(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const money = (amount) => `¥${amount}`;

  const light = byId('case-brand-light');
  light.addEventListener('click', () => {
    const lit = light.getAttribute('aria-pressed') === 'true';
    light.setAttribute('aria-pressed', String(!lit));
    byId('case-hero').dataset.lit = String(!lit);
    byId('case-brand-status').textContent = lit
      ? '台灯关着。桌角、书页和背景同在暗处。'
      : '台灯亮着。书页和桌面中间变亮，背景仍在暗处。';
  });

  function prepareCommerce() {
    const models = [
      { id: 'twig', name: '折枝台灯', group: 'desk', use: '给书页补光，适合放在书桌。', variants: [{ name: '暖砂色', price: 189, stock: 3 }, { name: '石墨色', price: 219, stock: 2 }] },
      { id: 'dusk', name: '晚照落地灯', group: 'floor', use: '在沙发或阅读椅旁补光。', variants: [{ name: '米白色', price: 359, stock: 2 }, { name: '深褐色', price: 379, stock: 1 }] },
      { id: 'dew', name: '白露壁灯', group: 'wall', use: '给走道或床边提供低位照明。', variants: [{ name: '雾白色', price: 129, stock: 4 }, { name: '灰蓝色', price: 149, stock: 0 }] },
    ];
    const inventory = new Map();
    for (const model of models) {
      for (const [index, item] of model.variants.entries()) {
        inventory.set(`${model.id}-${index}`, { ...item, title: `${model.name} · ${item.name}` });
      }
    }

    const productFilter = byId('case-product-filter');
    const products = byId('case-products');
    const variant = byId('case-variant');
    const add = byId('case-add');
    const cartItems = byId('case-cart-items');
    const checkout = byId('case-checkout');
    const checkoutPanel = byId('case-checkout-panel');
    const checkoutTitle = byId('case-checkout-title');
    const report = byId('case-commerce-status');
    const cart = new Map();
    let current = models[0];

    function renderList() {
      products.replaceChildren();
      for (const model of models.filter((item) => productFilter.value === 'all' || productFilter.value === item.group)) {
        const row = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'case-product';
        button.dataset.product = model.id;
        button.setAttribute('aria-pressed', String(model === current));
        const title = document.createElement('strong');
        title.textContent = model.name;
        const price = document.createElement('span');
        price.textContent = `${money(Math.min(...model.variants.map((item) => item.price)))} 起`;
        button.append(title, price);
        button.addEventListener('click', () => {
          selectModel(model);
          variant.focus();
        });
        row.append(button);
        products.append(row);
      }
    }

    function showSpec() {
      const item = inventory.get(variant.value);
      const remaining = item.stock - (cart.get(variant.value) ?? 0);
      add.disabled = remaining < 1;
      byId('case-variant-info').textContent = `${money(item.price)} · ${remaining > 0 ? `还可放入 ${remaining} 盏` : '没有可放入的库存'}`;
    }

    function selectModel(model) {
      current = model;
      byId('case-product-name').textContent = model.name;
      byId('case-product-use').textContent = model.use;
      variant.replaceChildren(...model.variants.map((item, index) => new Option(item.name, `${model.id}-${index}`)));
      renderList();
      showSpec();
    }

    function priceSummary() {
      const subtotal = [...cart].reduce((sum, [key, quantity]) => sum + inventory.get(key).price * quantity, 0);
      const shipping = cart.size && checkoutPanel.querySelector('input:checked').value === 'courier' ? 12 : 0;
      return { subtotal, shipping, total: subtotal + shipping };
    }

    function showTotals() {
      const { subtotal, shipping, total } = priceSummary();
      byId('case-cart-total').textContent = `商品小计 ${money(subtotal)}`;
      byId('case-subtotal').textContent = money(subtotal);
      byId('case-shipping').textContent = money(shipping);
      byId('case-total').textContent = money(total);
    }

    function setCheckout(open) {
      checkoutPanel.hidden = !open;
      checkout.setAttribute('aria-expanded', String(open));
    }

    function quantityButton(key, delta, title, disabled) {
      const button = document.createElement('button');
      const action = delta === 1 ? '增加' : '减少';
      button.type = 'button';
      button.dataset.delta = String(delta);
      button.textContent = delta === 1 ? '+' : '−';
      button.setAttribute('aria-label', `${action}一盏${title}`);
      button.disabled = disabled;
      button.addEventListener('click', () => {
        const quantity = (cart.get(key) ?? 0) + delta;
        setQuantity(key, quantity);
        const replacement = cartItems.querySelector(`[data-item="${key}"] [data-delta="${delta}"]:not([disabled])`)
          ?? cartItems.querySelector(`[data-item="${key}"] button:not([disabled])`)
          ?? (add.disabled ? variant : add);
        replacement.focus();
      });
      return button;
    }

    function showCart() {
      cartItems.replaceChildren();
      for (const [key, quantity] of cart) {
        const item = inventory.get(key);
        const row = document.createElement('li');
        row.dataset.item = key;
        const title = document.createElement('span');
        title.textContent = `${item.title} · ${money(item.price)}/盏`;
        const controls = document.createElement('div');
        controls.className = 'case-quantity';
        const count = document.createElement('span');
        count.textContent = `${quantity} 盏`;
        controls.append(quantityButton(key, -1, item.title, false), count, quantityButton(key, 1, item.title, quantity >= item.stock));
        row.append(title, controls);
        cartItems.append(row);
      }
      byId('case-empty').hidden = cart.size > 0;
      checkout.disabled = cart.size === 0;
      if (checkout.disabled) setCheckout(false);
      showTotals();
    }

    function setQuantity(key, quantity) {
      const item = inventory.get(key);
      if (quantity > item.stock) return;
      if (quantity > 0) cart.set(key, quantity);
      else cart.delete(key);
      showCart();
      showSpec();
      report.textContent = quantity > 0 ? `购物车有 ${quantity} 盏 ${item.title}。` : `已从购物车移除 ${item.title}。`;
    }

    productFilter.addEventListener('change', () => {
      const group = productFilter.value;
      if (group !== 'all' && group !== current.group) selectModel(models.find((item) => item.group === group));
      else renderList();
    });
    variant.addEventListener('change', showSpec);
    add.addEventListener('click', () => {
      setQuantity(variant.value, (cart.get(variant.value) ?? 0) + 1);
      if (add.disabled) variant.focus();
    });
    checkout.addEventListener('click', () => {
      setCheckout(checkoutPanel.hidden);
      if (!checkoutPanel.hidden) checkoutTitle.focus();
    });
    checkoutPanel.addEventListener('change', showTotals);
    byId('case-confirm').addEventListener('click', () => {
      if (!cart.size) return;
      const { total, shipping } = priceSummary();
      const quantity = [...cart.values()].reduce((sum, count) => sum + count, 0);
      report.textContent = `模拟订单已确认。共 ${quantity} 盏，${shipping ? '配送' : '到店自取'}，模拟应付 ${money(total)}。`;
      cart.clear();
      showCart();
      showSpec();
      byId('case-commerce-reset').focus();
    });
    byId('case-commerce-reset').addEventListener('click', () => {
      cart.clear();
      productFilter.value = 'all';
      checkoutPanel.querySelector('input[value="pickup"]').checked = true;
      selectModel(models[0]);
      showCart();
      report.textContent = '购物练习已重置。';
    });
    selectModel(models[0]);
  }

  function prepareDashboard() {
    const chartKind = byId('case-chart-kind');
    const canvas = byId('case-trend-canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const sales = [7, 10, 8, 12, 6, 13, 8];
      const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
      const points = sales.map((sold, day) => [64 + day * 98, 137 - sold * 7]);
      ctx.font = '25px sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#ccd8cf';
      ctx.beginPath();
      ctx.moveTo(48, 139);
      ctx.lineTo(675, 139);
      ctx.stroke();
      ctx.strokeStyle = '#006d60';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const point of points.slice(1)) ctx.lineTo(...point);
      ctx.stroke();
      for (const [index, [x, y]] of points.entries()) {
        ctx.fillStyle = index === 5 ? '#92521c' : '#006d60';
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(String(sales[index]), x, y - 13);
        ctx.fillStyle = '#17322f';
        ctx.fillText(days[index], x, 174);
      }
    }
    chartKind.addEventListener('change', () => {
      const trend = chartKind.value === 'trend';
      byId('case-chart-compare').hidden = trend;
      byId('case-chart-trend').hidden = !trend;
      byId('case-chart-status').textContent = trend
        ? '周六是折线的最高点，三店合计 13 盏。'
        : '条形图最上面是旧城店，28 盏。它的条形最长。';
    });
  }

  function prepareAI() {
    const start = byId('case-ai-start');
    const approve = byId('case-ai-approve');
    const stop = byId('case-ai-stop');
    const reset = byId('case-ai-reset');
    const report = byId('case-ai-status');
    const review = byId('case-ai-review');
    const log = byId('case-ai-log');
    const result = byId('case-ai-result');
    const copy = byId('case-ai-output');
    const draft = '折枝台灯的光落在书页和手边。';
    let timer;

    function mark(line) {
      const row = document.createElement('li');
      row.textContent = line;
      log.append(row);
    }

    function showState(state, label) {
      report.dataset.state = state;
      report.textContent = label;
      start.disabled = state !== 'idle';
      stop.disabled = state !== 'running' && state !== 'review';
      reset.disabled = state === 'idle';
      review.hidden = state !== 'review';
    }

    function showResult(text) {
      copy.textContent = text;
      result.hidden = !text;
    }

    start.addEventListener('click', () => {
      showState('running', '正在整理灯具资料');
      mark('开始检查商品资料。');
      stop.focus();
      timer = setTimeout(() => {
        showResult(draft);
        mark('已经写好第一句，库存描述等待批准。');
        showState('review', '等待确认');
        if (document.activeElement === stop) approve.focus();
      }, 700);
    });
    approve.addEventListener('click', () => {
      mark('读者同意引用这批示例库存，继续生成。');
      showState('running', '正在补全草稿');
      stop.focus();
      timer = setTimeout(() => {
        mark('草稿已完成，等待读者检查。');
        const stoppedControlHasFocus = document.activeElement === stop;
        showState('done', '已完成');
        showResult(`${draft}暖砂色示例库存 3 盏，石墨色示例库存 2 盏。`);
        if (stoppedControlHasFocus) reset.focus();
      }, 700);
    });
    stop.addEventListener('click', () => {
      clearTimeout(timer);
      const hasDraft = !result.hidden;
      mark(hasDraft ? '已停止。第一句草稿保留，库存段落未完成。' : '已停止。草稿还未生成。');
      showState('stopped', '已停止');
      reset.focus();
    });
    reset.addEventListener('click', () => {
      clearTimeout(timer);
      log.replaceChildren();
      showResult('');
      showState('idle', '待开始');
      start.focus();
    });
    showState('idle', '待开始');
  }

  function prepareSources() {
    const input = byId('case-source-search');
    const groups = [...byId('case-sources').querySelectorAll('details')];
    const report = byId('case-source-status');
    const searchable = groups.map((group) => ({
      group,
      title: group.querySelector('summary').firstChild.textContent.trim().toLowerCase(),
      count: group.querySelector('[data-case-count]'),
      rows: [...group.querySelectorAll('[data-case-ref]')],
    }));
    let original = [];
    input.addEventListener('input', () => {
      const key = input.value.toLowerCase().trim();
      if (key && !original.length) original = groups.map((group) => group.open);
      let total = 0;
      let covered = 0;
      for (const [index, entry] of searchable.entries()) {
        const inTitle = entry.title.includes(key);
        let visible = 0;
        for (const row of entry.rows) {
          const matches = inTitle || `${row.dataset.caseRef} ${row.textContent}`.toLowerCase().includes(key);
          row.hidden = !matches;
          if (matches) visible += 1;
        }
        entry.count.textContent = `${visible} 个`;
        entry.group.hidden = visible === 0;
        if (key) entry.group.open = visible > 0;
        else if (original.length) entry.group.open = original[index];
        total += visible;
        if (visible) covered += 1;
      }
      if (!key) original = [];
      report.textContent = total > 0 ? `${total} 个案例 · ${covered} 组` : '没有找到案例，试试“看板”或“图库”。';
    });
  }

  prepareCommerce();
  prepareDashboard();
  prepareAI();
  prepareSources();
  document.querySelectorAll('[data-case-interactive]').forEach((element) => { element.hidden = false; });
})();
