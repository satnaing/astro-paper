// DB03-C: source-linked descriptive references for previously empty gallery cells.
// These are not CTS publication/score approvals or local SKU confirmations.
import manifest from "../data/phones/galleryResearchDB03C.json";

export function galleryResearchDB03C(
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
      db03cRecovered: true,
      db03Kind: record.kind,
      db03CheckedOn: record.checkedOn,
    }));
}
