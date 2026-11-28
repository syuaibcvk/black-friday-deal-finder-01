// Rendering: builds the deal cards, the cross-store comparison strip and the
// result summary from the filtered deal list.

import { CHECKED_AT } from './data.js';
import { checkedLabel, dealScore, discountPct, money, savings, verdictClass } from './format.js';

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="score" title="Deal score: discount depth plus verdict tier">Score ${dealScore(deal)}</span>
    </div>
    <h3>${escapeHtml(deal.title)}</h3>
    <p class="prices"><strong>${money(deal.price)}</strong>
      <s>${money(deal.was)}</s> <span class="off">-${pct}%</span></p>
    <p class="usual">Usual price: ${escapeHtml(deal.wasKind)} &middot; you save ${money(savings(deal))}</p>
    <p class="verdict ${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</p>
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <p class="meta">${checkedLabel(CHECKED_AT)}<br>Source: ${escapeHtml(deal.source)}</p>
    <div class="card-foot">
      <span class="ends">Sale ends ${escapeHtml(deal.ends)}</span>
      <a class="buy" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)}</a>
    </div>
  </article>`;
}

export function compareStrip(groups) {
  if (!groups.length) return '';
  const blocks = groups.map((group) => {
    const rows = group.map((deal, i) => `<tr${i === 0 ? ' class="best"' : ''}>
      <td>${escapeHtml(deal.store)}</td><td>${money(deal.price)}</td>
      <td>-${discountPct(deal)}%</td><td>ends ${escapeHtml(deal.ends)}</td>
      <td><a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View</a></td></tr>`).join('');
    return `<div class="compare-block"><h3>${escapeHtml(group[0].title)} — same product, ${group.length} stores</h3>
      <table><thead><tr><th>Store</th><th>Price</th><th>Off</th><th>Sale</th><th></th></tr></thead>
      <tbody>${rows}</tbody></table></div>`;
  }).join('');
  return `<section class="compare"><h2>Compare the same product across stores</h2><div class="compare-grid">${blocks}</div></section>`;
}

export function resultsSummary(shown, total, state) {
  const parts = [`${shown} of ${total} deals`];
  if (state.category !== 'All') parts.push(state.category);
  if (state.store !== 'All') parts.push(state.store);
  if (state.minDiscount > 0) parts.push(`${state.minDiscount}% off or more`);
  if (state.q) parts.push(`matching "${state.q}"`);
  return parts.join(' · ');
}

export function emptyState() {
  return `<div class="empty"><h3>No deals match those filters</h3>
    <p>Try a lower minimum discount or clear the search.</p></div>`;
}
