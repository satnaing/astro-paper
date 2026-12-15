// NEW: src/lib/b44VerdictPricing.ts
// Step 5 presentation/like-for-like pair selection. All eligibility, currency,
// date, storage and link validation is delegated to the same b44Pricing module
// used by the Phones Gallery. No second price database and no score calculation.
import {
  B44_MARKETS,
  b44Today,
  getB44Assessment,
  getB44StorageOptions,
  type B44Assessment,
  type B44Market,
  type B44PriceRow,
} from "./b44Pricing";

export type VerdictPhone = { id: string; brand: string; year?: number };
export type B44VerdictPair = {
  a: B44PriceRow;
  b: B44PriceRow;
  diff: number;
  conditional: true;
  overseas: boolean;
};
const unavailable = (): B44Assessment => ({
  status: "unverified",
  priceVerdictConditional: false,
  vmPriceEligible: false,
});
function selection(d: VerdictPhone, region: string) {
  if (
    !d ||
    typeof d.id !== "string" ||
    !Number.isInteger(d.year) ||
    !B44_MARKETS.some(m => m.id === region)
  )
    return null;
  return {
    modelId: d.id,
    brand: d.brand,
    releaseYear: d.year!,
    market: region as B44Market,
  };
}
export function b44VerdictAssessment(
  d: VerdictPhone,
  region: string,
  storageGB: number | null,
  day = b44Today()
) {
  const s = selection(d, region);
  return s && storageGB !== null
    ? getB44Assessment({ ...s, storageGB }, day)
    : unavailable();
}
export function b44VerdictStorageOptions(
  d: VerdictPhone,
  region: string,
  day = b44Today()
) {
  const s = selection(d, region);
  return s ? getB44StorageOptions(s, day) : [];
}
// Explicit gallery storage is never replaced. For the ordinary journey where
// no storage was selected, identify the lowest common published capacity,
// prioritising a common capacity with current references for every selected phone.
// If no capacity is common, leave price comparison pending rather than guessing.
export function b44VerdictStorage(
  primary: VerdictPhone,
  alternatives: VerdictPhone[],
  region: string,
  requested: number | null | undefined,
  day = b44Today()
): number | null {
  if (requested !== undefined)
    return requested !== null && Number.isInteger(requested) && requested > 0
      ? requested
      : null;
  const all = [primary, ...alternatives];
  const common = b44VerdictStorageOptions(primary, region, day).filter(n =>
    all.every(d => b44VerdictStorageOptions(d, region, day).includes(n))
  );
  return (
    common.find(n =>
      all.every(d => b44VerdictAssessment(d, region, n, day).vmPriceEligible)
    ) ??
    common[0] ??
    null
  );
}
export function b44VerdictPair(
  primary: VerdictPhone,
  alternative: VerdictPhone,
  region: string,
  storageGB: number | null,
  day = b44Today()
): B44VerdictPair | null {
  const x = b44VerdictAssessment(primary, region, storageGB, day);
  const y = b44VerdictAssessment(alternative, region, storageGB, day);
  const a = x.reference,
    b = y.reference;
  if (
    !x.vmPriceEligible ||
    !y.vmPriceEligible ||
    !a ||
    !b ||
    a.modelId === b.modelId ||
    a.market !== b.market ||
    a.currency !== b.currency ||
    a.storageGB !== b.storageGB ||
    a.track !== b.track ||
    Math.abs(Date.parse(a.observedOn) - Date.parse(b.observedOn)) > 7 * 86400000
  )
    return null;
  // Different refurbishment tiers are not like-for-like; keep individual
  // references visible, but do not produce a comparative premium from them.
  if (a.track === "refurbished" && a.grade !== b.grade) return null;
  return {
    a,
    b,
    diff: Math.round((a.amount - b.amount) * 100) / 100,
    conditional: true,
    overseas:
      a.kind === "overseas-converted" || b.kind === "overseas-converted",
  };
}
export const b44StorageLabel = (n: number) =>
  n >= 1024 && n % 1024 === 0 ? n / 1024 + " TB" : n + " GB";
export function b44VerdictMoney(
  amount: number,
  region: string,
  lang: "en" | "de" = "en"
): string {
  const m = B44_MARKETS.find(m => m.id === region);
  return m && Number.isFinite(amount)
    ? new Intl.NumberFormat(
        lang === "de"
          ? "de-DE"
          : m.id === "US"
            ? "en-US"
            : m.id === "UK"
              ? "en-GB"
              : "en-IE",
        {
          style: "currency",
          currency: m.currency,
        }
      ).format(amount)
    : "—";
}
