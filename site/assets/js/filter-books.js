(() => {
  const form = document.getElementById("book-filter-form");
  const query = document.getElementById("book-title-filter");
  const list = document.getElementById("book-filter-list");
  const books = Array.from(list.children);
  const count = document.getElementById("book-filter-count");
  const empty = document.getElementById("book-filter-empty");
  const noChips = document.getElementById("book-filter-no-chips");
  const chips = document.getElementById("book-filter-chips");
  const filters = Array.from(chips.querySelectorAll("button"), button => ({
    button,
    key: button.dataset.remove,
    checkbox: document.getElementById("book-filter-" + button.dataset.remove)
  }));

  function filterBooks() {
    const title = query.value.normalize("NFKC").trim().toLowerCase();
    const selected = filters.filter(filter => filter.checkbox.checked);
    let shown = 0;
    for (const book of books) {
      const name = book.querySelector("h3").textContent.normalize("NFKC").toLowerCase();
      const matches = name.includes(title) && selected.every(filter => book.hasAttribute("data-" + filter.key));
      book.hidden = !matches;
      if (matches) shown++;
    }
    for (const filter of filters) filter.button.parentElement.hidden = !filter.checkbox.checked;
    chips.hidden = selected.length === 0;
    noChips.hidden = selected.length > 0;
    list.hidden = shown === 0;
    empty.hidden = shown > 0;
    const message = title || selected.length ? `找到 ${shown} 本书` : `共 ${books.length} 本书`;
    if (count.textContent !== message) count.textContent = message;
  }

  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("reset", event => {
    event.preventDefault();
    query.value = "";
    for (const filter of filters) filter.checkbox.checked = false;
    filterBooks();
  });
  query.addEventListener("input", event => {
    if (!event.isComposing) filterBooks();
  });
  query.addEventListener("compositionend", filterBooks);
  for (const filter of filters) {
    filter.checkbox.addEventListener("change", filterBooks);
    filter.button.addEventListener("click", () => {
      filter.checkbox.checked = false;
      filterBooks();
      filter.checkbox.focus({ preventScroll: true });
    });
  }
  document.getElementById("book-filter-show-all").addEventListener("click", () => {
    form.reset();
    query.focus();
  });
  document.getElementById("book-filter-static-hint").hidden = true;
  form.hidden = false;
  filterBooks();
})();
