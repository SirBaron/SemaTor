'use strict';

const intro = document.querySelector('#tos-intro');
if (intro && typeof intro.showModal === 'function') {
  const replay = document.querySelector('[data-tos-replay]');
  const sound = intro.querySelector('audio');
  const playSound = intro.querySelector('[data-tos-sound]');
  const skip = intro.querySelector('[data-tos-skip]');
  let timer;
  let remaining;
  let started;
  let returnFocus;

  function pauseTimer() {
    clearTimeout(timer);
    if (started === undefined) return;
    remaining -= performance.now() - started;
    started = undefined;
    intro.style.setProperty('--tos-play-state', 'paused');
  }

  function resumeTimer() {
    if (!intro.open || document.hidden || started !== undefined) return;
    started = performance.now();
    timer = setTimeout(closeIntro, remaining);
    intro.style.setProperty('--tos-play-state', 'running');
  }

  function closeIntro() {
    pauseTimer();
    sound.pause();
    if (!intro.open) return;
    intro.close();
    if (returnFocus) replay.focus({preventScroll: true});
  }

  function openIntro(manual = false) {
    if (intro.open) return;
    returnFocus = manual;
    remaining = manual ? 6000 : 3200;
    intro.style.setProperty('--tos-duration', `${remaining}ms`);
    intro.style.setProperty('--tos-play-state', 'paused');
    playSound.disabled = false;
    sound.currentTime = 0;
    intro.showModal();
    resumeTimer();
  }

  skip.addEventListener('click', closeIntro);
  intro.addEventListener('click', event => {
    if (!event.target.closest('button')) closeIntro();
  });
  intro.addEventListener('cancel', event => {
    event.preventDefault();
    closeIntro();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseTimer();
    else resumeTimer();
  });
  sound.addEventListener('ended', closeIntro);
  playSound.addEventListener('click', () => {
    pauseTimer();
    playSound.disabled = true;
    remaining = 1850;
    resumeTimer();
    sound.volume = 0.55;
    sound.play().catch(closeIntro);
  });

  if (replay) {
    replay.addEventListener('click', () => openIntro(true));
    replay.hidden = false;
  }
  if (!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) openIntro();
}
