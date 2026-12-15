/** ONOCRA Apple V11 — source-checked descriptions, never a scoring engine. */
export type EvidenceKind =
  "manufacturer" | "independent" | "editorial" | "unverified";
export type ChangeStatus =
  "improved" | "unchanged" | "regressed" | "unverified";
export interface CheckedSpec {
  value?: string;
  numeric?: number;
  source?: string;
  kind?: EvidenceKind;
  publicationApproved?: boolean;
  checkedAt?: string;
}
export interface AppleComparable {
  id: string;
  name: string;
  brand: string;
  family?: string;
  year?: number;
  specs?: Record<string, CheckedSpec>;
}
export interface AppleGLRow {
  feature: string;
  status: ChangeStatus;
  headline: string;
  detail: string;
  evidence: string;
  kind: EvidenceKind;
  confidence: "low" | "medium" | "high";
  asOf: string;
}
export interface AppleGLSet {
  family: string;
  familyLabel: string;
  from: string;
  to: string;
  verdict: string;
  rows: AppleGLRow[];
}
function checked(
  s?: CheckedSpec
): s is CheckedSpec & { value: string; source: string } {
  if (
    s?.publicationApproved !== true ||
    s.kind !== "manufacturer" ||
    typeof s.value !== "string" ||
    !s.value.trim() ||
    typeof s.source !== "string"
  )
    return false;
  try {
    const u = new URL(s.source);
    return (
      u.protocol === "https:" &&
      (u.hostname === "apple.com" || u.hostname.endsWith(".apple.com"))
    );
  } catch {
    return false;
  }
}
const items = [
  ["Starting storage", "storage"],
  ["Memory (RAM)", "ram"],
  ["Screen refresh rate", "refresh"],
  ["Screen size", "display"],
  ["Battery information", "battery"],
  ["Camera specifications", "cameras"],
  ["Charging specifications", "charging"],
] as const;
export function buildAppleGLFromEvidence(
  older: AppleComparable | null | undefined,
  newer: AppleComparable | null | undefined
): AppleGLSet | null {
  if (
    !older ||
    !newer ||
    older.id === newer.id ||
    older.brand.toLowerCase() !== "apple" ||
    newer.brand.toLowerCase() !== "apple"
  )
    return null;
  const rows = items.map(([feature, key]): AppleGLRow => {
    const a = older.specs?.[key],
      b = newer.specs?.[key];
    if (!checked(a) || !checked(b))
      return {
        feature,
        status: "unverified",
        headline: "Comparable details pending",
        detail:
          "Both phones need approved, source-linked manufacturer descriptions.",
        evidence: "Both sides not checked",
        kind: "unverified",
        confidence: "low",
        asOf: "2026-12-04",
      };
    const same = a.value.trim().toLowerCase() === b.value.trim().toLowerCase();
    return {
      feature,
      status: same ? "unchanged" : "unverified",
      headline: same
        ? "Same recorded description"
        : "Different recorded descriptions",
      detail:
        "Previous: " +
        a.value +
        "; selected: " +
        b.value +
        ". Manufacturer descriptions do not establish a real-world quality gain or a rating.",
      evidence: "Previous: " + a.source + " | Selected: " + b.source,
      kind: "manufacturer",
      confidence: "medium",
      asOf: "2026-12-04 (descriptive review)",
    };
  });
  const n = rows.filter(x => x.kind === "manufacturer").length;
  if (!n) return null;
  const direct =
    older.family === newer.family &&
    !!older.family &&
    Number(newer.year) - Number(older.year) === 1;
  const verdict =
    (direct
      ? "Direct adjacent same-family comparison."
      : "Visitor-selected Apple technical comparison; not a direct generational leap.") +
    " " +
    n +
    " of " +
    items.length +
    " description categories have checked evidence on both phones. Independent comparable tests, validated scoring and current prices are needed for an upgrade recommendation.";
  return {
    family: newer.family || "apple-iphone",
    familyLabel: "Apple iPhone — manufacturer descriptions",
    from: older.id,
    to: newer.id,
    verdict,
    rows,
  };
}
export function appleEvidenceSynopsis(
  older: AppleComparable | null | undefined,
  newer: AppleComparable | null | undefined
): string | null {
  return buildAppleGLFromEvidence(older, newer)?.verdict ?? null;
}
