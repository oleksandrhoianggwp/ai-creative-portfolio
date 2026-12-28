// The rules behind the demos on the developer page.

// studio/render.mjs: a 9:16 file is saved only when all copy stays inside this box (1080x1920 canvas).
export const SAFE = { left: 24, top: 246, right: 1056, bottom: 1256 };
export type Box = { left: number; top: number; right: number; bottom: number };
export const insideSafeArea = (b: Box) => b.left >= SAFE.left && b.top >= SAFE.top && b.right <= SAFE.right && b.bottom <= SAFE.bottom;

// AdPilot: backend/app/services/audit/engine.py and rules.py, the performance rules.
export type Campaign = { impressions: number; clicks: number; spend: number; conversions: number };
const rate = (a: number, b: number, k = 1) => b ? Math.round(a / b * k * 100) / 100 : 0;
export const metrics = (c: Campaign) => ({ ctr: rate(c.clicks, c.impressions, 100), cpc: rate(c.spend, c.clicks), cpa: rate(c.spend, c.conversions), conversionRate: rate(c.conversions, c.clicks, 100) });
export type Finding = { key: string; severity: 'high' | 'medium' | 'low'; title: string; why: string; advice: string };
export function audit(c: Campaign): Finding[] {
  const m = metrics(c), found: Finding[] = [];
  if (c.spend > 0 && c.conversions === 0) found.push({ key: 'spend', severity: 'high', title: 'Spend without conversions', why: '$' + c.spend.toFixed(2) + ' spent, 0 conversions', advice: 'Verify conversion tracking and narrow the audience before increasing spend.' });
  else if (m.cpa > 35) found.push({ key: 'cpa', severity: 'high', title: 'High cost per acquisition', why: 'CPA $' + m.cpa.toFixed(2) + ', over the $35 limit', advice: 'Review targeting and move budget toward converting assets.' });
  if (c.impressions > 0 && m.ctr < 1) found.push({ key: 'ctr', severity: c.impressions >= 10_000 ? 'high' : 'medium', title: 'Low click-through rate', why: 'CTR ' + m.ctr.toFixed(2) + '%, under the 1% limit', advice: 'Test clearer benefits and more varied creative assets.' });
  if (c.impressions >= 10_000 && c.clicks < 100) found.push({ key: 'clicks', severity: 'medium', title: 'Many impressions, few clicks', why: c.impressions.toLocaleString('en-US') + ' impressions, ' + c.clicks + ' clicks', advice: 'Align the first benefit with audience intent.' });
  if (!found.length) found.push({ key: 'baseline', severity: 'low', title: 'Nothing to stop here', why: 'CTR ' + m.ctr.toFixed(2) + '%, CPA $' + m.cpa.toFixed(2), advice: 'No rule was triggered by these numbers.' });
  return found;
}

// Product Trend Intelligence: backend/app/services/scoring/fallback.py.
export type Product = { trend: number; rating: number; reviews: number; boost: number; status: 'fresh' | 'stale' | 'unavailable' };
export function trendScore(p: Product) {
  const parts = [
    { name: 'Search trend', points: p.status === 'unavailable' ? 0 : p.trend / 100 * 40, max: 40 },
    { name: 'Product rating', points: p.rating / 5 * 25, max: 25 },
    { name: 'Review confidence', points: Math.min(1, Math.log10(1 + p.reviews) / Math.log10(10_001)) * 15, max: 15 },
    { name: 'Similar past winners', points: p.boost, max: 20 },
  ];
  return { parts, score: Math.round(Math.min(100, parts.reduce((sum, part) => sum + part.points, 0))) };
}
