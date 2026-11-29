const stage = document.querySelector('#virus-film');
const presetLinks = document.querySelector('.preset-links');
const descriptions = {
  original: 'Original · Flat-shaded terrain and the original Atari ST picture.',
  enhanced: 'Enhanced · A wider view, higher-resolution polygons and Smooth Motion.',
  remastered: 'Remastered · Reflections, faceted waves and foam along the coast.'
};
presetLinks.addEventListener('click', event => {
  const link = event.target.closest('[data-preset]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const preset = link.dataset.preset;
  for (const item of presetLinks.querySelectorAll('a')) {
    if (item === link) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  }
  stage.poster = 'demos/virus-' + preset + '.jpg';
  stage.src = link.href;
  document.querySelector('#preset-description').textContent = descriptions[preset];
  stage.load();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) stage.play().catch(() => {});
});
