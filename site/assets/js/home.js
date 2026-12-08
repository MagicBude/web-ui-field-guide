(() => {
  const form = document.querySelector('#home-search-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const url = new URL(form.action);
    const query = form.elements.q.value.trim();
    if (query) url.searchParams.set('q', query);
    location.assign(url.href);
  });
})();
