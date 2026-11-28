// Search, filtering and sorting: pure functions over the deal list, driven
// by the state object the page keeps in its URL hash.

import { dealScore, discountPct } from './format.js';

export const defaultState = {
  q: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  sort: 'score',
};

export function parseHash(hash) {
  const state = { ...defaultState };
  const query = hash.replace(/^#\/?/, '');
  const params = new URLSearchParams(query);
  if (params.has('q')) state.q = params.get('q');
  if (params.has('cat')) state.category = params.get('cat');
  if (params.has('store')) state.store = params.get('store');
  if (params.has('min')) state.minDiscount = Number(params.get('min')) || 0;
  if (params.has('sort')) state.sort = params.get('sort');
  return state;
}

export function toHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category !== 'All') params.set('cat', state.category);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.minDiscount > 0) params.set('min', String(state.minDiscount));
  if (state.sort !== 'score') params.set('sort', state.sort);
  const text = params.toString();
  return text ? `#/?${text}` : '#/';
}

function matches(deal, state) {
  if (state.category !== 'All' && deal.category !== state.category) return false;
  if (state.store !== 'All' && deal.store !== state.store) return false;
  if (discountPct(deal) < state.minDiscount) return false;
  const q = state.q.trim().toLowerCase();
  if (q) {
    const haystack = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

const SORTERS = {
  score: (a, b) => dealScore(b) - dealScore(a),
  discount: (a, b) => discountPct(b) - discountPct(a),
  price: (a, b) => a.price - b.price,
  savings: (a, b) => (b.was - b.price) - (a.was - a.price),
};

export function applyFilters(deals, state) {
  const sorter = SORTERS[state.sort] ?? SORTERS.score;
  return deals.filter((deal) => matches(deal, state)).sort(sorter);
}

export function compareGroups(deals) {
  const groups = new Map();
  for (const deal of deals) {
    if (!deal.group) continue;
    if (!groups.has(deal.group)) groups.set(deal.group, []);
    groups.get(deal.group).push(deal);
  }
  return [...groups.values()]
    .filter((group) => group.length > 1)
    .map((group) => [...group].sort((a, b) => a.price - b.price));
}
