(() => {
  "use strict";

  const catalog = window.FIELD_GUIDE_CATALOG;
  const list = document.getElementById("lookup-list");
  const fallback = document.getElementById("lookup-fallback");
  const form = document.getElementById("lookup-form");
  const input = document.getElementById("lookup-q");
  const filters = document.getElementById("lookup-filters");
  const more = document.getElementById("lookup-more");
  const termsOnly = document.querySelector("main").dataset.directory === "terms";
  const kinds = { course: "课程", term: "术语", example: "示例", guide: "专题" };
  const books = { structure: "网页区域", web: "通用网页", h5: "移动网页", motion: "动效与视觉", mp: "微信小程序", base: "网页基础" };
  const groups = { all: "全部", ...(termsOnly ? books : kinds) };
  const batch = 12;
  let composing = false;
  let acceptingCandidate = false;
  let active = {};
  let matches = [];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function link(text, url) {
    const node = element("a", "", text);
    node.href = url;
    return node;
  }

  if (!Array.isArray(catalog)) {
    const retry = link("重新加载搜索索引", location.href);
    fallback.prepend(element("p", "", "这次未能读取搜索索引。"), retry);
    return;
  }

  function normalized(text) {
    return (text || "").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
  }

  function makeFields(item) {
    // Store the readable spelling beside its normalized key for match explanations.
    const fields = [];
    function add(values, weight, kind) {
      for (const value of values) {
        if (value) fields.push({ value, key: normalized(value), weight, kind });
      }
    }
    add([item.title, item.en, ...(item.en || "").split(/\s*\/\s*/)], 110, "title");
    add(item.aliases || [], 102, "alias");
    add(item.phrases || [], 100, "phrase");
    add([item.summary], 42, "summary");
    return fields;
  }

  function makeIndex() {
    const items = [];
    for (const record of catalog) {
      if (termsOnly && record.type !== "term") continue;
      items.push(record);
      if (!termsOnly && record.demo) {
        items.push({
          ...record, id: "demo-" + record.id, type: "example", isDemo: true,
          title: record.title + "演示", aliases: [...record.aliases, record.title, "动手试"],
          summary: record.demo, url: record.demoUrl || record.media
        });
      }
    }
    const featured = ["page-anatomy", "header", "nav", "hero", "footer", "compare-product-details", "drawer", "scroll-lock", "keyboard-push"];
    return items.map(item => ({
      item, fields: makeFields(item), group: termsOnly ? item.group : item.type,
      priority: featured.includes(item.id) ? featured.indexOf(item.id) : featured.length
    }));
  }

  const index = makeIndex();

  function scoreField(field, query, pairs) {
    const key = field.key;
    if (key === query) return field.weight;
    if (key.includes(query)) return field.weight * .71 + 10 * query.length / key.length;
    if (query.includes(key) && key.length >= 2) return field.weight * .55 + 10 * key.length / query.length;
    // Compare two-character Chinese fragments only in names, aliases and spoken phrases.
    if (!pairs.length || field.kind === "summary") return 0;
    const hits = pairs.filter(pair => key.includes(pair)).length;
    if (hits < 2 || hits / pairs.length < .54) return 0;
    return (hits / pairs.length) * 37 + field.weight * .08;
  }

  function rank(query) {
    const key = normalized(query);
    const pairs = [];
    for (let i = 1; i < key.length; i++) {
      const pair = key.slice(i - 1, i + 1);
      if (/^\p{Script=Han}{2}$/u.test(pair) && !pairs.includes(pair)) pairs.push(pair);
    }
    const results = [];
    for (const entry of index) {
      let best = 0;
      let reason;
      if (key) {
        for (const field of entry.fields) {
          const score = scoreField(field, key, pairs);
          if (score > best) {
            best = score;
            reason = field;
          }
        }
        if (!best) continue;
      } else if (query) {
        continue;
      }
      // A term is the first destination when it also has a matching interactive example.
      results.push({ ...entry, score: best - (entry.item.isDemo && key ? 2 : 0), reason });
    }
    return results.sort((a, b) => b.score - a.score || a.priority - b.priority);
  }

  function readLocation() {
    const params = new URL(location.href).searchParams;
    const type = params.get("type");
    return { q: (params.get("q") || "").trim(), type: Object.hasOwn(groups, type) ? type : "all" };
  }

  function urlFor(q, type) {
    const url = new URL(location.href);
    url.search = "";
    url.hash = "";
    if (q) url.searchParams.set("q", q);
    if (type !== "all") url.searchParams.set("type", type);
    return url.href;
  }

  function navigate(url) {
    if (url === location.href) return;
    try {
      history.pushState({ shown: batch }, "", url);
    } catch (error) {
      // Some browsers assign a separate opaque origin to each file: URL.
      if (error.name !== "SecurityError") throw error;
      location.assign(url);
      return;
    }
    render();
  }

  function destination(url) {
    return "../" + url;
  }

  function card(result) {
    const { item, reason } = result;
    const row = element("article", "lookup-row");
    row.dataset.id = item.id;
    const label = termsOnly ? books[item.group] : kinds[item.type];
    const body = element("div");
    const title = element("h3", "lookup-title");
    title.append(link(item.title, destination(item.url)));
    if (item.en) title.append(element("span", "lookup-english", item.en));
    body.append(title, element("p", "lookup-summary", item.summary));

    if (reason?.kind === "phrase" || reason?.kind === "alias") {
      const matched = element("p", "lookup-match", reason.kind === "phrase" ? "你可能会说　" : "相关叫法　");
      matched.append(element("span", "", reason.value));
      body.append(matched);
    }
    const actions = element("div", "lookup-actions");
    if (item.type === "term") {
      actions.append(link(item.action || "读词条", destination(item.url)));
      if (item.figure) actions.append(link("看图解", destination(item.media)));
      if (item.demo) actions.append(link("动手试", destination(item.demoUrl || item.media)));
    } else {
      const action = item.action || { course: "学这堂课", example: "动手试", guide: "读专题" }[item.type];
      actions.append(link(action, destination(item.url)));
    }
    body.append(actions);
    row.append(element("span", "lookup-kind", label), body);
    return row;
  }

  function showEmpty() {
    const box = element("div", "lookup-empty");
    box.append(element("h3", "", "暂时没有找到匹配内容"),
      element("p", "", "把描述缩短到一个动作试试。例如，把「一块面板从屏幕右边慢慢推出来」缩成「右边滑出」。"));
    const routes = element("div", "lookup-actions");
    if (active.type !== "all") routes.append(link("清除分类筛选", urlFor(active.q, "all")));
    routes.append(link("试搜「右边滑出」", urlFor("右边滑出", "all")),
      link("浏览术语分类", termsOnly ? urlFor("", "all") : "../terms/index.html"),
      link("看示例", "../examples/index.html"));
    box.append(routes);
    list.append(box);
  }

  function appendRows(start, end) {
    const fragment = document.createDocumentFragment();
    for (const result of matches.slice(start, end)) fragment.append(card(result));
    list.append(fragment);
    more.hidden = end >= matches.length;
    more.textContent = "再显示 " + Math.min(batch, Math.max(0, matches.length - end)) + " 项";
  }

  function render() {
    active = readLocation();
    input.value = active.q;
    const all = rank(active.q);
    matches = active.type === "all" ? all : all.filter(result => result.group === active.type);
    const counts = { all: all.length };
    for (const result of all) counts[result.group] = (counts[result.group] || 0) + 1;
    const chips = [];
    for (const [value, label] of Object.entries(groups)) {
      const chip = link(label, urlFor(active.q, value));
      chip.append(element("span", "lookup-filter-count", String(counts[value] || 0)));
      chip.setAttribute("aria-label", label + "，" + (counts[value] || 0) + " 项");
      if (value === active.type) chip.setAttribute("aria-current", "true");
      chips.push(chip);
    }
    filters.replaceChildren(...chips);
    filters.hidden = false;
    const heading = document.getElementById("result-heading");
    heading.textContent = active.q ? "“" + active.q + "”的搜索结果" :
      (active.type === "all" ? (termsOnly ? "全部术语" : "浏览全部内容") : groups[active.type]);
    document.getElementById("lookup-count").textContent = "共 " + matches.length + " 项";
    const clear = document.getElementById("lookup-clear");
    clear.href = urlFor("", "all");
    clear.hidden = !active.q && active.type === "all";
    clear.textContent = active.q ? "清除搜索" : "清除筛选";
    list.replaceChildren();
    appendRows(0, Math.max(batch, history.state?.shown || 0));
    if (!matches.length) showEmpty();
    fallback.hidden = true;
  }

  form.addEventListener("compositionstart", () => { composing = true; });
  form.addEventListener("compositionend", () => { composing = false; });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && (composing || event.isComposing || event.keyCode === 229)) {
      // Let the IME accept the candidate but suppress any resulting form submission.
      acceptingCandidate = true;
      setTimeout(() => { acceptingCandidate = false; }, 0);
    }
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!composing && !acceptingCandidate) navigate(urlFor(input.value.trim(), active.type));
  });
  document.querySelector("main").addEventListener("click", event => {
    const anchor = event.target.closest("a[href]");
    if (!anchor || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const url = new URL(anchor.href);
    if (url.protocol !== location.protocol || url.host !== location.host || url.pathname !== location.pathname || url.hash) return;
    event.preventDefault();
    const restoreFilterFocus = filters.contains(anchor);
    const clearSearch = anchor.id === "lookup-clear";
    navigate(url.href);
    if (restoreFilterFocus) filters.querySelector('[aria-current="true"]').focus({ preventScroll: true });
    if (clearSearch) input.focus({ preventScroll: true });
  });
  more.addEventListener("click", () => {
    const start = list.children.length;
    const end = Math.min(start + batch, matches.length);
    history.replaceState({ ...history.state, shown: end }, "");
    appendRows(start, end);
    list.children[start]?.querySelector("a")?.focus({ preventScroll: true });
  });
  window.addEventListener("popstate", render);
  render();
})();
