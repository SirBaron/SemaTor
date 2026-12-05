'use strict';

const overviewLink = document.querySelector('[data-overview-target]');
if (overviewLink) {
  const destination = new URL(overviewLink.href);
  destination.search = location.search;
  if (overviewLink.dataset.overviewTarget === 'atari-st' && location.hash) {
    destination.hash = location.hash;
  }
  location.replace(destination.href);
}
