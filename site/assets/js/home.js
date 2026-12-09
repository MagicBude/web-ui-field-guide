(() => {
  const form = document.querySelector('#home-search-form');
  const input = form.elements.q;
  let composing = false;
  let acceptingCandidate = false;

  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => { composing = false; });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && (composing || event.isComposing || event.keyCode === 229)) {
      acceptingCandidate = true;
      setTimeout(() => { acceptingCandidate = false; }, 0);
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (composing || acceptingCandidate) return;
    const url = new URL(form.action);
    const query = input.value.trim();
    if (query) url.searchParams.set('q', query);
    location.assign(url.href);
  });
})();
