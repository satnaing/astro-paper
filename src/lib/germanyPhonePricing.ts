/** ONOCRA B30 · Germany public pricing references.
 *  Research-only observations never enter this file or the browser bundle.
 *  Manufacturer reference prices are NOT verified stock/checkout retail offers;
 *  keep the existing stricter retail/value-verdict approval gate unchanged.
 */
import release from "../data/germanyPricingRelease.json";
import {
  currentGermanOfficialQuote,
  qualifyingRefurbishedOffers,
  refurbishedReference,
  type GermanyReleaseRecord,
} from "./phonePricingGermanyB30";
export type PhonePriceCondition = "new" | "refurbished";
type ReleaseRow = GermanyReleaseRecord & {
  brand: string;
  model: string;
  newStatus: string;
  refurbishedStatus: string;
};
const rows = new Map<string, ReleaseRow>(
  (release as ReleaseRow[]).map(row => [row.modelId, row])
);
export interface GermanyPriceReference {
  amount: number;
  storageGB: number;
  condition: PhonePriceCondition;
  asOf: string;
  sources: readonly string[];
  low?: number;
  high?: number;
}
export function germanyToday(now = new Date()): string {
  if (!Number.isFinite(now.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  return [get("year"), get("month"), get("day")].join("-");
}
export function germanyPriceReference(
  modelId: string,
  region: string,
  condition: PhonePriceCondition,
  now = new Date()
): GermanyPriceReference | null {
  if (region !== "DE") return null;
  const row = rows.get(modelId),
    today = germanyToday(now);
  if (!row) return null;
  if (condition === "new") {
    if (row.newStorageGB === null) return null;
    const q = currentGermanOfficialQuote(
      row.newQuote,
      modelId,
      row.newStorageGB,
      today
    );
    // Don't accept the wrong manufacturer's source domain.
    if (
      !q ||
      new URL(q.source).hostname !==
        (row.brand === "Apple" ? "www.apple.com" : "www.samsung.com")
    )
      return null;
    return {
      amount: q.amount,
      storageGB: q.storageGB,
      condition,
      asOf: q.asOf,
      sources: [q.source],
    };
  }
  if (
    condition !== "refurbished" ||
    row.usedStorageGB === null ||
    !row.refurbishedQuote
  )
    return null;
  // Return only qualified evidence, not any rejected links or observations.
  const valid = qualifyingRefurbishedOffers(
    row.refurbishedQuote.offers,
    modelId,
    row.usedStorageGB,
    row.refurbishedQuote.regionalVariant,
    today
  );
  const ref = refurbishedReference(
    valid,
    modelId,
    row.usedStorageGB,
    row.refurbishedQuote.regionalVariant,
    today
  );
  if (!ref) return null;
  return {
    amount: ref.midpoint,
    storageGB: row.usedStorageGB,
    condition,
    asOf: valid.map(q => q.observedOn).sort()[0],
    sources: [...new Set(valid.map(q => q.sourceURL))],
    low: ref.low,
    high: ref.high,
  };
}
export function compareGermanyPrices(
  a: string,
  b: string,
  region: string,
  condition: PhonePriceCondition,
  now = new Date()
) {
  if (a === b) return null;
  const x = germanyPriceReference(a, region, condition, now),
    y = germanyPriceReference(b, region, condition, now);
  if (!x || !y || x.storageGB !== y.storageGB) return null;
  const diff = Math.round((x.amount - y.amount) * 100) / 100;
  return { a: x, b: y, diff, pct: (diff / y.amount) * 100 };
}
export function germanyPriceAmount(
  modelId: string,
  region: string,
  condition: PhonePriceCondition,
  now = new Date()
): number | null {
  return germanyPriceReference(modelId, region, condition, now)?.amount ?? null;
}
export function euro(amount: number, lang: "en" | "de" = "en"): string {
  return new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(amount);
}
export function storageLabel(gb: number): string {
  return gb >= 1024 && gb % 1024 === 0 ? gb / 1024 + " TB" : gb + " GB";
}

/** Shared visible copy; conditions remain separate even when prices are missing. */
export function germanyPriceText(
  modelId: string,
  region: string,
  condition: PhonePriceCondition,
  lang: "en" | "de" = "en",
  now = new Date()
): string {
  const de = lang === "de";
  const prefix =
    condition === "new"
      ? de
        ? "Neu · Herstellerpreis"
        : "New · manufacturer price"
      : de
        ? "Generalüberholt · Richtpreis"
        : "Refurbished · reference";
  if (region !== "DE")
    return (
      prefix +
      ": " +
      (de ? "Preise nur für Deutschland" : "Pricing for Germany only")
    );
  const p = germanyPriceReference(modelId, region, condition, now);
  if (!p)
    return (
      prefix + ": " + (de ? "Preis nicht verifiziert" : "Price not verified")
    );
  const range =
    p.low !== undefined && p.high !== undefined
      ? ` (${euro(p.low, lang)}–${euro(p.high, lang)})`
      : "";
  return `${prefix}: ${euro(p.amount, lang)}${range} · ${storageLabel(p.storageGB)} · ${p.asOf}`;
}
