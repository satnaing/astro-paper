import type { Device, Spec } from "../data/devices";

interface Evidence {
  value: string | number | number[] | null;
  kind: string;
  publicationApproved: boolean;
  sourceUrl: string | null;
  sourceScope: string;
  checkedAt?: string;
  note?: string;
}
export interface B45Model {
  id: string;
  brand: string;
  name: string;
  category: string;
  year: number;
  generation: number;
  family: string;
  identitySource: string;
  sourceScope: string;
  specs: Record<string, Evidence>;
}
const unknown = (): Spec => ({
  value: "Not verified",
  source: "Evidence not yet available",
  kind: "unverified",
  publicationApproved: false,
});
const keys = [
  "display",
  "battery",
  "cameras",
  "refresh",
  "ram",
  "storage",
  "charging",
  "chipset",
] as const;
const evidenceFor = (m: B45Model, key: string) =>
  m.specs[key === "chipset" ? "processor" : key];
function toSpec(e: Evidence | undefined, key: string): Spec {
  if (
    !e ||
    !e.publicationApproved ||
    e.value === null ||
    !e.sourceUrl ||
    !/^https:\/\//i.test(e.sourceUrl)
  )
    return unknown();
  const value = Array.isArray(e.value)
    ? e.value.map(n => n + " GB").join(" / ")
    : key === "battery"
      ? e.value + " mAh"
      : String(e.value);
  return {
    value,
    source: e.sourceUrl,
    kind: "manufacturer",
    publicationApproved: true,
    checkedAt: e.checkedAt,
    sourceScope: e.sourceScope,
    sourceNote:
      e.note ??
      "Manufacturer source-market specification; not a local SKU guarantee.",
  };
}
/** Only explicitly matching source-market fields can be copied into regionalSpecs. */
export function makeB45Devices(models: readonly B45Model[]): Device[] {
  return models.map(m => {
    const specs = Object.fromEntries(
      keys.map(k => [k, toSpec(evidenceFor(m, k), k)])
    ) as Device["specs"];
    const regionalSpecs: NonNullable<Device["regionalSpecs"]> = {};
    // B46: only copy evidence whose individual source market matches.
    for (const region of ["UK", "US", "DE"] as const) {
      const local = Object.fromEntries(
        keys
          .filter(
            k =>
              evidenceFor(m, k)?.publicationApproved &&
              evidenceFor(m, k)?.sourceScope === region
          )
          .map(k => [k, toSpec(evidenceFor(m, k), k)])
      );
      if (Object.keys(local).length > 0)
        regionalSpecs[region] = local as Device["specs"];
    }
    return {
      id: m.id,
      brand: m.brand,
      name: m.name,
      year: m.year,
      generation: m.generation,
      family: m.family,
      category: "phones",
      identitySource: m.identitySource,
      catalogueRole: "Source-checked research candidate",
      summary:
        "Manufacturer specifications, with source-market scope. Price and independent evidence are separate.",
      specs,
      regionalSpecs,
      regionalVariants: {},
      fit: {},
      strengths: [],
      tradeoffs: [],
      prices: {},
      status: "specimen",
    };
  });
}
function normalizedName(brand: string, name: string): string {
  const n = (s: string) =>
    s
      .toLowerCase()
      .replace(/\+/g, "plus")
      .replace(/[^a-z0-9]/g, "");
  const b = n(brand),
    v = n(name);
  return b + "|" + (v.startsWith(b) ? v.slice(b.length) : v);
}
/** Do not duplicate or overwrite legacy IDs. Return conflicts for explicit reconciliation. */
export function stageB45Catalogue(
  existing: readonly Device[],
  additions: readonly Device[]
) {
  const devices = [...existing];
  const conflicts: { b45Id: string; existingIds: string[]; reason: string }[] =
    [];
  for (const next of additions) {
    const same = devices.filter(
      d =>
        d.id === next.id ||
        (d.category === "phones" &&
          normalizedName(d.brand, d.name) ===
            normalizedName(next.brand, next.name))
    );
    if (same.length) {
      conflicts.push({
        b45Id: next.id,
        existingIds: same.map(d => d.id),
        reason:
          "Reconcile identity and preserve existing routes/assets before publishing.",
      });
      continue;
    }
    devices.push(next);
  }
  return { devices, conflicts };
}
