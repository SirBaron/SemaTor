const demos = {
  wide: {
    title: 'From 4:3 to 21:9',
    copy: 'Watch the forest scroll in The Chaos Engine. As the black bars slide apart, the 4:3 playfield opens to 21:9.'
  },
  turbo: {
    title: 'Same disk. Fifty seconds sooner.',
    copy: 'Xenon 2 reaches the same Image Works credit in 71.1 seconds normally and 21.2 seconds with Turbo Load. Both recordings play at 10×.'
  },
  motion: {
    title: 'Same six seconds. More motion.',
    copy: 'Watch the same Xenon 2 action at quarter speed. Across the full six-second 144 Hz captures, the playfield changed 100 times with Smooth Motion off and 676 times with it on.'
  }
};

const video = document.querySelector('#feature-video');
const picker = document.querySelector('.demo-picker');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function startPreview() {
  if (!reducedMotion.matches) video.play().catch(() => {});
}

picker.addEventListener('click', event => {
  const link = event.target.closest('a[data-demo]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const key = link.dataset.demo;
  const demo = demos[key];
  video.pause();
  video.poster = 'demos/' + key + '.jpg';
  video.src = link.href;
  video.setAttribute('aria-label', link.textContent + ' demo');
  document.querySelector('#demo-title').textContent = demo.title;
  document.querySelector('#demo-copy').textContent = demo.copy;
  for (const choice of picker.querySelectorAll('a')) {
    if (choice === link) choice.setAttribute('aria-current', 'true');
    else choice.removeAttribute('aria-current');
  }
  document.querySelector('.source-clip').hidden = key !== 'motion';
  video.load();
  startPreview();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) video.pause();
});
startPreview();
