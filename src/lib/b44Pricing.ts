// B48: REPLACE src/lib/b44Pricing.ts; B44 and extension feeds share one gate.
// Shared reference-price gate for the Phones Gallery and Step 5 Value Matrix.
// B44_GALLERY_PRICE_FEED.json is the single price feed; no parallel price snapshot.
// The source registry supplies provider identity/policy, not alternative prices.
import feedJson from "../data/B44_GALLERY_PRICE_FEED.json";
import extensionJson from "../data/phones/otherPhonePricingB45.json";
import registryJson from "../data/ONOCRA_B39_Source_Registry.json";
import { resolvePhoneId } from "../data/phoneSelectionV19";

export const B44_MARKETS = [
  { id: "US", label: "United States", currency: "USD" },
  { id: "UK", label: "United Kingdom", currency: "GBP" },
  { id: "DE", label: "Germany", currency: "EUR" },
] as const;
export type B44Market = (typeof B44_MARKETS)[number]["id"];
export type B44Track = "new" | "refurbished";
export type B44Kind =
  "manufacturer-new" | "local-single-source" | "overseas-converted";
export type B44PriceRow = {
  modelId: string;
  brand: string;
  releaseYear: number;
  market: B44Market;
  track: B44Track;
  kind: B44Kind;
  storageGB: number;
  ramGB?: number;
  amount: number;
  currency: string;
  observedOn: string;
  checkedOn: string;
  validThrough: string;
  sourceUrl: string;
  purchaseUrl?: string;
  seller: string;
  sourceMarket: B44Market;
  taxBasis: string;
  grade?: string;
  battery?: string;
  warranty?: string;
  modelCode?: string;
  policyUrl?: string;
  note: string;
  originalAmount?: number;
  originalCurrency?: string;
  fxDate?: string;
  fxSource?: string;
  conditional: true;
};
type FeedConfiguration = {
  storageGB: number;
  ramGB?: number;
  amount: number;
  currency: string;
  referenceType: B44Kind;
  sourceUrl: string;
  purchaseUrl: string | null;
  checkedOn: string;
  validThrough: string;
  priceComparisonConditional: boolean;
  localPriceVerified: boolean;
  checkoutConfirmed: boolean;
  availabilityConfirmed: boolean;
  sourceMarket: B44Market;
  sourcePrice: number;
  sourceCurrency?: string;
  grade?: string;
  battery?: string;
  warranty?: string;
  sourceRegionalModelCode?: string;
  sourceSnapshotDate?: string;
  taxBasis?: string;
  seller?: string;
  evidenceType?: string;
  sourceNote?: string;
  mandatoryServiceFee?: number;
  shipping?: number;
  disclaimer?: string;
  fx?: {
    provider: string;
    rateDate: string;
    checkedOn: string;
    unitsPerEUR: Record<string, string | number>;
    source: string;
  } | null;
};
type FeedEntry = {
  modelId: string;
  brand: string;
  releaseYear: number;
  region: B44Market;
  currency: string;
  priceTrack: B44Track;
  priceStatus: string;
  configurations: FeedConfiguration[];
  manufacturerPublishedStorageGB: number[];
  comparisonEnabled: boolean;
  priceVerdictConditional: boolean;
  buyLinkRequiresValidLocalConfiguration: boolean;
};
type Provider = {
  region: B44Market;
  name: string;
  queryDomain: string;
  policyUrls: string[];
};

const feed = [...feedJson, ...extensionJson] as unknown as FeedEntry[];
const legacyBrands = ["Apple", "Samsung"];
const extensionBrands = ["Google", "Xiaomi", "Motorola", "Nothing"];
const extensionIds = new Set(
  (extensionJson as unknown as FeedEntry[]).map(f => f.modelId)
);
const canonical = (id: string) =>
  extensionIds.has(id) ? id : resolvePhoneId(id);
const registry = registryJson as unknown as {
  priceSourceDirectory?: Provider[];
};
const providers = Array.isArray(registry.priceSourceDirectory)
  ? registry.priceSourceDirectory
  : [];
const DAY = 86400000;
const validMarket = (value: unknown): value is B44Market =>
  B44_MARKETS.some(m => m.id === value);
const currencyFor = (market: B44Market) =>
  B44_MARKETS.find(m => m.id === market)?.currency;
export const b44Today = () => new Date().toISOString().slice(0, 10);
export const b44TrackFor = (year: number, day = b44Today()): B44Track =>
  year >= Number(day.slice(0, 4)) - 1 ? "new" : "refurbished";
function dateMs(s: unknown): number {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return NaN;
  const ms = Date.parse(s + "T00:00:00Z");
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === s
    ? ms
    : NaN;
}
function safeUrl(s: unknown): URL | undefined {
  if (typeof s !== "string") return undefined;
  try {
    const url = new URL(s);
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !url.port
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}
const onDomain = (url: URL, domain: string) =>
  !!domain && (url.hostname === domain || url.hostname.endsWith("." + domain));
const goodStorage = (n: unknown): n is number =>
  typeof n === "number" && Number.isInteger(n) && n > 0;
const positive = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n > 0;
const nonnegative = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= 0;
const text = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;
function localManufacturer(url: URL, brand: string, region: B44Market) {
  if (brand === "Apple")
    return (
      onDomain(url, "apple.com") &&
      (region === "US"
        ? /^\/shop\//.test(url.pathname)
        : url.pathname.startsWith("/" + region.toLowerCase() + "/"))
    );
  if (brand === "Samsung")
    return (
      onDomain(url, "samsung.com") &&
      url.pathname.startsWith("/" + region.toLowerCase() + "/")
    );
  if (brand === "Google")
    return (
      url.hostname === "store.google.com" &&
      url.pathname.startsWith(
        "/" + (region === "UK" ? "gb" : region.toLowerCase()) + "/"
      )
    );
  if (brand === "Xiaomi")
    return (
      onDomain(url, "mi.com") &&
      region !== "US" &&
      url.pathname.startsWith("/" + region.toLowerCase() + "/")
    );
  if (brand === "Motorola")
    return (
      onDomain(url, "motorola.com") &&
      url.pathname.startsWith("/" + region.toLowerCase() + "/")
    );
  if (brand === "Nothing")
    return (
      url.hostname ===
      { US: "us.nothing.tech", UK: "nothing.tech", DE: "de.nothing.tech" }[
        region
      ]
    );
  return false;
}
function manufacturerBuy(url: URL, brand: string, region: B44Market) {
  if (!localManufacturer(url, brand, region)) return false;
  // A comparison page or generic catalogue is not a direct buying destination.
  if (brand === "Apple")
    return /\/shop\/buy-iphone\/[^/]+(?:\/|$)/i.test(url.pathname);
  if (brand === "Samsung")
    return /\/smartphones\/[^/]+\/buy(?:\/|$)/i.test(url.pathname);
  if (brand === "Google")
    return /\/config\/pixel_[^/]+(?:\/|$)/i.test(url.pathname);
  if (brand === "Xiaomi") return /\/buy(?:\/|$)/i.test(url.pathname);
  if (brand === "Motorola") return /\/p\/phones\//i.test(url.pathname);
  if (brand === "Nothing")
    return /\/products\/phone-[^/]+$/i.test(url.pathname);
  return false;
}
function providerFor(url: URL, market: B44Market) {
  return providers.find(
    p =>
      p.region === market &&
      typeof p.queryDomain === "string" &&
      onDomain(url, p.queryDomain.toLowerCase()) &&
      Array.isArray(p.policyUrls) &&
      p.policyUrls.some(v => !!safeUrl(v))
  );
}
function observedWindow(
  observedOn: string,
  checkedOn: string,
  validThrough: string
) {
  const o = dateMs(observedOn),
    c = dateMs(checkedOn),
    e = dateMs(validThrough);
  return (
    Number.isFinite(o) &&
    Number.isFinite(c) &&
    Number.isFinite(e) &&
    o <= c &&
    c <= e &&
    e - o <= 7 * DAY
  );
}
function allowedRefurbishedEvidence(c: FeedConfiguration) {
  if (
    !text(c.grade) ||
    !/^(good|very good|excellent|pristine|mint|manufacturer certified\s*\/\s*new outer shell)$/i.test(
      c.grade.trim()
    )
  )
    return false;
  const battery = c.battery ?? "";
  const warranty = c.warranty ?? "";
  if (
    !/new battery/i.test(battery) &&
    !/\b(?:8[5-9]|9\d|100)\s*%/.test(battery)
  )
    return false;
  const months = warranty.match(/\b(\d+)\s*months?\b/i);
  return (
    !!months &&
    Number(months[1]) >= 12 &&
    text(c.sourceRegionalModelCode) &&
    text(c.taxBasis) &&
    nonnegative(c.mandatoryServiceFee) &&
    nonnegative(c.shipping)
  );
}
function normalize(
  f: FeedEntry,
  c: FeedConfiguration
): B44PriceRow | undefined {
  const modelId = canonical(f.modelId);
  if (
    !modelId ||
    ![...legacyBrands, ...extensionBrands].includes(f.brand) ||
    !Number.isInteger(f.releaseYear) ||
    !validMarket(f.region) ||
    f.currency !== currencyFor(f.region) ||
    f.priceStatus !== "dated-reference" ||
    f.comparisonEnabled !== true ||
    f.priceVerdictConditional !== true ||
    f.buyLinkRequiresValidLocalConfiguration !== true ||
    c.priceComparisonConditional !== true ||
    !goodStorage(c.storageGB) ||
    !Array.isArray(f.manufacturerPublishedStorageGB) ||
    !f.manufacturerPublishedStorageGB.includes(c.storageGB) ||
    c.currency !== f.currency ||
    !positive(c.amount) ||
    !positive(c.sourcePrice) ||
    !validMarket(c.sourceMarket)
  )
    return undefined;

  // The published storage list is an explicit gate; B44 S26 FE UK 512 GB
  // is held automatically until research reconciles the source configuration.
  const source = safeUrl(c.sourceUrl);
  if (!source) return undefined;
  const extension = extensionBrands.includes(f.brand);
  if (extension && !extensionIds.has(f.modelId)) return undefined;
  if (c.ramGB !== undefined && !goodStorage(c.ramGB)) return undefined;
  const observedOn =
    c.referenceType === "manufacturer-new" && !extension
      ? c.checkedOn
      : c.sourceSnapshotDate;
  if (!observedOn || !observedWindow(observedOn, c.checkedOn, c.validThrough))
    return undefined;
  if (
    f.releaseYear < 2000 ||
    f.releaseYear > Number(c.checkedOn.slice(0, 4)) ||
    f.priceTrack !== b44TrackFor(f.releaseYear, c.checkedOn)
  )
    return undefined;

  const purchase = safeUrl(c.purchaseUrl);
  const base: B44PriceRow = {
    modelId,
    brand: f.brand,
    releaseYear: f.releaseYear,
    market: f.region,
    track: f.priceTrack,
    kind: c.referenceType,
    storageGB: c.storageGB,
    ramGB: c.ramGB,
    amount: c.amount,
    currency: c.currency,
    observedOn,
    checkedOn: c.checkedOn,
    validThrough: c.validThrough,
    sourceUrl: source.href,
    seller: f.brand,
    sourceMarket: c.sourceMarket,
    taxBasis:
      c.taxBasis ??
      (f.region === "US"
        ? "Published US manufacturer reference; confirm applicable sales tax."
        : "Published regional manufacturer reference; confirm final taxes and costs."),
    note: "Dated conditional reference; availability, exact configuration and checkout total are not confirmed.",
    conditional: true,
  };
  if (c.referenceType === "manufacturer-new") {
    if (
      f.priceTrack !== "new" ||
      c.localPriceVerified !== true ||
      c.sourceMarket !== f.region ||
      c.amount !== c.sourcePrice ||
      !localManufacturer(source, f.brand, f.region)
    )
      return undefined;
    // Only the supplied local manufacturer buying URL is accepted.
    // Three Samsung UK compare links remain price evidence, never buy links.
    if (extension && text(c.seller)) base.seller = c.seller;
    if (extension && text(c.sourceNote)) base.note += " " + c.sourceNote;
    if (
      purchase &&
      purchase.href === source.href &&
      manufacturerBuy(purchase, f.brand, f.region) &&
      !/promotion terms|comparison/i.test(c.evidenceType ?? "") &&
      (!extension ||
        f.configurations.filter(q => q.purchaseUrl === c.purchaseUrl).length ===
          1)
    )
      base.purchaseUrl = purchase.href;
    return base;
  }
  if (
    f.priceTrack !== "refurbished" ||
    !allowedRefurbishedEvidence(c) ||
    c.sourceCurrency !== currencyFor(c.sourceMarket)
  )
    return undefined;
  const provider = providerFor(source, c.sourceMarket);
  if (!provider) return undefined;
  base.seller = provider.name;
  base.policyUrl = provider.policyUrls.map(safeUrl).find(Boolean)?.href;
  base.grade = c.grade;
  base.battery = c.battery;
  base.warranty = c.warranty;
  base.modelCode = c.sourceRegionalModelCode;
  base.originalAmount = c.sourcePrice;
  base.originalCurrency = c.sourceCurrency;
  if (c.referenceType === "local-single-source") {
    if (
      c.sourceMarket !== f.region ||
      c.localPriceVerified !== true ||
      c.amount !== c.sourcePrice ||
      c.sourceCurrency !== c.currency
    )
      return undefined;
    base.note =
      "Single local seller; indicative, not a market average. Confirm actual availability and checkout terms.";
    if (
      purchase &&
      purchase.href === source.href &&
      providerFor(purchase, f.region) === provider
    )
      base.purchaseUrl = purchase.href;
    return base;
  }
  if (c.referenceType === "overseas-converted") {
    const fx = c.fx;
    if (
      c.sourceMarket === f.region ||
      c.localPriceVerified !== false ||
      c.purchaseUrl !== null ||
      !fx ||
      fx.provider !== "European Central Bank"
    )
      return undefined;
    const fxSource = safeUrl(fx.source);
    const rate = dateMs(fx.rateDate),
      fxChecked = dateMs(fx.checkedOn),
      checked = dateMs(c.checkedOn);
    const from = Number(fx.unitsPerEUR?.[c.sourceCurrency ?? ""]);
    const to = Number(fx.unitsPerEUR?.[c.currency]);
    if (
      !fxSource ||
      !onDomain(fxSource, "ecb.europa.eu") ||
      !Number.isFinite(rate) ||
      !Number.isFinite(fxChecked) ||
      rate > fxChecked ||
      fxChecked > checked ||
      checked - rate > 7 * DAY ||
      !positive(from) ||
      !positive(to) ||
      Math.abs(c.amount - (c.sourcePrice / from) * to) > 0.00501
    )
      return undefined;
    base.fxDate = fx.rateDate;
    base.fxSource = fxSource.href;
    base.note =
      "Qualifying local price not verified. Converted overseas estimate only; local taxes, import costs, warranty and availability may differ.";
    return base; // Never assign purchaseUrl.
  }
  return undefined; // B44 contains no approved two-seller averages.
}
const entries = new Map<string, FeedEntry>();
const rowsByEntry = new Map<string, B44PriceRow[]>();
const conflicted = new Set<string>();
const keyOf = (id: string, market: B44Market) => canonical(id) + "|" + market;
let latestChecked = "";
for (const f of Array.isArray(feed) ? feed : []) {
  if (
    !f ||
    !validMarket(f.region) ||
    !canonical(f.modelId) ||
    !Array.isArray(f.configurations)
  )
    continue;
  const key = keyOf(f.modelId, f.region);
  if (entries.has(key)) {
    conflicted.add(key);
    continue;
  }
  entries.set(key, f);
  const variantKey = (c: FeedConfiguration) =>
    c.storageGB +
    "|" +
    (extensionBrands.includes(f.brand) ? (c.ramGB ?? "unknown") : "legacy");
  const counts = new Map<string, number>();
  for (const c of f.configurations)
    if (c && goodStorage(c.storageGB))
      counts.set(variantKey(c), (counts.get(variantKey(c)) ?? 0) + 1);
  const rows: B44PriceRow[] = [];
  for (const c of f.configurations) {
    if (!c || counts.get(variantKey(c)) !== 1) continue;
    const r = normalize(f, c);
    if (!r) continue;
    rows.push(r);
    if (r.checkedOn > latestChecked) latestChecked = r.checkedOn;
  }
  rowsByEntry.set(
    key,
    rows.sort((a, b) => a.storageGB - b.storageGB)
  );
}
for (const key of conflicted) {
  entries.delete(key);
  rowsByEntry.delete(key);
}
export const B44_RELEASE = "B48";
export const B44_LAST_CHECKED = latestChecked;
export type B44Selection = {
  modelId: string;
  brand: string;
  releaseYear: number;
  market: B44Market;
  storageGB: number;
  ramGB?: number;
};
type DeviceSelection = Omit<B44Selection, "storageGB" | "ramGB">;
function matchingEntry(s: DeviceSelection, day: string) {
  if (!validMarket(s.market) || !Number.isFinite(dateMs(day))) return undefined;
  const key = keyOf(s.modelId, s.market),
    f = entries.get(key);
  if (
    !f ||
    f.brand !== s.brand ||
    f.releaseYear !== s.releaseYear ||
    f.releaseYear > Number(day.slice(0, 4))
  )
    return undefined;
  return { key, f };
}
export function getB44StorageOptions(
  s: DeviceSelection,
  day = b44Today()
): number[] {
  const match = matchingEntry(s, day);
  return match && Array.isArray(match.f.manufacturerPublishedStorageGB)
    ? [
        ...new Set(match.f.manufacturerPublishedStorageGB.filter(goodStorage)),
      ].sort((a, b) => a - b)
    : [];
}
// Structurally validated records, including expired rows, for status rendering.
// Do NOT use any returned amount or purchaseUrl without a current-date check.
export function getB44ConfigurationRows(
  s: DeviceSelection,
  day = b44Today()
): B44PriceRow[] {
  const match = matchingEntry(s, day);
  if (!match || match.f.priceTrack !== b44TrackFor(s.releaseYear, day))
    return [];
  return (rowsByEntry.get(match.key) ?? []).filter(r => r.checkedOn <= day);
}
// Storage-only UI must not silently choose a RAM variant. Keep every validated
// configuration in the central feed, but withhold ambiguous storage-only results.
export function getB44PriceRows(
  s: DeviceSelection,
  day = b44Today()
): B44PriceRow[] {
  const rows = getB44ConfigurationRows(s, day);
  return rows.filter(
    r => rows.filter(q => q.storageGB === r.storageGB).length === 1
  );
}
export function isB44PriceFresh(r: B44PriceRow, day = b44Today()) {
  return (
    Number.isFinite(dateMs(day)) &&
    r.observedOn <= r.checkedOn &&
    r.checkedOn <= day &&
    day <= r.validThrough &&
    r.track === b44TrackFor(r.releaseYear, day) &&
    r.releaseYear <= Number(day.slice(0, 4))
  );
}
export type B44Assessment = {
  status: "available" | "expired" | "unverified";
  reference?: B44PriceRow;
  priceVerdictConditional: boolean;
  vmPriceEligible: boolean;
  buyUrl?: string;
};
// Safe consumption API for Step 5: no reference amount, verdict eligibility or
// purchase URL is returned for an expired, mismatched or unverified selection.
export function getB44Assessment(
  s: B44Selection,
  day = b44Today()
): B44Assessment {
  const rows = goodStorage(s.storageGB)
    ? (s.ramGB === undefined
        ? getB44PriceRows(s, day)
        : getB44ConfigurationRows(s, day)
      ).filter(
        r =>
          r.storageGB === s.storageGB &&
          (s.ramGB === undefined || r.ramGB === s.ramGB)
      )
    : [];
  const row = rows.length === 1 ? rows[0] : undefined;
  if (!row || !isB44PriceFresh(row, day))
    return {
      status: row && day > row.validThrough ? "expired" : "unverified",
      priceVerdictConditional: false,
      vmPriceEligible: false,
    };
  return {
    status: "available",
    reference: row,
    priceVerdictConditional: true,
    vmPriceEligible: true,
    buyUrl: row.kind === "overseas-converted" ? undefined : row.purchaseUrl,
  };
}
