// DB03-A: reviewed subset of the existing CTS ledger, descriptive gallery only.
// A source-market or secondary observation is not a local SKU or scoring input.
import manifest from "../data/phones/gallerySavedEvidenceDB03.json";

type SavedCandidate = {
  field?: string;
  value?: unknown;
  market?: string | null;
  batch?: string;
  publicationApproved?: boolean;
  scoreApproved?: boolean;
  raw?: Record<string, unknown>;
};

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function gallerySavedEvidenceDB03(
  modelId: string,
  brand: string,
  market: string,
  field: string,
  candidates: SavedCandidate[]
) {
  const refs = [];
  for (const record of manifest) {
    if (
      record.modelId !== modelId ||
      record.brand !== brand ||
      record.field !== field ||
      !record.markets.includes(market)
    )
      continue;
    const matches = candidates.filter(e => {
      const raw = e.raw || {};
      return (
        e.field === field &&
        e.batch === record.batch &&
        e.value === record.value &&
        (raw.source || raw["Source URL"]) === record.source &&
        e.publicationApproved === false &&
        e.scoreApproved === false
      );
    });
    const candidate = matches.find(e => e.market === market) || matches[0];
    if (!candidate) continue;
    const raw = candidate.raw || {};
    const limit = text(raw.limit || raw.Limit);
    if (!limit) continue;
    const scope =
      text(
        raw.sourceScope ||
          raw["Source scope"] ||
          raw.Scope ||
          raw.evidenceKind ||
          raw.kind
      ) || record.kind;
    refs.push({
      value: record.value,
      source: record.source,
      scope,
      limit,
      status: "research",
      db03Recovered: true,
      db03Kind: record.kind,
      db03CheckedOn: text(raw.checkedAt || raw.Checked),
    });
  }
  return refs;
}
