// Price math and display formatting: one place for money, discounts, the
// deal score, and check-time labels, so every card adds up the same way.

export function money(value) {
  const rounded = Math.round(value * 100) / 100;
  return '$' + rounded.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return deal.was - deal.price;
}

// Deal score 0-100: mostly how far the price sits under the usual price,
// nudged by the verdict tier so a true low outranks an inflated markdown.
const VERDICT_BONUS = { 'True low': 12, 'Strong price': 6, 'Fair cut': 0, 'Routine sale': -8 };

export function dealScore(deal) {
  const raw = discountPct(deal) * 1.35 + (VERDICT_BONUS[deal.verdict] ?? 0);
  return Math.max(1, Math.min(99, Math.round(raw)));
}

export function verdictClass(verdict) {
  return {
    'True low': 'verdict-true',
    'Strong price': 'verdict-strong',
    'Fair cut': 'verdict-fair',
    'Routine sale': 'verdict-routine',
  }[verdict] ?? 'verdict-fair';
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const time = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
  return `Checked ${day}, ${time} UTC`;
}
