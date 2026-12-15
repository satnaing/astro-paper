// ONOCRA B54 — server-side Gallery feed adapter. Source modules remain authoritative.
import { devices, type Device } from "../data/devices";
import { appleRegionalData } from "../data/appleRegionalData";
import { samsungField } from "./samsungEvidenceBridge";
import {
  B44_RELEASE,
  B44_LAST_CHECKED,
  b44Today,
  b44TrackFor,
  getB44PriceRows,
  getB44ConfigurationRows,
  getB44StorageOptions,
  isB44PriceFresh,
  type B44PriceRow,
} from "./b44Pricing";
import { b50ReviewFor } from "./independentReviewB50";
import { reviewsForModel } from "./qualitativePhoneVerdict";
import { b51ReviewTopics } from "./qualitativePhoneVerdictB51";
import ledger from "../data/phones/phoneBenchmarkEvidenceB53.json";
import {
  B53_METHODS,
  b53Validate,
  b53Index,
  b53For,
} from "./phoneBenchmarkEvidenceB53";
import {
  B54_SCHEMA,
  B54_BRANDS,
  B54_MARKETS,
  B54_CURRENCIES,
  b54Catalogue,
  b54Day,
  b54Https,
  b54ImageCandidate,
  b54PriceProjection,
  b54PriceIsUsable,
  type B54Price,
  type B54Market,
} from "./phoneGalleryFeedB54";
const domains: Record<string, string[]> = {
  Apple: ["apple.com"],
  Samsung: ["samsung.com"],
  Google: ["google.com"],
  Motorola: ["motorola.com", "motorolanews.com"],
  Nothing: ["nothing.tech", "nothing.community"],
  Xiaomi: ["mi.com", "xiaomi.com"],
};
const fields = [
  "chipset",
  "display",
  "refresh",
  "ram",
  "storage",
  "cameras",
  "battery",
  "charging",
  "network",
  "software",
  "support",
  "security",
  "connectivity",
  "ipRating",
  "brightness",
  "zoom",
  "dimensions",
] as const;
function manufacturerURL(v: unknown, brand: string) {
  const url = b54Https(v);
  if (!url) return null;
  const host = new URL(url).hostname;
  return domains[brand]?.some(d => host === d || host.endsWith("." + d))
    ? url
    : null;
}
const validValue = (x: unknown): x is string =>
  typeof x === "string" &&
  !!x.trim() &&
  !/^(not verified|not documented|unknown|n\/a|unavailable|—)$/i.test(x.trim());
function spec(d: Device, market: B54Market, key: string, day: string) {
  const descriptive = (
    value: unknown,
    source: unknown,
    scope: unknown,
    checkedAt: unknown
  ) => {
    const url = manufacturerURL(source, d.brand);
    if (
      !validValue(value) ||
      !url ||
      (checkedAt !== undefined &&
        checkedAt !== null &&
        (!b54Day(checkedAt) || checkedAt > day))
    )
      return null;
    return {
      value,
      sourceUrl: url,
      scope:
        typeof scope === "string" && scope.trim()
          ? scope
          : "Manufacturer description; check local configuration",
      checkedAt: b54Day(checkedAt) ? checkedAt : null,
      localSkuConfirmed: false,
      scoreApproved: false,
    };
  };
  if (d.brand === "Samsung") {
    const r = samsungField(d.id, key, market) ?? samsungField(d.id, key);
    return r ? descriptive(r.value, r.source, r.scope, undefined) : null;
  }
  if (d.brand === "Apple") {
    const a = appleRegionalData[d.id],
      local = a?.regions?.[market];
    for (const e of [
      (local?.specifications as Record<string, any> | undefined)?.[key],
      key === "network" ? local?.network : undefined,
      (a?.common as Record<string, any> | undefined)?.[key],
    ]) {
      if (e?.publicationApproved !== true) continue;
      const x = descriptive(e.value, e.source, e.scope, e.checkedAt);
      if (x) return x;
    }
  }
  for (const r of [
    (
      d.regionalSpecs?.[market] as
        Record<string, Device["specs"]["ram"]> | undefined
    )?.[key],
    (d.specs as Record<string, Device["specs"]["ram"]>)[key],
  ]) {
    if (
      r?.publicationApproved !== true ||
      r.kind !== "manufacturer" ||
      r.researchOnly
    )
      continue;
    const x = descriptive(r.value, r.source, r.sourceScope, r.checkedAt);
    if (x) return x;
  }
  return null;
}
function priceRows(
  rows: readonly B44PriceRow[],
  market: B54Market,
  d: Device,
  day: string,
  purchase: boolean
): B54Price[] {
  return rows
    .filter(r => isB44PriceFresh(r, day))
    .flatMap(r => {
      const raw = r as unknown as Record<string, unknown>;
      if (raw.modelId !== undefined && raw.modelId !== d.id)
        throw new Error("B44 model identity mismatch: " + d.id);
      const row = b54PriceProjection(raw, market, d.year, day, purchase);
      if (!row)
        throw new Error(
          "B54 fresh B44 reference failed feed validation: " +
            d.id +
            " / " +
            market +
            " / " +
            r.kind
        );
      if (purchase && !row.purchaseUrl) return [];
      return [row];
    });
}
function independent(d: Device, market: B54Market, day: string) {
  const newer = b50ReviewFor(d);
  if (
    newer &&
    newer.reviewDateCheckedOn <= day &&
    newer.findingCheckedOn <= day
  ) {
    const topics = b51ReviewTopics(newer);
    return [
      {
        publisher: newer.publisher,
        sourceUrl: newer.sourceUrl,
        date: newer.reviewDate,
        dateType: newer.reviewDateType,
        checkedOn: newer.findingCheckedOn,
        scope: "Reviewed variant; not a regional SKU guarantee",
        positive: [
          {
            en: newer.positive,
            de: newer.positiveDe,
            priorities: topics.positive,
          },
        ],
        limitations: [
          {
            en: newer.limitation,
            de: newer.limitationDe,
            priorities: topics.limitation,
          },
        ],
        scoreApproved: false,
      },
    ];
  }
  if (d.brand !== "Apple" && d.brand !== "Samsung") return [];
  return reviewsForModel(d.id, market)
    .filter(
      r =>
        b54Day(r.publishedOn) &&
        b54Day(r.checkedOn) &&
        r.publishedOn <= r.checkedOn &&
        r.checkedOn <= day &&
        !!b54Https(r.articleUrl)
    )
    .map(r => ({
      publisher: r.publisher,
      sourceUrl: r.articleUrl,
      date: r.publishedOn,
      dateType: "published",
      checkedOn: r.checkedOn,
      scope: "Reviewed variant; not a regional SKU guarantee",
      positive: r.findings
        .filter(f => f.direction === "positive")
        .map(f => ({
          en: f.finding,
          de: (f as { findingDe?: string }).findingDe ?? null,
          priorities: f.priorities ?? [],
        })),
      limitations: r.findings
        .filter(f => f.direction === "negative" || f.direction === "mixed")
        .map(f => ({
          en: f.finding,
          de: (f as { findingDe?: string }).findingDe ?? null,
          priorities: f.priorities ?? [],
        })),
      scoreApproved: false,
    }));
}
export function buildPhoneGalleryFeedB54(day = b44Today()) {
  if (!b54Day(day)) throw new Error("Invalid B54 as-of date");
  if (!b53Validate(ledger) || ledger.checkedOn > day)
    throw new Error("B53 evidence ledger invalid or future-dated");
  const catalogue = b54Catalogue(devices, day),
    index = b53Index(ledger);
  for (const item of ledger.models) {
    const d = catalogue.find(x => x.id === item.modelId);
    if (!d || d.brand !== item.brand)
      throw new Error("B53 identity mismatch: " + item.modelId);
  }
  const models = catalogue.map(d => {
    const measured = b53For(index, d);
    const track = b44TrackFor(d.year, day);
    const regions = Object.fromEntries(
      B54_MARKETS.map(market => {
        const selection = {
          modelId: d.id,
          brand: d.brand,
          releaseYear: d.year,
          market,
        };
        const references = priceRows(
          getB44PriceRows(selection, day),
          market,
          d,
          day,
          false
        );
        const purchaseCandidates = priceRows(
          getB44ConfigurationRows(selection, day),
          market,
          d,
          day,
          true
        );
        // The fresh gate can legitimately leave a region with no price. No fallback price is invented.
        const storageOptions = getB44StorageOptions(selection, day);
        return [
          market,
          {
            currency: B54_CURRENCIES[market],
            specifications: Object.fromEntries(
              fields.map(key => [key, spec(d, market, key, day)])
            ),
            storageOptionsGB: [...new Set(storageOptions)]
              .filter(n => Number.isInteger(n) && n > 0)
              .sort((a, b) => a - b),
            priceReferences: references,
            purchaseCandidates,
            independentReviews: independent(d, market, day),
          },
        ];
      })
    );
    return {
      id: d.id,
      brand: d.brand,
      name: d.name,
      year: d.year,
      family: d.family ?? null,
      identitySource: manufacturerURL(d.identitySource, d.brand),
      conditionTrack: track,
      regions,
      images: {
        status: "pending-gal-alignment",
        catalogueCandidate: b54ImageCandidate(d.image, d.brand),
        approvedPaths: [] as string[],
      },
      measurements: measured
        ? {
            publisher: ledger.sourcePublisher,
            checkedOn: ledger.checkedOn,
            scope: ledger.scope,
            scoreApproved: false,
            testedCatalogueName: measured.catalogueName,
            observations: measured.measurements,
          }
        : null,
      scoring: {
        gl: null,
        vm: null,
        overall: null,
        status: "not-provided-by-gallery-feed",
      },
    };
  });
  // No page markup, scores, raw private datasets, or separate persisted price copy.
  return {
    schema: B54_SCHEMA,
    asOf: day,
    sourceReleases: {
      price: B44_RELEASE,
      priceLastChecked: B44_LAST_CHECKED,
      reviews: "B50/B51",
      measurements: "B53",
    },
    brands: B54_BRANDS,
    markets: B54_MARKETS,
    measurementMethods: B53_METHODS,
    policy: {
      prices:
        "Conditional dated references; recheck at use time. Overseas estimates are comparison-only.",
      images: "GAL alignment pending; candidate paths are not approved images.",
      scores: "Separate B52 evidence gates; null is not zero.",
      reviews:
        "Attributed independent observations only; local SKU not guaranteed.",
    },
    models,
  };
}
export { b54PriceIsUsable };
export type PhoneGalleryFeedB54 = ReturnType<typeof buildPhoneGalleryFeedB54>;
