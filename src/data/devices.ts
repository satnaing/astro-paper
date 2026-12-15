import { activatePhoneCatalogueB48 } from "../lib/phoneCatalogueB48";
// ONOCRA model catalogue (BP-03 data + BP-04 specimen).
// Every factual field carries a source and a verification status.
// Unknown stays unknown: no prices are invented, and priority ratings that
// have not been researched are simply left out (treated as "unverified").

import type { FitLevel, PriorityId, RegionId } from "../lib/reviewFlow";

export type Verification =
  "manufacturer" | "independent" | "editorial" | "unverified";
export type LeapStatus = "improved" | "unchanged" | "regressed" | "unverified";

export interface Spec {
  value: string;
  numeric?: number; // for charts
  source: string;
  kind: Verification;
  publicationApproved?: boolean;
  checkedAt?: string;
  researchOnly?: boolean;
  sourceScope?: string;
  sourceNote?: string;
}

export interface Device {
  id: string;
  brand: string;
  family: string; // generations are compared within a family only
  name: string;
  category: "phones" | "tablets" | "wearables";
  image?: string;
  catalogueRole?: string;
  identitySource?: string;
  year: number;
  generation: number; // order inside the family
  summary: string; // "ONOCRA at a glance"
  specs: {
    display: Spec;
    battery: Spec;
    cameras: Spec;
    refresh: Spec;
    ram: Spec;
    storage: Spec;
    charging: Spec;
  };
  fit: Partial<Record<PriorityId, FitLevel>>; // editorial, only where researched
  strengths: string[];
  tradeoffs: string[];
  // Verified regional prices only: exact configuration, seller and date.
  prices: Partial<
    Record<
      RegionId,
      {
        amount: number;
        config: string;
        seller: string;
        asOf: string;
        storage?: string;
        currency?: string;
        channel?: string;
        condition?: string;
        source?: string;
        confidence?: "high" | "medium" | "low";
        publicationApproved?: boolean;
        market?: RegionId;
        sku?: string;
        unlocked?: boolean;
        inStock?: boolean;
      }
    >
  >;
  // Complete regional offers and market-variant info (not all usable in VM).
  regionalOffers?: Partial<
    Record<
      RegionId,
      {
        value: string;
        storage: string;
        channel: string;
        currency: string;
        checkedAt: string;
        source: string;
        confidence: string;
        condition?: string;
      }[]
    >
  >;
  regionalVariants?: Partial<
    Record<
      RegionId,
      {
        modelNumber?: string;
        sim?: string;
        availability?: string;
        network?: string;
      }
    >
  >;
  regionalSpecs?: Partial<Record<RegionId, Device["specs"]>>;
  status: "specimen" | "reviewed";
}

export interface LeapRow {
  feature: string;
  status: LeapStatus;
  headline: string;
  detail: string;
  evidence: string; // who says so
  kind: Verification;
  publicationApproved?: boolean;
  checkedAt?: string;
  confidence: "low" | "medium" | "high";
  asOf: string;
}

export interface LeapSet {
  family: string;
  familyLabel: string;
  from: string; // device id
  to: string; // device id
  verdict: string; // plain-language ownership advice
  rows: LeapRow[];
}

// Do not publish pre-V19 specimen improvement judgements.
export const leaps: LeapSet[] = [];
export const sourcesNote =
  "Apple manufacturer descriptions and Samsung V19 source-market research references; exact local SKU, independent tests and comparable current retail prices remain pending. No numeric rating is approved.";

// ---------------------------------------------------------------------------
// Unified catalogue bridge: Apple gallery evidence -> Steps 4 and 5.
// The old phones81.master.json import is intentionally removed: the file is
// absent in the build log, and the direct static import caused TS2307.
// A legacy master catalogue can still be used *if present* via Vite's optional
// eager glob. Other brands' records stay separate from the 20 Apple records.
// ---------------------------------------------------------------------------
import { applePhones } from "./applePhones";
import { samsungDevices } from "./samsungCatalogue";
import { appleRegionalData, type Evidence } from "./appleRegionalData";

const unknownSpec = (): Spec => ({
  value: "Not verified",
  source: "Evidence not yet available",
  kind: "unverified",
});
const readSpec = (e: Evidence | undefined): Spec => {
  if (
    !e?.value ||
    e.publicationApproved !== true ||
    !/^https:\/\//i.test(e.source ?? "")
  )
    return unknownSpec();
  try {
    const u = new URL(e.source);
    if (
      u.protocol !== "https:" ||
      !(u.hostname === "apple.com" || u.hostname.endsWith(".apple.com"))
    )
      return unknownSpec();
  } catch {
    return unknownSpec();
  }
  return {
    value: e.value,
    source: e.source,
    kind: "manufacturer",
    publicationApproved: true,
    checkedAt: e.checkedAt,
  };
};
const commonOrLocal = (
  slug: string,
  region: "US" | "UK" | "DE" | undefined,
  key: string
): Spec => {
  const record = appleRegionalData[slug];
  const local = (
    region ? record?.regions?.[region]?.specifications : undefined
  ) as Record<string, Evidence> | undefined;
  const common = record?.common as Record<string, Evidence> | undefined;
  return readSpec(local?.[key] ?? common?.[key]);
};
// All Apple descriptions come from checked explicit fields. No numbers are
// inferred from loosely matched text and no US-only fields are reused globally.
const appleSpecSet = (
  slug: string,
  region?: "US" | "UK" | "DE"
): Device["specs"] => ({
  display: commonOrLocal(slug, region, "display"),
  battery: commonOrLocal(slug, region, "battery"),
  cameras: commonOrLocal(slug, region, "cameras"),
  refresh: commonOrLocal(slug, region, "refresh"),
  ram: commonOrLocal(slug, region, "ram"),
  storage: commonOrLocal(slug, region, "storage"),
  charging: commonOrLocal(slug, region, "charging"),
});
const regionIds = ["US", "UK", "DE"] as const;
const appleDevices: Device[] = applePhones.map(phone => {
  const record = appleRegionalData[phone.slug];
  const regOffers = {} as NonNullable<Device["regionalOffers"]>;
  const regVariants = {} as NonNullable<Device["regionalVariants"]>;
  const prices: Device["prices"] = {};
  const regionalSpecs: NonNullable<Device["regionalSpecs"]> = {};
  for (const region of regionIds) {
    const r = record?.regions?.[region];
    regionalSpecs[region] = appleSpecSet(phone.slug, region);
    // V11: no commercial values approved. The evidence ledger stays outside the public build.
    if (r)
      regVariants[region] = {
        modelNumber: r.modelNumber?.value,
        sim: r.sim?.value,
        availability: r.availability?.value,
        network: r.network?.value,
      };
  }
  const familyName = phone.family.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return {
    id: phone.slug,
    brand: "Apple",
    name: phone.name,
    category: "phones",
    year: phone.year,
    family: `apple-iphone-${familyName}`,
    generation: phone.year,
    image: phone.image,
    identitySource:
      phone.slug === "iphone-duo"
        ? "https://www.apple.com/de/shop/buy-iphone/iphone-duo"
        : undefined,
    summary:
      phone.family === "Duo"
        ? "New manufacturer-listed identity; German storage options checked. Other specifications, image and local model code pending."
        : phone.family === "Air"
          ? "First-generation iPhone Air; no automatic predecessor. Manufacturer specifications only."
          : "Source-checked manufacturer descriptions; no rating approved. German prices evaluated separately.",
    specs: appleSpecSet(phone.slug),
    fit: {},
    strengths: [],
    tradeoffs: [],
    prices,
    regionalOffers: regOffers,
    regionalVariants: regVariants,
    regionalSpecs,
    status: "specimen",
  } as Device;
});

// Non-Apple catalogue preservation. The glob accepts a missing file without
// breaking the build. If the JSON is added later, non-Apple rows load again.
// Samsung research specimens are replaced by the separate V19 catalogue.
const legacyFiles = import.meta.glob("./phones81.master.json", {
  eager: true,
  import: "default",
}) as Record<string, any>;
const legacyRows: unknown = Object.values(legacyFiles)[0] ?? [];
const field = (specs: any, ...names: string[]): Spec => {
  for (const name of names) {
    const item = specs?.[name];
    if (
      item?.verified === true &&
      typeof item?.sourceUrl === "string" &&
      /^https:\/\//.test(item.sourceUrl) &&
      item.value != null
    )
      return {
        value: String(item.value),
        source: item.sourceUrl,
        kind: "manufacturer",
      };
  }
  return unknownSpec();
};
const yearOf = (row: any) => {
  if (Number.isInteger(row.year) && row.year >= 2000 && row.year <= 2035)
    return row.year;
  const n = String(row.name ?? "");
  const iphone = n.match(/iPhone\s+(\d+)/i);
  if (iphone) return 2007 + Number(iphone[1]);
  const galaxy = n.match(/Galaxy\s+S(\d+)/i);
  if (galaxy) return 2000 + Number(galaxy[1]);
  const pixel = n.match(/Pixel\s+(\d+)/i);
  if (pixel) return 2015 + Number(pixel[1]);
  return 0;
};
const legacyDevices: Device[] = Array.isArray(legacyRows)
  ? legacyRows
      .filter(
        (r: any) =>
          r && r.brand && r.name && r.brand !== "Apple" && r.brand !== "Samsung"
      )
      .map((r: any) => {
        const brand = String(r.brand),
          name = String(r.name),
          ms = r.manufacturerSpecs ?? {},
          year = yearOf(r);
        const id = String(r.id ?? "");
        return {
          id,
          brand,
          name,
          category: "phones" as const,
          year,
          generation: year,
          family: String(
            r.family ||
              `${brand.toLowerCase()}-${name
                .toLowerCase()
                .replace(/\d+/g, "")
                .replace(/[^a-z]+/g, "-")}`
          ),
          summary:
            "Source-attributed catalogue record. Prices and independent evidence may be incomplete.",
          specs: {
            display: field(ms, "display", "screen"),
            battery: field(ms, "batteryCapacity", "batteryMah", "battery"),
            cameras: field(ms, "mainCamera", "rearCameras", "cameras"),
            refresh: field(ms, "refreshRate"),
            ram: field(ms, "ramGb", "ram"),
            storage: field(ms, "storageGb", "storage"),
            charging: field(ms, "chargingW", "wiredCharging", "charging"),
          },
          fit: {},
          strengths: [],
          tradeoffs: [],
          prices: {},
          status: "specimen" as const,
        };
      })
      .filter((r: Device) => r.id)
  : [];
// Keep non-target brands from the original optional JSON. Never re-add legacy Samsung forecasts or duplicate Samsung IDs.
export const devices: Device[] = [
  ...appleDevices,
  ...samsungDevices,
  ...legacyDevices,
];

// ONOCRA_PHONE_B48_ACTIVE
{
  const active = activatePhoneCatalogueB48(devices);
  devices.splice(0, devices.length, ...active);
}
