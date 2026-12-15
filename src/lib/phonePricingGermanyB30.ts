// Germany DE-1.0. Import only approved evidence, never indexed candidates.
export interface QualifiedRefurbishedOffer {
  modelId: string;
  storageGB: number;
  regionalVariant: string;
  platform: "Back Market Germany" | "Refurbed Germany";
  grade: "good" | "very-good" | "excellent";
  batteryHealthMin: number;
  warrantyMonths: number;
  functionalityConfirmed: boolean;
  unlocked: boolean;
  noAccountLock: boolean;
  noStructuralDamage: boolean;
  noLiquidDamage: boolean;
  imeiClean: boolean;
  compatiblePartsConfirmed: boolean;
  specialHardwareConfirmed: boolean;
  standardBattery: boolean;
  available: boolean;
  mandatoryChargesIncluded: boolean;
  totalEUR: number;
  observedOn: string;
  sourceURL: string;
  listingId: string;
}
export function qualifyingRefurbishedOffers(
  offers: readonly QualifiedRefurbishedOffer[],
  modelId: string,
  storageGB: number,
  variant: string,
  today: string
): QualifiedRefurbishedOffer[] {
  const day = (s: string) => {
    const n = Date.parse(s + "T00:00:00Z");
    return /^\d{4}-\d{2}-\d{2}$/.test(s) &&
      Number.isFinite(n) &&
      new Date(n).toISOString().slice(0, 10) === s
      ? n
      : NaN;
  };
  const now = day(today),
    unique = new Map<string, QualifiedRefurbishedOffer>();
  if (!variant || !Number.isFinite(now) || !Array.isArray(offers)) return [];
  for (const q of offers) {
    if (
      !q ||
      q.modelId !== modelId ||
      q.storageGB !== storageGB ||
      q.regionalVariant !== variant ||
      !["good", "very-good", "excellent"].includes(q.grade) ||
      q.batteryHealthMin < 85 ||
      q.batteryHealthMin > 100 ||
      q.warrantyMonths < 12 ||
      !Number.isFinite(q.batteryHealthMin) ||
      !Number.isFinite(q.warrantyMonths) ||
      !q.functionalityConfirmed ||
      !q.unlocked ||
      !q.noAccountLock ||
      !q.noStructuralDamage ||
      !q.noLiquidDamage ||
      !q.imeiClean ||
      !q.compatiblePartsConfirmed ||
      !q.specialHardwareConfirmed ||
      !q.standardBattery ||
      !q.available ||
      !q.mandatoryChargesIncluded ||
      !Number.isFinite(q.totalEUR) ||
      q.totalEUR <= 0 ||
      !q.listingId
    )
      continue;
    const age = (now - day(q.observedOn)) / 86400000;
    if (!Number.isFinite(age) || age < 0 || age > 7) continue;
    const host =
      q.platform === "Back Market Germany"
        ? "www.backmarket.de"
        : q.platform === "Refurbed Germany"
          ? "www.refurbed.de"
          : null;
    try {
      const u = new URL(q.sourceURL);
      if (
        !host ||
        u.protocol !== "https:" ||
        u.hostname !== host ||
        !u.pathname.startsWith(
          host === "www.backmarket.de" ? "/de-de/p/" : "/p/"
        ) ||
        u.username ||
        u.password
      )
        continue;
    } catch {
      continue;
    }
    if (!unique.has(q.listingId)) unique.set(q.listingId, q);
  }
  return [...unique.values()];
}
export function refurbishedReference(
  offers: readonly QualifiedRefurbishedOffer[],
  modelId: string,
  storageGB: number,
  variant: string,
  today: string
) {
  const all = qualifyingRefurbishedOffers(
    offers,
    modelId,
    storageGB,
    variant,
    today
  );
  if (
    !all.some(q => q.platform === "Back Market Germany") ||
    !all.some(q => q.platform === "Refurbed Germany")
  )
    return null;
  const low = Math.min(...all.map(q => q.totalEUR)),
    high = Math.max(...all.map(q => q.totalEUR));
  return {
    low,
    high,
    midpoint:
      Math.round((Math.round(low * 100) + Math.round(high * 100)) / 2) / 100,
    samples: all.length,
    currency: "EUR" as const,
    policy: "DE-1.0" as const,
  };
}

export type DatedNewQuote = {
  region: string;
  currency: string;
  id: string;
  storageGB: number;
  amount: number;
  source: string;
  asOf: string;
  status: string;
};
// Validate dated official prices at display time, not only during research.
export function currentGermanOfficialQuote(
  q: DatedNewQuote | null,
  modelId: string,
  storageGB: number,
  today: string
) {
  if (
    !q ||
    q.id !== modelId ||
    q.storageGB !== storageGB ||
    q.region !== "DE" ||
    q.currency !== "EUR" ||
    q.status !== "published-reference" ||
    !Number.isFinite(q.amount) ||
    q.amount <= 0
  )
    return null;
  const parse = (v: string) => {
    const n = Date.parse(v + "T00:00:00Z");
    return /^\d{4}-\d{2}-\d{2}$/.test(v) &&
      Number.isFinite(n) &&
      new Date(n).toISOString().slice(0, 10) === v
      ? n
      : NaN;
  };
  const delta = (parse(today) - parse(q.asOf)) / 86400000;
  if (!Number.isFinite(delta) || delta < 0 || delta > 7) return null;
  try {
    const u = new URL(q.source);
    if (
      u.protocol !== "https:" ||
      u.username ||
      u.password ||
      !u.pathname.startsWith("/de/") ||
      !(u.hostname === "www.apple.com" || u.hostname === "www.samsung.com")
    )
      return null;
  } catch {
    return null;
  }
  return q;
}

// Never pass research-only market observations into the valuation or score engine.
// A release record includes independent new and qualifying used prices.
export interface GermanyReleaseRecord {
  modelId: string;
  newStorageGB: number | null;
  usedStorageGB: number | null;
  newQuote: DatedNewQuote | null;
  refurbishedQuote: {
    offers: QualifiedRefurbishedOffer[];
    regionalVariant: string;
  } | null;
  marketObservation?: unknown;
}
export function germanPriceForComparison(
  row: GermanyReleaseRecord,
  condition: "new" | "refurbished",
  today: string
): number | null {
  if (condition === "new")
    return row.newStorageGB === null
      ? null
      : (currentGermanOfficialQuote(
          row.newQuote,
          row.modelId,
          row.newStorageGB,
          today
        )?.amount ?? null);
  if (
    row.usedStorageGB === null ||
    !row.refurbishedQuote ||
    !Array.isArray(row.refurbishedQuote.offers)
  )
    return null;
  return (
    refurbishedReference(
      row.refurbishedQuote.offers,
      row.modelId,
      row.usedStorageGB,
      row.refurbishedQuote.regionalVariant,
      today
    )?.midpoint ?? null
  );
}
export function germanServiceFee(
  platform: "Back Market Germany" | "Refurbed Germany",
  itemEUR: number
): number | null {
  if (!Number.isFinite(itemEUR) || itemEUR <= 0) return null;
  const c = Math.round(itemEUR * 100);
  if (platform === "Refurbed Germany") {
    for (const [max, fee] of [
      [5000, 0],
      [10000, 99],
      [20000, 199],
      [30000, 299],
      [40000, 399],
      [70000, 499],
      [150000, 599],
    ])
      if (c <= max) return fee / 100;
    return 0;
  }
  // The published Back Market table omits exactly €1,000. Hold this boundary for clarification.
  if (c === 100000 || c < 100) return null;
  for (const [max, fee] of [
    [2500, 49],
    [5000, 99],
    [10000, 199],
    [15000, 299],
    [20000, 399],
    [25000, 449],
    [30000, 499],
    [35000, 549],
    [40000, 599],
    [45000, 649],
    [50000, 699],
    [55000, 749],
    [65000, 799],
    [90000, 849],
    [100000, 899],
  ])
    if (c < max) return fee / 100;
  return 9.99;
}
