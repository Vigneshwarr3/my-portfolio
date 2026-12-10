// Skill-group filter for projects.html.
// Each card lists its groups in data-groups. Selecting several groups shows
// every project that belongs to at least one of them. "All" clears the selection.
(function () {
  const filter = document.querySelector('.filter');
  const status = document.querySelector('.filter-status');
  const cards = Array.from(document.querySelectorAll('.card'));
  if (!filter || !cards.length) return;

  const buttons = Array.from(filter.querySelectorAll('button'));
  const allButton = filter.querySelector('[data-filter="all"]');
  const names = {};
  buttons.forEach(b => { names[b.dataset.filter] = b.textContent; });

  // Fill each card's tag row from its data-groups, in the same order as the buttons.
  const order = buttons.map(b => b.dataset.filter);
  cards.forEach(card => {
    const groups = card.dataset.groups.split(/\s+/);
    const row = card.querySelector('.groups');
    order.filter(g => groups.includes(g)).forEach(g => {
      const tag = document.createElement('span');
      tag.textContent = names[g];
      row.appendChild(tag);
    });
  });

  const selected = new Set();

  function render() {
    allButton.setAttribute('aria-pressed', String(selected.size === 0));
    buttons.forEach(b => {
      if (b !== allButton) b.setAttribute('aria-pressed', String(selected.has(b.dataset.filter)));
    });

    let shown = 0;
    cards.forEach(card => {
      const groups = card.dataset.groups.split(/\s+/);
      const visible = selected.size === 0 || groups.some(g => selected.has(g));
      card.hidden = !visible;
      if (visible) shown++;
    });

    status.textContent = selected.size === 0
      ? `Showing all ${cards.length} projects`
      : `Showing ${shown} of ${cards.length} projects`;
  }

  filter.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    const key = button.dataset.filter;
    if (key === 'all') selected.clear();
    else if (selected.has(key)) selected.delete(key);
    else selected.add(key);
    render();
  });

  filter.hidden = false;
  render();
})();
