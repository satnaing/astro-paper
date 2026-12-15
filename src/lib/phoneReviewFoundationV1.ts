// ONOCRA Reviews — foundation V1.0 | Blueprint V2.0 | 2026-12-07.
// ADD: src/lib/phoneReviewFoundationV1.ts
// Editorial only. Does not change existing Gallery, pricing, comparison verdict or URL state.
// No live polls, sales figures, assessment results, model awards or inferred catalogue IDs.

export const REVIEW_FOUNDATION_VERSION = "1.0";
export const REVIEW_SCOPE = ["US", "UK", "DE"] as const;
export type ReviewMarket = (typeof REVIEW_SCOPE)[number];
export type ReviewLocale = "en" | "de";

export const REVIEW_ROUTES = {
  editorial: {
    en: "/phones/flagship-reviews/",
    de: "/de/phones/flagship-reviews/",
  },
  // Existing EN routes verified in saved Gallery and comparison code.
  gallery: "/phones/gallery/",
  comparison: "/phones/reviews/",
} as const;
// The editorial routes above are reserved, NOT installed yet.
// Use the site's central language routing when installing the pages;
// do not redirect or overwrite /phones/reviews/ or its child steps.

export const REVIEW_BRANDS = [
  "Apple",
  "Samsung",
  "Google",
  "Motorola",
  "OnePlus",
  "Xiaomi",
] as const;
export type ReviewBrand = (typeof REVIEW_BRANDS)[number];

export interface ReviewCandidate {
  // Editorial key identifies a slot only; NEVER pass it to Gallery, pricing, or Step 4.
  key: string;
  brand: ReviewBrand;
  name: string;
  catalogueId: string | null;
  idSource: "B44" | "B46" | "pending";
  source: string;
  sourceCheckedOn: "2026-12-07";
  scopeNote: string;
}

// B44 (Apple/Samsung) and B46 (four additional brands) are the reference snapshots.
// These are references to central catalogue IDs, not duplicate Device records.
export const REVIEW_COHORT: readonly ReviewCandidate[] = [
  {
    key: "a1",
    brand: "Apple",
    name: "iPhone 18 Pro Max",
    catalogueId: "iphone18-promax",
    idSource: "B44",
    source:
      "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Verify exact local configuration.",
  },
  {
    key: "a2",
    brand: "Apple",
    name: "iPhone Duo",
    catalogueId: "iphone-duo",
    idSource: "B44",
    source:
      "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "First generation; no automatic predecessor.",
  },
  {
    key: "s1",
    brand: "Samsung",
    name: "Galaxy S26 Ultra",
    catalogueId: "SAMSUNG-GALAXYS26ULTRA",
    idSource: "B44",
    source: "https://www.samsung.com/us/smartphones/galaxy-s26-ultra/buy/",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Verify local SKU.",
  },
  {
    key: "s2",
    brand: "Samsung",
    name: "Galaxy Z Fold8 Ultra",
    catalogueId: "galaxy-z-fold8-ultra",
    idSource: "B44",
    source: "https://www.samsung.com/us/smartphones/galaxy-z-fold8-ultra/buy/",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Do not equate with Galaxy Z Fold8.",
  },
  {
    key: "g1",
    brand: "Google",
    name: "Pixel 11 Pro XL",
    catalogueId: "google-pixel-11-pro-xl",
    idSource: "B46",
    source: "https://store.google.com/us/magazine/compare_pixel?hl=en-US",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Verify local AI prerequisites and SKU.",
  },
  {
    key: "g2",
    brand: "Google",
    name: "Pixel 11 Pro Fold",
    catalogueId: "google-pixel-11-pro-fold",
    idSource: "B46",
    source: "https://store.google.com/us/magazine/compare_pixel?hl=en-US",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Verify local app and hardware configuration.",
  },
  {
    key: "m1",
    brand: "Motorola",
    name: "Motorola Signature 27",
    catalogueId: null,
    idSource: "pending",
    source: "https://motorolanews.com/motorola-signature-27-2/",
    sourceCheckedOn: "2026-12-07",
    scopeNote:
      "Absent from saved B46 extension. Research and map exact model before public integration.",
  },
  {
    key: "m2",
    brand: "Motorola",
    name: "Motorola Razr Fold",
    catalogueId: null,
    idSource: "pending",
    source: "https://www.motorola.com/us/en/smartphones",
    sourceCheckedOn: "2026-12-07",
    scopeNote:
      "Absent from saved B46. Not razr (2026); verify exact book-fold identity and URL.",
  },
  {
    key: "o1",
    brand: "OnePlus",
    name: "OnePlus 16",
    catalogueId: null,
    idSource: "pending",
    source: "https://www.oneplus.com/cn/16/specs",
    sourceCheckedOn: "2026-12-07",
    scopeNote:
      "Absent from B46; China-market research only until local distribution is verified.",
  },
  {
    key: "o2",
    brand: "OnePlus",
    name: "OnePlus 15",
    catalogueId: "oneplus-15",
    idSource: "B46",
    source: "https://www.oneplus.com/global/15/specs",
    sourceCheckedOn: "2026-12-07",
    scopeNote:
      "Prior international model; current authorised distribution/support to verify.",
  },
  {
    key: "x1",
    brand: "Xiaomi",
    name: "Xiaomi 18 Pro",
    catalogueId: null,
    idSource: "pending",
    source: "https://www.mi.com/uk/launch/xiaomi-18-pro-series/",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Absent from B46; not interchangeable with Pro Max.",
  },
  {
    key: "x2",
    brand: "Xiaomi",
    name: "Xiaomi 18 Pro Max",
    catalogueId: "xiaomi-18-pro-max",
    idSource: "B46",
    source: "https://www.mi.com/uk/launch/xiaomi-18-pro-series/",
    sourceCheckedOn: "2026-12-07",
    scopeNote: "Verify US distribution and each local option.",
  },
];

// Fixed opening order; rotate pairing order in a subsequent approved cycle.
// Reserved slots remain held if the exact model is not eligible. No silent substitution.
export const REVIEW_ROTATION = [
  ["a1", "s1"],
  ["g1", "m1"],
  ["o1", "x1"],
  ["a2", "s2"],
  ["g2", "m2"],
  ["o2", "x2"],
] as const;

export interface CatalogueIdentity {
  id: string;
  name: string;
  brand: string;
  category: string;
  year: number;
  catalogueRole?: string;
}

const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const nameKey = (brand: string, name: string) => {
  const b = normal(brand),
    n = normal(name);
  return n.startsWith(b) ? n.slice(b.length) : n;
};

export type ReviewIdentityStatus =
  "linked" | "unmapped" | "missing" | "conflict" | "unreleased";

/** Pass the actual exported devices array. Never match a name to guess an ID. */
export function resolveReviewCohort(
  devices: readonly CatalogueIdentity[],
  candidates: readonly ReviewCandidate[] = REVIEW_COHORT
) {
  const duplicateCandidates = new Set(
    candidates
      .filter(
        c =>
          c.catalogueId &&
          candidates.filter(other => other.catalogueId === c.catalogueId)
            .length !== 1
      )
      .map(c => c.catalogueId)
  );

  return candidates.map(candidate => {
    const held = (status: ReviewIdentityStatus) => ({
      candidate,
      status,
      device: null as CatalogueIdentity | null,
    });
    if (!candidate.catalogueId) return held("unmapped");
    if (duplicateCandidates.has(candidate.catalogueId)) return held("conflict");
    const matches = devices.filter(d => d.id === candidate.catalogueId);
    if (matches.length === 0) return held("missing");
    if (matches.length !== 1) return held("conflict");
    const [device] = matches;
    if (
      device.category !== "phones" ||
      device.brand !== candidate.brand ||
      nameKey(device.brand, device.name) !==
        nameKey(candidate.brand, candidate.name)
    ) {
      return held("conflict");
    }
    if (
      !Number.isInteger(device.year) ||
      device.year > 2026 ||
      /forecast|rumou?r|unreleased/i.test(device.catalogueRole ?? "")
    ) {
      return held("unreleased");
    }
    return { candidate, status: "linked" as const, device };
  });
}

// A linked identity is NOT approval to publish a review or nominate a candidate.
// Separate evidence, legal, accessibility and moderation gates apply.

export const REVIEW_CRITERIA = [
  {
    id: "household",
    weight: 9,
    en: "Everyday households",
    de: "Alltag im Haushalt",
  },
  { id: "elderly", weight: 8, en: "Older adults", de: "Ältere Menschen" },
  {
    id: "children",
    weight: 8,
    en: "Children (via caregivers)",
    de: "Kinder (über Sorgeberechtigte)",
  },
  {
    id: "technology",
    weight: 15,
    en: "Technological advancement",
    de: "Technologischer Fortschritt",
  },
  {
    id: "value",
    weight: 15,
    en: "Affordability and economic value",
    de: "Erschwinglichkeit und Gegenwert",
  },
  {
    id: "accessibility",
    weight: 15,
    en: "Ease of use and accessibility",
    de: "Bedienbarkeit und Barrierefreiheit",
  },
  {
    id: "community",
    weight: 10,
    en: "Brand ecosystem and community",
    de: "Markenökosystem und Gemeinschaft",
  },
  {
    id: "safety",
    weight: 10,
    en: "Safety, privacy and protection",
    de: "Sicherheit, Datenschutz und Schutz",
  },
  {
    id: "ownership",
    weight: 10,
    en: "Reliability and ownership",
    de: "Zuverlässigkeit und Nutzung",
  },
] as const;
export type CriterionId = (typeof REVIEW_CRITERIA)[number]["id"];

export interface CriterionAssessment {
  id: CriterionId;
  // Ratings must be human-reviewed, source-linked and region/model scoped.
  score: number | null;
  applicableTasks: number;
  verifiedTasks: number;
  evidenceIds: readonly string[];
  assessmentNote: string;
  publicationApproved: boolean;
}

const finiteNumber = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n);
const validCount = (n: number) => Number.isSafeInteger(n) && n >= 0;

/** No zero filling, no automatic reweighting, no score if any criterion is held. */
export function assessReview(assessments: readonly CriterionAssessment[]) {
  const rows = REVIEW_CRITERIA.map(criterion => {
    const matching = assessments.filter(row => row.id === criterion.id);
    const a = matching.length === 1 ? matching[0] : undefined;
    const usable =
      a &&
      a.publicationApproved === true &&
      finiteNumber(a.score) &&
      a.score >= 1 &&
      a.score <= 10 &&
      validCount(a.applicableTasks) &&
      a.applicableTasks > 0 &&
      validCount(a.verifiedTasks) &&
      a.verifiedTasks <= a.applicableTasks &&
      a.verifiedTasks * 4 >= a.applicableTasks * 3 &&
      a.evidenceIds.length > 0 &&
      a.evidenceIds.every(id => Boolean(id.trim())) &&
      Boolean(a.assessmentNote.trim());
    const score = usable ? a.score : null;
    return {
      ...criterion,
      score,
      points: score === null ? null : (criterion.weight * score) / 10,
    };
  });
  const complete =
    rows.every(r => r.points !== null) &&
    assessments.length === REVIEW_CRITERIA.length;
  return {
    rows,
    complete,
    total: complete ? rows.reduce((sum, r) => sum + (r.points ?? 0), 0) : null,
    approvedWeight: rows.reduce(
      (sum, r) => sum + (r.points === null ? 0 : r.weight),
      0
    ),
  };
}

// Lifecycle comparison clock: launch day 1, not announcement or calendar quarter.
export const LIFECYCLE_QUARTERS = [1, 2, 3, 4] as const;
export type LifecycleQuarter = (typeof LIFECYCLE_QUARTERS)[number];

const MS_DAY = 86_400_000;
export function validReviewDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return (
    Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value
  );
}

export function lifecycleWindow(
  launchDay: string,
  quarter: LifecycleQuarter,
  asOf: string
) {
  if (
    !validReviewDate(launchDay) ||
    !validReviewDate(asOf) ||
    !LIFECYCLE_QUARTERS.includes(quarter)
  )
    return null;
  const start =
    Date.parse(launchDay + "T00:00:00Z") + (quarter - 1) * 90 * MS_DAY;
  const end = start + 89 * MS_DAY;
  const current = Date.parse(asOf + "T00:00:00Z");
  return {
    start: new Date(start).toISOString().slice(0, 10),
    end: new Date(end).toISOString().slice(0, 10),
    elapsedDays: Math.max(
      0,
      Math.min(90, Math.floor((current - start) / MS_DAY) + 1)
    ),
    complete: current >= end,
  };
}

export type MarketMetric =
  "unit-sell-through" | "shipment-units" | "sell-through-share-percent";
export interface LifecycleObservation {
  modelId: string;
  market: ReviewMarket;
  // Local commercial availability date, with separate documented launch evidence.
  launchDay: string;
  launchEvidenceId: string;
  quarter: LifecycleQuarter;
  windowStart: string;
  windowEnd: string;
  metric: MarketMetric;
  value: number | null;
  // A common method/scope ID covers provider, channel universe and denominator definition.
  comparabilityKey: string;
  evidenceId: string;
  publicationApproved: boolean;
}

/** Only complete, exact, independently approved windows with common metric/scope. */
export function lifecycleChange(
  earlier: LifecycleObservation,
  later: LifecycleObservation,
  asOf: string
) {
  const hold = (reason: string) =>
    ({ value: null, unit: null, reason }) as const;
  const valid = (o: LifecycleObservation) => {
    const win = lifecycleWindow(o.launchDay, o.quarter, asOf);
    return (
      REVIEW_SCOPE.includes(o.market) &&
      o.publicationApproved === true &&
      Boolean(
        o.modelId.trim() &&
        o.evidenceId.trim() &&
        o.launchEvidenceId.trim() &&
        o.comparabilityKey.trim()
      ) &&
      win?.complete === true &&
      win.start === o.windowStart &&
      win.end === o.windowEnd &&
      finiteNumber(o.value) &&
      o.value >= 0 &&
      (o.metric === "sell-through-share-percent"
        ? o.value <= 100
        : (o.metric === "unit-sell-through" || o.metric === "shipment-units") &&
          Number.isSafeInteger(o.value))
    );
  };
  if (!valid(earlier) || !valid(later))
    return hold("Incomplete or unverified lifecycle window.");
  if (
    earlier.modelId === later.modelId ||
    earlier.launchDay >= later.launchDay ||
    earlier.market !== later.market ||
    earlier.quarter !== later.quarter ||
    earlier.metric !== later.metric ||
    earlier.comparabilityKey !== later.comparabilityKey
  ) {
    return hold(
      "Non-comparable model, market, lifecycle quarter or methodology."
    );
  }
  // Callers must additionally establish that they are the equivalent model tiers.
  // This function does not infer lineage from names or select successor models.
  const base = earlier.value!,
    current = later.value!;
  if (earlier.metric === "sell-through-share-percent") {
    return {
      value: current - base,
      unit: "percentage-points",
      reason: null,
    } as const;
  }
  if (base === 0) return hold("Zero baseline: percentage change undefined.");
  return {
    value: (current / base - 1) * 100,
    unit: "percent",
    reason: null,
  } as const;
}

// Separate People's Choice weights; not the editor's technology assessment.
// Award calculation, telemetry, consent, sample gates and tie handling are later stages.
export const PEOPLE_CHOICE_WEIGHTS = {
  ballot: 40,
  gallery: 30,
  comparison: 20,
  engagement: 10,
} as const;
export const REVIEW_POLICY = {
  evidenceStatus: "research-only",
  ballotsEnabled: false,
  awardEnabled: false,
  assessmentPublicationEnabled: false,
  // No result is official until governance and publication gates are released.
} as const;
