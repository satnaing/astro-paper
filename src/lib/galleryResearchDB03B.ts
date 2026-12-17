// DB03-B: source-linked descriptive references for previously empty gallery cells.
// These are not CTS publication/score approvals or local SKU confirmations.
import manifest from "../data/phones/galleryResearchDB03B.json";

export function galleryResearchDB03B(
  modelId: string,
  brand: string,
  market: string,
  field: string
) {
  return manifest
    .filter(
      record =>
        record.modelId === modelId &&
        record.brand === brand &&
        record.field === field &&
        record.markets.includes(market)
    )
    .map(record => ({
      value: record.value,
      source: record.source,
      scope: record.scope,
      limit: record.limit,
      status: "research",
      db03bRecovered: true,
      db03Kind: record.kind,
      db03CheckedOn: record.checkedOn,
    }));
}
