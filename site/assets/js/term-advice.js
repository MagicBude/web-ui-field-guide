(() => {
  "use strict";

  const terms = new Map((window.FIELD_GUIDE_CATALOG || [])
    .filter(item => item.type === "term")
    .map(item => [item.id, item]));
  const root = document.querySelector("[data-site-header]").dataset.root;

  function renderTermAdvice(host, id) {
    const term = terms.get(id);
    const checklists = term?.checklists || [];
    const headingTag = host.dataset.adviceHeading === "h3" ? "h3" : "h2";
    host.replaceChildren();
    host.hidden = !term?.pitfall && !checklists.length;

    function addSection(title, instruction) {
      const section = document.createElement("section");
      const heading = document.createElement(headingTag);
      const text = document.createElement("p");
      heading.textContent = title;
      text.textContent = instruction;
      section.append(heading, text);
      host.append(section);
      return section;
    }

    if (term?.pitfall) addSection("容易踩的坑", term.pitfall);
    for (const checklist of checklists) {
      const section = addSection(checklist.title, checklist.instruction);
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = root + checklist.url;
      link.textContent = checklist.label;
      section.append(link);
    }
  }

  window.renderTermAdvice = renderTermAdvice;
  const queryId = new URLSearchParams(location.search).get("id");
  for (const host of document.querySelectorAll("[data-term-advice]")) {
    renderTermAdvice(host, host.dataset.termAdvice || queryId);
  }
})();
