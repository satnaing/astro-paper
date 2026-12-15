/** V19 source-market descriptions. All Samsung facts here remain research references. */
import {
  samsungReferences,
  samsungPairs,
  type SamsungModelReference,
  type SamsungReference,
} from "../data/samsungReferenceData";
import type { Device, Spec, LeapSet, LeapRow } from "../data/devices";
export const samsungMarkets = ["US", "UK", "DE", "FR", "IT", "ES"] as const;
export type SamsungMarket = (typeof samsungMarkets)[number];
const byAlias = new Map<string, SamsungModelReference>();
for (const r of samsungReferences)
  for (const id of r.aliases) byAlias.set(id.toLowerCase(), r);
export function samsungReference(id: unknown) {
  return typeof id === "string"
    ? (byAlias.get(id.toLowerCase()) ?? null)
    : null;
}
export function canonicalSamsungId(id: string): string {
  return samsungReference(id)?.id ?? id;
}
export function officialSamsungSource(s: unknown): boolean {
  if (typeof s !== "string") return false;
  try {
    const u = new URL(s);
    return (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      (u.hostname === "samsung.com" || u.hostname.endsWith(".samsung.com"))
    );
  } catch {
    return false;
  }
}
const variants = new Set([
  "chipset",
  "ram",
  "storage",
  "sim",
  "network",
  "modelNumber",
]);
export function samsungField(
  id: string,
  field: string,
  market?: string
): SamsungReference | null {
  const r = samsungReference(id);
  if (!r) return null;
  if (market && !samsungMarkets.includes(market as SamsungMarket)) return null;
  const local = market ? r.regions[market]?.[field] : undefined;
  // Never fill missing market-specific configurations with another market's record.
  const candidate =
    local ?? (market && variants.has(field) ? undefined : r.common[field]);
  if (!candidate?.value || !officialSamsungSource(candidate.source))
    return null;
  return candidate;
}
const keys = [
  "display",
  "battery",
  "cameras",
  "refresh",
  "ram",
  "storage",
  "charging",
] as const;
const unknown = (): Spec => ({
  value: "Not verified",
  source: "Evidence not yet available",
  kind: "unverified",
});
export function samsungSpecSet(id: string, market?: string): Device["specs"] {
  return Object.fromEntries(
    keys.map(key => {
      const r = samsungField(id, key, market);
      return [
        key,
        r
          ? {
              value: r.value,
              source: r.source,
              kind: "manufacturer",
              checkedAt: r.checkedAt,
              publicationApproved: false,
              researchOnly: true,
              sourceScope: r.scope,
              sourceNote: r.note,
            }
          : unknown(),
      ];
    })
  ) as Device["specs"];
}
export function samsungPair(from: string, to: string) {
  const a = canonicalSamsungId(from),
    b = canonicalSamsungId(to);
  return samsungPairs.find(p => p.from === a && p.to === b) ?? null;
}
export function samsungPredecessor(id: string): string | null {
  const target = canonicalSamsungId(id);
  return samsungPairs.find(p => p.to === target && p.automatic)?.from ?? null;
}
export function samsungRelationship(from: string, to: string): string {
  const p = samsungPair(from, to);
  if (!p)
    return samsungPair(to, from)
      ? "Reverse lineage comparison; not an upgrade direction"
      : "Visitor-selected Samsung technical comparison";
  if (p.relationship === "MODEL-NUMBER GAP / REVIEW")
    return "FE model-number gap; manually selected historical comparison";
  if (p.relationship === "SAME-NAME SUCCESSOR / REDESIGNED FORM FACTOR")
    return "Documented successor; redesigned form factor";
  if (p.relationship.startsWith("DIRECT PRO SUCCESSOR"))
    return "Documented XCover Pro successor";
  return "Documented Samsung model lineage";
}
export function buildSamsungGLFromEvidence(
  older: any,
  newer: any,
  market: string
): LeapSet | null {
  if (
    !older ||
    !newer ||
    older.brand !== "Samsung" ||
    newer.brand !== "Samsung" ||
    older.id === newer.id
  )
    return null;
  const rows: LeapRow[] = keys.map(key => {
    const a = samsungField(older.id, key, market),
      b = samsungField(newer.id, key, market);
    const feature = {
      display: "Display size",
      battery: "Battery information",
      cameras: "Rear cameras",
      refresh: "Refresh rate",
      ram: "Memory (RAM)",
      storage: "Storage",
      charging: "Charging capability",
    }[key];
    const common = {
      feature,
      status: "unverified" as const,
      confidence: "low" as const,
      asOf: "2026-12-04 (research date)",
      publicationApproved: false,
    };
    if (!a || !b)
      return {
        ...common,
        headline: "Comparable reference details pending",
        detail:
          "A source-linked reference is missing for at least one model in the chosen market.",
        evidence: "Incomplete source evidence",
        kind: "unverified",
      };
    const same = a.value.trim().toLowerCase() === b.value.trim().toLowerCase();
    return {
      ...common,
      headline: same
        ? "Matching recorded descriptions; not assessed"
        : "Different recorded descriptions; not assessed",
      detail:
        "Earlier: " +
        a.value +
        " (" +
        a.scope +
        "). Selected: " +
        b.value +
        " (" +
        b.scope +
        "). No measured quality or upgrade judgement.",
      evidence: a.source + " | " + b.source,
      kind: "manufacturer",
    };
  });
  const n = rows.filter(r => r.kind === "manufacturer").length;
  if (!n) return null;
  return {
    family: newer.family,
    familyLabel: "Samsung — source-linked research references",
    from: older.id,
    to: newer.id,
    verdict:
      samsungRelationship(older.id, newer.id) +
      ". " +
      n +
      " of " +
      rows.length +
      " reference categories have source-linked descriptions for both phones. Exact local SKU, independent tests, current retail and scoring approval are pending.",
    rows,
  };
}
