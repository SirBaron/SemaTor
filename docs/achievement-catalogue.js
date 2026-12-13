'use strict';

const AchievementCatalogue = (() => {
  const normalize = text => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const titleOrder = new Intl.Collator('en', {numeric: true, sensitivity: 'base'});

  function readState(search, systems) {
    const params = new URLSearchParams(search);
    const system = params.get('system');
    const sort = params.get('sort');
    const size = Number(params.get('size'));
    const page = Number(params.get('page'));
    return {
      system: Object.hasOwn(systems, system) ? system : 'all',
      q: (params.get('q') || '').slice(0, 200),
      sort: ['az', 'awards', 'points'].includes(sort) ? sort : 'az',
      size: [12, 24, 48].includes(size) ? size : 12,
      page: Number.isSafeInteger(page) && page > 0 ? page : 1,
      game: params.get('game') || ''
    };
  }

  function parameters(state) {
    const params = new URLSearchParams();
    if (state.system !== 'all') params.set('system', state.system);
    if (state.q) params.set('q', state.q);
    if (state.sort !== 'az') params.set('sort', state.sort);
    if (state.size !== 12) params.set('size', state.size);
    if (state.page > 1) params.set('page', state.page);
    if (state.game) params.set('game', state.game);
    return params.toString();
  }

  function indexGames(games) {
    return games.map(game => ({game, search: normalize([
      game.title, ...game.awards.flatMap(award => [award.title, award.description])
    ].join(' '))}));
  }

  function query(index, state) {
    const words = normalize(state.q).split(/\s+/).filter(Boolean);
    const games = index.filter(entry =>
      (state.system === 'all' || entry.game.system === state.system) &&
      words.every(word => entry.search.includes(word))
    ).map(entry => entry.game);
    games.sort((left, right) => {
      const byTitle = titleOrder.compare(left.title, right.title);
      if (state.sort === 'awards') return right.awards.length - left.awards.length || byTitle;
      if (state.sort === 'points') return right.points - left.points || byTitle;
      return byTitle;
    });
    const pages = Math.max(1, Math.ceil(games.length / state.size));
    const page = Math.min(state.page, pages);
    const start = (page - 1) * state.size;
    return {rows: games.slice(start, start + state.size), total: games.length, page, pages, start};
  }

  return {readState, parameters, indexGames, query};
})();

if (typeof module !== 'undefined') module.exports = AchievementCatalogue;
if (typeof document !== 'undefined') (() => {
  const $ = id => document.getElementById(id);
  const results = $('achievement-results');
  if (!results) return;

  const {machineNames} = Catalogue;
  const {games, art, version} = SemaTorAchievementData;
  const {readState, parameters, indexGames, query} = AchievementCatalogue;
  const index = indexGames(games);
  const gameByID = new Map(games.map(game => [game.id, game]));
  const number = new Intl.NumberFormat('en');
  const search = $('achievement-search');
  const dialog = $('game-detail');
  const stateFromURL = () => readState(location.search, machineNames);
  let state = stateFromURL();
  let activeGame = '';
  let returnFocus;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function badge(system, symbol = 'trophy') {
    const [x, y, span] = art[system];
    const icon = el('span', undefined, 'achievement-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.style.setProperty('--badge-x', x + '%');
    icon.style.setProperty('--badge-y', y + '%');
    icon.style.setProperty('--badge-span', span + '%');
    const base = el('img', undefined, 'achievement-system-art');
    const glyph = el('img', undefined, 'achievement-glyph');
    base.alt = glyph.alt = '';
    base.src = '../achievement-icons/' + system + '.png';
    glyph.src = '../achievement-icons/glyph-' + symbol + '.png';
    base.width = base.height = 96;
    glyph.width = glyph.height = 56;
    icon.append(base, glyph);
    return icon;
  }

  const filters = Object.entries({all: 'All systems', ...machineNames}).map(([system, label]) => {
    const button = el('button');
    button.type = 'button';
    button.dataset.system = system;
    if (system !== 'all') button.append(badge(system));
    const count = system === 'all' ? games.length : games.filter(game => game.system === system).length;
    button.append(el('span', label), el('b', number.format(count)));
    button.addEventListener('click', () => change({system}));
    $('achievement-systems').append(button);
    return button;
  });

  const gameSummary = game => `${number.format(game.awards.length)} ${game.awards.length === 1 ? 'achievement' : 'achievements'} · ${number.format(game.points)} pts`;

  function url() {
    const queryString = parameters(state);
    return location.pathname + (queryString ? '?' + queryString : '') + location.hash;
  }

  function saveURL(push = false) {
    try { history[push ? 'pushState' : 'replaceState'](null, '', url()); }
    catch (error) { if (location.protocol !== 'file:') throw error; }
  }

  function showGame(game, trigger) {
    if (activeGame === game.id && dialog.open) return;
    activeGame = game.id;
    const head = el('div', undefined, 'achievement-detail-heading');
    const labels = el('div');
    labels.append(el('p', machineNames[game.system], 'detail-meta'));
    const title = el('h2', game.title);
    title.id = 'detail-title';
    labels.append(title, el('p', gameSummary(game), 'detail-note'));
    head.append(badge(game.system), labels);

    const list = el('ol', undefined, 'achievement-awards');
    list.setAttribute('aria-label', 'Achievements for ' + game.title);
    for (const award of game.awards) {
      const item = el('li', undefined, 'achievement-award');
      const words = el('div');
      words.append(el('h3', award.title), el('p', award.description));
      item.append(badge(game.system, award.symbol), words, el('span', number.format(award.points) + ' pts', 'achievement-points'));
      list.append(item);
    }
    const body = $('detail-body');
    body.replaceChildren(head);
    if (game.profile) {
      const link = el('a', 'View game profile ↗', 'guide-link');
      link.href = '../games/?' + new URLSearchParams({system: game.system, game: game.profile});
      body.append(link);
    }
    body.append(list);
    $('detail-status').textContent = '';
    if (!dialog.open) {
      returnFocus = trigger || document.activeElement;
      dialog.showModal();
    }
    document.body.classList.add('detail-open');
    dialog.scrollTop = 0;
    $('detail-close').focus({preventScroll: true});
  }

  function openGame(game, button) {
    state.game = game.id;
    showGame(game, button);
    saveURL(true);
  }

  function closeGame(write = true) {
    state.game = '';
    activeGame = '';
    if (dialog.open) dialog.close();
    document.body.classList.remove('detail-open');
    if (write) {
      saveURL();
      (returnFocus?.isConnected ? returnFocus : search).focus({preventScroll: true});
    }
  }

  function render(write = true) {
    const result = query(index, state);
    state.page = result.page;
    search.value = state.q;
    $('achievement-sort').value = state.sort;
    $('achievement-size').value = String(state.size);
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.system === state.system));

    const cards = document.createDocumentFragment();
    for (const game of result.rows) {
      const card = el('li', undefined, 'game-card achievement-card machine-' + game.system);
      const button = el('button', undefined, 'achievement-card-button');
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.addEventListener('click', () => openGame(game, button));
      const label = el('span', undefined, 'achievement-card-label');
      label.append(el('span', machineNames[game.system], 'machine-label'),
                   el('strong', game.title, 'achievement-game-name'),
                   el('span', gameSummary(game), 'achievement-card-count'));
      button.append(badge(game.system), label);
      card.append(button);
      cards.append(card);
    }
    results.replaceChildren(cards);
    results.parentElement.hidden = !result.total;
    $('achievement-empty').hidden = !!result.total;
    $('achievement-count').textContent = result.total
      ? `${result.start + 1}–${result.start + result.rows.length} of ${result.total} ${result.total === 1 ? 'game' : 'games'}` : '0 games';
    $('achievement-reset').hidden = !state.q && state.system === 'all' && state.sort === 'az';
    $('achievement-prev').disabled = result.page <= 1;
    $('achievement-next').disabled = result.page >= result.pages;
    const pageOptions = $('achievement-page');
    pageOptions.replaceChildren(...Array.from({length: result.pages}, (_, i) => el('option', String(i + 1))));
    pageOptions.value = String(result.page);
    pageOptions.disabled = !result.total;
    $('achievement-page-total').textContent = 'of ' + result.pages;

    const selected = gameByID.get(state.game);
    if (selected) showGame(selected);
    else closeGame(false);
    if (write) saveURL();
  }

  function change(update) {
    state = {...state, ...update, game: '', page: 1};
    render();
  }

  function reset() {
    change({q: '', sort: 'az', system: 'all'});
    search.focus();
  }

  function page(number) {
    state.page = number;
    render();
    document.querySelector('.result-bar').scrollIntoView({block: 'start'});
  }

  search.addEventListener('input', () => change({q: search.value.slice(0, 200)}));
  $('achievement-sort').addEventListener('change', event => change({sort: event.target.value}));
  $('achievement-size').addEventListener('change', event => change({size: Number(event.target.value)}));
  $('achievement-prev').addEventListener('click', () => page(state.page - 1));
  $('achievement-next').addEventListener('click', () => page(state.page + 1));
  $('achievement-page').addEventListener('change', event => page(Number(event.target.value)));
  $('achievement-reset').addEventListener('click', reset);
  $('achievement-empty-reset').addEventListener('click', reset);
  $('detail-close').addEventListener('click', () => closeGame());
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeGame(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) closeGame();
  });
  $('detail-share').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(new URL(url(), location.href).href);
      $('detail-status').textContent = 'Link copied';
    } catch { $('detail-status').textContent = 'Copy this game’s link from your address bar.'; }
  });
  window.addEventListener('popstate', () => { state = stateFromURL(); render(false); });
  document.addEventListener('keydown', event => {
    const focused = document.activeElement;
    if (event.key === '/' && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !/INPUT|TEXTAREA|SELECT/.test(focused?.tagName) && !focused?.isContentEditable) {
      event.preventDefault();
      search.focus();
    }
  });

  const total = games.reduce((sum, game) => sum + game.awards.length, 0);
  $('achievement-total').textContent = `${number.format(total)} achievements · ${games.length} games · SemaTor ${version}`;
  render();
})();
