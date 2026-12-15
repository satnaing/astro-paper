/** ONOCRA: only accepted, current, new retail snapshots can enter the VM.
 * V11 has zero approved Apple offers. Do not set publicationApproved until
 * exact SKU, stock, unlock status, date, terms and reproduction rights pass review.
 */
import type { RegionId } from "./reviewFlow";
export type RetailPrice = {
  amount: number;
  config: string;
  asOf: string;
  seller: string;
  storage?: string;
  currency?: string;
  channel?: string;
  condition?: string;
  source?: string;
  confidence?: string;
  publicationApproved?: boolean;
  market?: RegionId;
  sku?: string;
  unlocked?: boolean;
  inStock?: boolean;
};
const currency: Record<string, string> = {
  US: "USD",
  UK: "GBP",
  DE: "EUR",
  FR: "EUR",
  IT: "EUR",
  ES: "EUR",
};
const DAY = 86400000;
function day(value: unknown): number | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return null;
  const d = Date.parse(value + "T00:00:00Z");
  return Number.isFinite(d) && new Date(d).toISOString().slice(0, 10) === value
    ? d
    : null;
}
function gb(v: unknown): number | null {
  if (typeof v !== "string") return null;
  const m = [...v.matchAll(/(\d+(?:\.\d+)?)\s*(TB|GB)\b/gi)];
  if (m.length !== 1) return null;
  const n = Number(m[0][1]) * (m[0][2].toUpperCase() === "TB" ? 1024 : 1);
  return Number.isFinite(n) && n > 0 ? n : null;
}
function https(url: unknown): boolean {
  if (typeof url !== "string") return false;
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" && !!u.hostname && !u.username && !u.password
    );
  } catch {
    return false;
  }
}
export function verifiedRetailPrice(
  d: any,
  market: RegionId,
  now: Date = new Date()
): RetailPrice | null {
  const p = d?.prices?.[market] as RetailPrice | undefined;
  if (!p || !Number.isFinite(p.amount) || p.amount <= 0 || !currency[market])
    return null;
  if (
    p.publicationApproved !== true ||
    p.market !== market ||
    p.unlocked !== true ||
    p.inStock !== true
  )
    return null;
  if (
    p.channel !== "retailer-new" ||
    p.condition !== "new" ||
    p.confidence !== "high" ||
    p.currency !== currency[market]
  )
    return null;
  if (
    typeof p.seller !== "string" ||
    !p.seller.trim() ||
    typeof p.sku !== "string" ||
    !p.sku.trim() ||
    !https(p.source)
  )
    return null;
  if (gb(p.storage) === null) return null;
  if (p.config && gb(p.config) !== null && gb(p.config) !== gb(p.storage))
    return null;
  const date = day(p.asOf);
  if (!Number.isFinite(now.getTime())) return null;
  const today = day(now.toISOString().slice(0, 10));
  if (date === null || today === null || date > today || today - date > 7 * DAY)
    return null;
  return p;
}
export function comparableRetailPrices(
  a: any,
  b: any,
  market: RegionId,
  now: Date = new Date()
): { a: RetailPrice; b: RetailPrice; diff: number; pct: number } | null {
  const x = verifiedRetailPrice(a, market, now),
    y = verifiedRetailPrice(b, market, now);
  if (!x || !y || gb(x.storage) !== gb(y.storage)) return null;
  const dx = day(x.asOf),
    dy = day(y.asOf);
  if (dx === null || dy === null || Math.abs(dx - dy) > 7 * DAY) return null;
  const diff = x.amount - y.amount;
  // pct is premium relative to cheaper model; signed primary-vs-alternative is diff / b.amount.
  return {
    a: x,
    b: y,
    diff,
    pct: Math.round((Math.abs(diff) / Math.min(x.amount, y.amount)) * 100),
  };
}
export const pricingCaveat =
  "Comparable current prices require accepted, in-stock, unlocked new retail offers, matching market, currency and storage, observed within the last seven days and no more than seven days apart. Historical MSRP, trade-in, listings and used values are not substitutes.";
