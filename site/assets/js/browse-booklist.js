(() => {
  const pageBooks = document.getElementById("browse-page-books");
  const moreBooks = document.getElementById("browse-more-books");
  const books = Array.from(pageBooks.children);
  const pageSize = 3;
  const pageCount = Math.ceil(books.length / pageSize);
  const pageButtons = document.getElementById("browse-pages");
  const pageStatus = document.getElementById("browse-page-status");
  const moreStatus = document.getElementById("browse-more-status");
  const moreButton = document.getElementById("browse-more");
  const returnButton = document.getElementById("browse-return");
  const resetButton = document.getElementById("browse-reset");

  function showPage(page) {
    const first = (page - 1) * pageSize;
    const last = Math.min(first + pageSize, books.length);
    for (const [index, book] of books.entries()) {
      book.hidden = index < first || index >= last;
    }
    for (const button of pageButtons.children) {
      if (Number(button.dataset.browsePage) === page) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    }
    pageStatus.textContent = `第 ${page} 页，共 ${pageCount} 页。显示第 ${first + 1} 至 ${last} 本。`;
  }

  function addBooks() {
    const first = moreBooks.children.length;
    const last = Math.min(first + pageSize, books.length);
    for (const book of books.slice(first, last)) {
      const copy = book.cloneNode(true);
      copy.hidden = false;
      copy.tabIndex = -1;
      moreBooks.append(copy);
    }
    moreButton.hidden = last === books.length;
    returnButton.hidden = first === 0;
    moreStatus.textContent = `已显示 ${last} 本，共 ${books.length} 本。`;
  }

  for (let page = 1; page <= pageCount; page++) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.browsePage = page;
    button.textContent = `第 ${page} 页`;
    button.setAttribute("aria-controls", pageBooks.id);
    button.addEventListener("click", () => showPage(page));
    pageButtons.append(button);
  }
  moreButton.addEventListener("click", () => {
    const nextBook = moreBooks.children.length;
    addBooks();
    moreBooks.children[nextBook].focus();
  });
  returnButton.addEventListener("click", () => moreBooks.firstElementChild.focus());
  resetButton.addEventListener("click", () => {
    showPage(1);
    moreBooks.replaceChildren();
    addBooks();
  });

  showPage(1);
  addBooks();
  pageButtons.hidden = false;
  pageStatus.hidden = false;
  document.getElementById("browse-more-example").hidden = false;
  resetButton.hidden = false;
})();
