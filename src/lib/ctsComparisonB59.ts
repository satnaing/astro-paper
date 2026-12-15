// ONOCRA B59: server-side, descriptive-only projection of CTS evidence.
import {
  getCriticalSpecsCTS,
  auditCriticalSpecsCTS,
  type CTSMarket,
} from "./criticalSpecsCTS";
const markets: CTSMarket[] = ["US", "UK", "DE"];
const variants = new Set(["chipset", "ram", "storage", "network", "sim"]);
const measured = new Set([
  "cpuTest",
  "gpuTest",
  "sustained",
  "cameraTest",
  "videoTest",
  "enduranceTest",
  "fullChargeTest",
]);
const domains: Record<string, string[]> = {
  Apple: ["apple.com"],
  Samsung: ["samsung.com"],
  Google: ["google.com"],
  Xiaomi: ["mi.com", "xiaomi.com"],
  Motorola: ["motorola.com", "motorolanews.com"],
  Nothing: ["nothing.tech"],
};
export type CTSReference = {
  value: string;
  source: string;
  scope: string;
  note: string;
  checkedAt: string;
  researchOnly: true;
  ctsCandidate: true;
  publicationApproved: false;
  scoreApproved: false;
};
const str = (v: unknown): string =>
  typeof v === "string" || typeof v === "number" ? String(v).trim() : "";
function sourceURL(v: unknown, brand: string): string {
  try {
    const u = new URL(str(v));
    return u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      !u.port &&
      (domains[brand] || []).some(
        x => u.hostname === x || u.hostname.endsWith("." + x)
      )
      ? u.href
      : "";
  } catch {
    return "";
  }
}
function cleanValue(v: unknown, key: string): string {
  const value = Array.isArray(v)
    ? v
        .map(x =>
          typeof x === "number" && (key === "ram" || key === "storage")
            ? x + " GB"
            : str(x)
        )
        .filter(Boolean)
        .join(" / ")
    : typeof v === "number" && key === "battery"
      ? v + " mAh"
      : str(v);
  return value &&
    !/^(unknown|not verified|not documented|n\/a|not disclosed|not located|not established|research pending|not recorded|unverified|unavailable|missing|pending|—)(?:$|[ .:;])/i.test(
      value
    )
    ? value
    : "";
}
function reference(
  key: string,
  e: any,
  brand: string,
  market: CTSMarket,
  existing: boolean
): CTSReference | null {
  if (measured.has(key)) return null;
  const raw = e.raw || {},
    value = cleanValue(e.value, key);
  const source = sourceURL(
    existing ? e.source : raw.source || raw["Source URL"],
    brand
  );
  const kind = str(
    raw.kind ||
      raw.evidenceKind ||
      raw["Evidence kind"] ||
      raw["Source scope"] ||
      raw.Scope
  );
  const status = str(raw.status || raw.originalStatus);
  if (
    !source ||
    !value ||
    /conflict|exception|not located|not verified|undisclosed|unclassified/i.test(
      status
    )
  )
    return null;
  if (
    !existing &&
    (!/manufacturer/i.test(kind) ||
      /independent|secondary|mixed|partial|unclassified/i.test(kind))
  )
    return null;
  if (variants.has(key)) {
    if (existing && e.applicability !== "local-source") return null;
    if (
      !existing &&
      (e.applicability !== "candidate-target-match" ||
        (e.market && e.market !== market))
    )
      return null;
  }
  return {
    value,
    source,
    scope:
      str(
        existing
          ? e.scope
          : raw.sourceScope || raw["Source scope"] || raw.Scope || e.market
      ) || "Source-market reference",
    note: str(raw.limit || raw.Limit || raw.note),
    checkedAt: str(raw.checkedAt || raw.Checked || raw["Checked"]),
    researchOnly: true,
    ctsCandidate: true,
    publicationApproved: false,
    scoreApproved: false,
  };
}
export function buildCTSComparisonIndex(ids: readonly string[]) {
  const audit = auditCriticalSpecsCTS();
  if (
    audit.liveModels !== 147 ||
    audit.candidateModels !== 147 ||
    audit.missingCandidates.length ||
    audit.orphanCandidates.length ||
    audit.duplicateLiveIds ||
    audit.approvedNewScores
  )
    throw new Error("B59 CTS inventory mismatch " + JSON.stringify(audit));
  const output: Record<
    string,
    Record<string, Record<string, CTSReference[]>>
  > = {};
  for (const id of new Set(ids)) {
    for (const market of markets) {
      const result = getCriticalSpecsCTS(id, market);
      if (!result) continue;
      const fields: Record<string, CTSReference[]> = {};
      for (const group of result.groups)
        for (const f of group.fields) {
          const key = String(f.field);
          // Prefer the same-market source-linked baseline. Otherwise retain distinct
          // candidate values as references; do not choose a winner between conflicts.
          const existing = (f.existing || [])
            .map((e: any) => reference(key, e, result.brand, market, true))
            .filter(Boolean) as CTSReference[];
          const candidates = (f.candidates || [])
            .map((e: any) => reference(key, e, result.brand, market, false))
            .filter(Boolean) as CTSReference[];
          const unique = new Map<string, CTSReference>();
          for (const e of existing.length ? existing : candidates) {
            const k = e.value.toLowerCase().replace(/\s+/g, " ");
            if (!unique.has(k)) unique.set(k, e);
          }
          if (unique.size) fields[key] = [...unique.values()];
        }
      (output[id] ??= {})[market] = fields;
    }
  }
  if (
    Object.keys(output).length !== 147 ||
    Object.values(output).some(x => Object.keys(x).length !== 3)
  )
    throw new Error("B59 missing regional CTS records");
  return output;
}
