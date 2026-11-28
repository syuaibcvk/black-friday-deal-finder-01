// Page wiring: reads the filter state from the URL hash, renders the deal
// grid and comparison strip, and keeps the controls in sync.

import { categories, deals, stores } from './data.js';
import { applyFilters, compareGroups, parseHash, toHash } from './filters.js';
import { compareStrip, dealCard, emptyState, resultsSummary } from './render.js';

const els = {
  search: document.querySelector('#search'),
  category: document.querySelector('#category'),
  store: document.querySelector('#store'),
  minDiscount: document.querySelector('#min-discount'),
  sort: document.querySelector('#sort'),
  grid: document.querySelector('#grid'),
  summary: document.querySelector('#summary'),
  compare: document.querySelector('#compare'),
  clear: document.querySelector('#clear'),
};

function fillSelect(select, values, allLabel) {
  select.innerHTML = [`<option value="All">${allLabel}</option>`,
    ...values.map((v) => `<option value="${v}">${v}</option>`)].join('');
}

function syncControls(state) {
  els.search.value = state.q;
  els.category.value = state.category;
  els.store.value = state.store;
  els.minDiscount.value = String(state.minDiscount);
  els.sort.value = state.sort;
}

function render() {
  const state = parseHash(location.hash);
  syncControls(state);
  const shown = applyFilters(deals, state);
  els.summary.textContent = resultsSummary(shown.length, deals.length, state);
  els.grid.innerHTML = shown.length ? shown.map(dealCard).join('') : emptyState();
  const unfiltered = state.q === '' && state.category === 'All' && state.store === 'All' && state.minDiscount === 0;
  els.compare.innerHTML = unfiltered ? compareStrip(compareGroups(deals)) : '';
}

function update(patch) {
  const state = { ...parseHash(location.hash), ...patch };
  const next = toHash(state);
  if (next !== location.hash) history.replaceState(null, '', next);
  render();
}

fillSelect(els.category, categories, 'All categories');
fillSelect(els.store, stores, 'All stores');
els.search.addEventListener('input', () => update({ q: els.search.value }));
els.category.addEventListener('change', () => update({ category: els.category.value }));
els.store.addEventListener('change', () => update({ store: els.store.value }));
els.minDiscount.addEventListener('change', () => update({ minDiscount: Number(els.minDiscount.value) }));
els.sort.addEventListener('change', () => update({ sort: els.sort.value }));
els.clear.addEventListener('click', () => { history.replaceState(null, '', '#/'); render(); });
addEventListener('hashchange', render);
render();
