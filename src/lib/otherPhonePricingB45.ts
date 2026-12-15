/** B45 additive bridge. No network fetches, no default prices, no automatic aliasing. */
export interface PricingConfiguration {
  storageGB: number;
  ramGB?: number;
  amount: number;
  currency: string;
  referenceType: string;
  sourceUrl: string;
  purchaseUrl?: string | null;
  checkedOn: string;
  validThrough: string;
  sourceSnapshotDate?: string;
  priceComparisonConditional?: boolean;
  localPriceVerified: boolean;
  checkoutConfirmed?: boolean;
  availabilityConfirmed?: boolean;
  sourceMarket: string;
  [extra: string]: unknown;
}
export interface PricingRow {
  modelId: string;
  region: string;
  currency: string;
  priceTrack: string;
  configurations: readonly PricingConfiguration[];
  manufacturerPublishedStorageGB: readonly number[];
}
export type PriceSelection = {
  amount: number | null;
  currency: string | null;
  reference: PricingConfiguration | null;
  purchaseUrl: string | null;
  priceComparisonConditional: boolean;
  state: "dated-reference" | "price-not-verified" | "ambiguous-ram";
};
const validDate = (s: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  !Number.isNaN(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
const isHttps = (s: unknown): s is string => {
  if (typeof s !== "string") return false;
  try {
    return new URL(s).protocol === "https:";
  } catch {
    return false;
  }
};
const key = (row: PricingRow): string =>
  JSON.stringify([row.modelId, row.region, row.priceTrack]);

/** Preserve B44 object identities. A collision is a deployment error, not permission to overwrite. */
export function mergePhonePricingB45<
  T extends PricingRow,
  U extends PricingRow,
>(b44: readonly T[], b45: readonly U[]): (T | U)[] {
  const seen = new Set<string>();
  const out: (T | U)[] = [];
  for (const row of [...b44, ...b45]) {
    const k = key(row);
    if (seen.has(k)) throw new Error("Duplicate phone pricing identity: " + k);
    seen.add(k);
    out.push(row);
  }
  return out;
}

/** UTC date-only expiry. Pass current market calendar date if already supplied by the website. */
export function selectPhonePriceB45(
  rows: readonly PricingRow[],
  modelId: string,
  region: string,
  priceTrack: "new" | "refurbished",
  storageGB: number,
  ramGB?: number,
  today: string = new Date().toISOString().slice(0, 10)
): PriceSelection {
  const miss = (
    state: PriceSelection["state"] = "price-not-verified"
  ): PriceSelection => ({
    amount: null,
    currency: null,
    reference: null,
    purchaseUrl: null,
    priceComparisonConditional: true,
    state,
  });
  if (!validDate(today) || !Number.isInteger(storageGB) || storageGB <= 0)
    return miss();
  const matchingRows = rows.filter(
    r =>
      r.modelId === modelId &&
      r.region === region &&
      r.priceTrack === priceTrack
  );
  if (matchingRows.length !== 1) return miss();
  const row = matchingRows[0];
  // This also suppresses the B44 S26 FE 512GB inconsistency.
  if (!row.manufacturerPublishedStorageGB.includes(storageGB)) return miss();
  const valid = row.configurations.filter(
    p =>
      p.storageGB === storageGB &&
      (ramGB === undefined || p.ramGB === undefined || p.ramGB === ramGB) &&
      Number.isFinite(p.amount) &&
      p.amount > 0 &&
      p.currency === row.currency &&
      validDate(p.checkedOn) &&
      validDate(p.validThrough) &&
      p.checkedOn <= today &&
      today <= p.validThrough &&
      (!p.sourceSnapshotDate ||
        (validDate(p.sourceSnapshotDate) &&
          p.sourceSnapshotDate <= today &&
          Date.parse(today) - Date.parse(p.sourceSnapshotDate) <=
            7 * 86400000)) &&
      isHttps(p.sourceUrl) &&
      (p.localPriceVerified || /convert/i.test(p.referenceType)) &&
      (p.localPriceVerified ? p.sourceMarket === region : true)
  );
  if (valid.length === 0) return miss();
  if (valid.length !== 1) return miss("ambiguous-ram");
  const p = valid[0];
  const local =
    p.localPriceVerified &&
    p.sourceMarket === region &&
    !/convert/i.test(p.referenceType);
  // Comparison/terms pages must not masquerade as a purchase URL. B44 comparison
  // links are suppressed by path guard even if its original records still contain them.
  const evidenceOnly =
    /promotion terms|comparison/i.test(String(p.evidenceType ?? "")) ||
    (isHttps(p.purchaseUrl) &&
      /(?:\/compare(?:\/|$)|comparison)/i.test(
        new URL(p.purchaseUrl).pathname
      ));
  return {
    amount: p.amount,
    currency: p.currency,
    reference: p,
    purchaseUrl:
      local && !evidenceOnly && isHttps(p.purchaseUrl) ? p.purchaseUrl : null,
    priceComparisonConditional: true,
    state: "dated-reference",
  };
}
