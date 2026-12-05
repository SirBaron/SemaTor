'use strict';

const intro = document.querySelector('#tos-intro');
if (intro && typeof intro.showModal === 'function' && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const key = 'semator.tos-intro';
  let seen = false;
  try { seen = sessionStorage.getItem(key) === 'seen'; } catch {}
  if (!seen) {
    try { sessionStorage.setItem(key, 'seen'); } catch {}
    const sound = intro.querySelector('audio');
    const playSound = intro.querySelector('[data-tos-sound]');
    let timer;

    function closeIntro() {
      clearTimeout(timer);
      sound.pause();
      if (intro.open) intro.close();
    }

    intro.querySelector('[data-tos-skip]').addEventListener('click', closeIntro);
    intro.addEventListener('click', event => {
      if (!event.target.closest('button')) closeIntro();
    });
    intro.addEventListener('cancel', event => {
      event.preventDefault();
      closeIntro();
    });
    sound.addEventListener('ended', closeIntro);
    playSound.addEventListener('click', () => {
      clearTimeout(timer);
      playSound.disabled = true;
      sound.volume = 0.55;
      timer = setTimeout(closeIntro, 1850);
      sound.play().catch(closeIntro);
    });

    intro.showModal();
    timer = setTimeout(closeIntro, 2800);
  }
}
