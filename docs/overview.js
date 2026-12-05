'use strict';

for (const gallery of document.querySelectorAll('[data-theme-gallery]')) {
  const tablist = gallery.querySelector('.theme-tabs');
  const tabs = [...tablist.querySelectorAll('[data-theme]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.theme));
  if (!tabs.length || panels.some(panel => !panel || !gallery.contains(panel))) continue;

  function select(index, focus = false) {
    tabs.forEach((tab, position) => {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    });
    if (focus) tabs[index].focus();
  }

  tablist.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.id = `${panel.id}-tab`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const targets = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        ArrowUp: (index + tabs.length - 1) % tabs.length,
        ArrowDown: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(targets[event.key], true);
    });
  });
  select(0);
  gallery.classList.add('ready');
  tablist.hidden = false;
}

for (const comparison of document.querySelectorAll('[data-comparison]')) {
  const controls = comparison.querySelector('.compare-labels');
  const buttons = [...controls.querySelectorAll('[data-picture]')];
  const panels = [...comparison.querySelectorAll('[data-picture-panel]')];

  function selectPicture(picture) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.picture === picture));
    }
    for (const panel of panels) panel.hidden = panel.dataset.picturePanel !== picture;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => selectPicture(button.dataset.picture));
  }
  selectPicture(buttons.find(button => button.getAttribute('aria-pressed') === 'true').dataset.picture);
  controls.hidden = false;
}
