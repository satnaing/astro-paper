/** CTS V2 candidate evidence resolver. Read-only; never changes Gallery prices or scores. */
import candidateJson from "../data/phones/ONOCRA_CTS_V2_Candidate.json";
import supplementB6704A from "../data/phones/ctsSupplementB6704A.json";
import supplementB6704B from "../data/phones/ctsSupplementB6704B.json";
import supplementB6704C from "../data/phones/ctsSupplementB6704C.json";
import supplementB6704D from "../data/phones/ctsSupplementB6704D.json";
import supplementB6704E from "../data/phones/ctsSupplementB6704E.json";
import supplementB6704F from "../data/phones/ctsSupplementB6704F.json";
import supplementB6704G from "../data/phones/ctsSupplementB6704G.json";
import { appleRegionalData } from "../data/appleRegionalData";
import { samsungReference } from "./samsungEvidenceBridge";
import otherJson from "../data/phones/otherPhonesB45.json";
import benchmarkJson from "../data/phones/phoneBenchmarkEvidenceB53.json";
import { devices } from "../data/devices";
export type CTSMarket = "US" | "UK" | "DE";
const candidate = candidateJson as any;
const candidates = new Map<string, any>(
  candidate.models.map((m: any) => [m.modelId, m])
);
const other = new Map<string, any>((otherJson as any[]).map(m => [m.id, m]));
const benchmarks = new Map<string, any>(
  (benchmarkJson as any).models.map((m: any) => [m.modelId, m])
);
const brands = new Set([
  "Apple",
  "Samsung",
  "Google",
  "Xiaomi",
  "Motorola",
  "Nothing",
]);
const marketSpecific = new Set([
  "chipset",
  "ram",
  "storage",
  "sim",
  "network",
  "modelNumber",
]);
const aliases: Record<string, string> = {
  processor: "chipset",
  video: "videoCapability",
};
const domains: Record<string, string[]> = {
  Apple: ["apple.com"],
  Samsung: ["samsung.com"],
  Google: ["google.com"],
  Xiaomi: ["mi.com", "xiaomi.com"],
  Motorola: ["motorola.com", "motorolanews.com"],
  Nothing: ["nothing.tech", "nothing.community"],
};
function official(source: unknown, brand: string): boolean {
  if (typeof source !== "string") return false;
  try {
    const u = new URL(source);
    return (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      (domains[brand] ?? []).some(
        d => u.hostname === d || u.hostname.endsWith("." + d)
      )
    );
  } catch {
    return false;
  }
}
function present(value: unknown): boolean {
  return (
    value !== null &&
    value !== undefined &&
    String(value).trim() !== "" &&
    !/^(unknown|not verified|n\/a)$/i.test(String(value).trim())
  );
}
/** Source-linked existing values. A common source-market value is not automatically a local SKU. */
function baseline(modelId: string, brand: string, market: CTSMarket) {
  const byField: Record<string, any[]> = {};
  function put(entries: any, scope: string, layer: string) {
    for (const [rawKey, raw] of Object.entries(entries ?? {})) {
      const e = raw as any;
      const field = aliases[rawKey] ?? rawKey;
      if (!present(e?.value) || !official(e?.source ?? e?.sourceUrl, brand))
        continue;
      const approved =
        brand === "Samsung" ? false : e.publicationApproved === true;
      const applicability =
        scope === market
          ? "local-source"
          : marketSpecific.has(field)
            ? "variant-unconfirmed"
            : "shared-source-candidate";
      (byField[field] ??= []).push({
        field,
        value: e.value,
        source: e.source ?? e.sourceUrl,
        scope,
        layer,
        applicability,
        publicationApproved: approved,
        scoreApproved: false,
        raw: e,
      });
    }
  }
  if (brand === "Apple") {
    const a = (appleRegionalData as any)[modelId];
    const local = a?.regions?.[market];
    put(local?.specifications, market, "apple-local");
    put({ sim: local?.sim, network: local?.network }, market, "apple-local");
    put(a?.common, "common", "apple-common");
  } else if (brand === "Samsung") {
    const s = samsungReference(modelId);
    put(s?.regions?.[market], market, "samsung-local");
    put(s?.common, "common", "samsung-common");
  } else {
    const o = other.get(modelId);
    for (const [key, e] of Object.entries(o?.specs ?? {}))
      put(
        { [key]: e },
        (e as any)?.sourceScope ?? o?.sourceScope ?? "unconfirmed",
        "b45"
      );
    put(o?.regionalSpecs?.[market], market, "b45-local");
  }
  return byField;
}
/** Candidate observations are exposed separately. No automatic selection, scoring or regional inference. */
export function getCriticalSpecsCTS(modelId: string, market: CTSMarket) {
  const device = devices.find(
    d => d.id === modelId && d.category === "phones" && brands.has(d.brand)
  );
  const c = candidates.get(modelId);
  if (!device || !c || !["US", "UK", "DE"].includes(market)) return null;
  const existing = baseline(modelId, device.brand, market);
  // Append source-linked research candidates without changing the historical ledger.
  const supplemental = [
    ...supplementB6704A.map(e => ({ ...e, brand: "Apple", batch: "B67.04A" })),
    ...supplementB6704B.map(e => ({
      ...e,
      brand: "Samsung",
      batch: "B67.04B",
    })),
    ...supplementB6704C.map(e => ({
      ...e,
      brand: "Samsung",
      batch: "B67.04C",
    })),
    ...supplementB6704D.map(e => ({
      ...e,
      brand: "Samsung",
      batch: "B67.04D",
    })),
    ...supplementB6704E.map(e => ({ ...e, batch: "B67.04E" })),
    ...supplementB6704F.map(e => ({ ...e, batch: "B67.04F" })),
    ...supplementB6704G.map(e => ({ ...e, batch: "B67.04G" })),
  ]
    .filter(
      e =>
        device.brand === e.brand &&
        e.modelId === modelId &&
        (e.field === "videoCapability" || e.field === "support") &&
        e.kind === "manufacturer" &&
        official(e.source, device.brand) &&
        present(e.value) &&
        e.publicationApproved === false &&
        e.scoreApproved === false
    )
    .map(e => ({
      field: e.field,
      group: e.field === "support" ? "softwareLongevity" : "photoVideo",
      value: e.value,
      market: null,
      batch: e.batch,
      publicationApproved: false,
      scoreApproved: false,
      raw: e,
    }));
  const observations = [...c.observations, ...supplemental];
  const groups = candidate.groups.map((g: any) => ({
    ...g,
    fields: g.fields.map((field: string) => ({
      field,
      existing: existing[field] ?? [],
      candidates: observations
        .filter((e: any) => e.field === field)
        .map((e: any) => ({
          ...e,
          applicability:
            e.market === market || e.raw?.targetMarkets?.includes(market)
              ? "candidate-target-match"
              : "other-or-unconfirmed-scope",
        })),
      exceptions: c.queue.filter(
        (q: any) => q.field === field && (!q.market || q.market === market)
      ),
    })),
  }));
  return {
    modelId,
    brand: device.brand,
    name: device.name,
    market,
    groups,
    independentBenchmarkEvidence: benchmarks.get(modelId) ?? null,
    galleryPublicationApproved: false,
    glScoreApproved: false,
    vmScoreApproved: false,
  };
}
export function auditCriticalSpecsCTS() {
  const active = devices.filter(
    d =>
      d.category === "phones" &&
      brands.has(d.brand) &&
      !/forecast|rumou?r|unreleased/i.test(d.catalogueRole ?? "") &&
      d.id &&
      d.name &&
      Number.isInteger(d.year) &&
      d.year >= 2000 &&
      d.year <= new Date().getUTCFullYear()
  );
  const ids = new Set(active.map(d => d.id));
  return {
    liveModels: ids.size,
    candidateModels: candidates.size,
    missingCandidates: [...ids].filter(id => !candidates.has(id)),
    orphanCandidates: [...candidates.keys()].filter(id => !ids.has(id)),
    duplicateLiveIds: active.length - ids.size,
    approvedNewScores: 0,
  };
}
