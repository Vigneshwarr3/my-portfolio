// Skill tabs for resume.html: "All" shows every skill, a group tab shows only that group.
(function () {
  const tabs = document.querySelector('.tabs');
  const skills = Array.from(document.querySelectorAll('#skill-cloud span'));
  if (!tabs || !skills.length) return;

  const buttons = Array.from(tabs.querySelectorAll('button'));

  function select(key) {
    buttons.forEach(b => b.setAttribute('aria-selected', String(b.dataset.skill === key)));
    skills.forEach(s => { s.hidden = key !== 'all' && s.dataset.skill !== key; });
  }

  tabs.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (button) select(button.dataset.skill);
  });

  tabs.hidden = false;
  select('all');
})();
