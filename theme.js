// Light/dark toggle. The page starts dark; a choice made with the button is remembered.
// (Each page also has a one-line script in <head> that applies the saved choice before
// the page paints, so there is no flash of the wrong theme.)
(function () {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
