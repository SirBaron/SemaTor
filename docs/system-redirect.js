'use strict';

const destination = document.querySelector('[data-system-redirect]');
if (destination) {
  const url = new URL(destination.href);
  url.search = location.search;
  if (location.hash) url.hash = location.hash;
  location.replace(url.href);
}
