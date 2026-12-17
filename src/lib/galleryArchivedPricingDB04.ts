// DB04-A: archived local retailer references, gallery guidance only.
// Do not import this module into VM, exact offers or CTS scoring.
import records from "../data/phones/galleryArchivedPricingDB04.json";
import type { B44Market, B44PriceRow, B44Track } from "./b44Pricing";

export type GalleryArchiveRow = Omit<B44PriceRow, "kind" | "validThrough"> & {
  kind: "gallery-archived";
  validThrough?: never;
  recordedCondition: string;
};

const marketCurrencies = { US: "USD", UK: "GBP", DE: "EUR" };

export function galleryArchivedPricingDB04(
  modelId: string,
  brand: string,
  releaseYear: number,
  market: B44Market,
  track: B44Track,
  day: string
): GalleryArchiveRow[] {
  return records
    .filter(
      r =>
        r.modelId === modelId &&
        r.brand === brand &&
        r.releaseYear === releaseYear &&
        r.market === market &&
        r.track === track &&
        r.currency === marketCurrencies[market] &&
        r.recordedOn <= day &&
        ((track === "new" &&
          ["new", "new-candidate"].includes(r.recordedCondition)) ||
          (track === "refurbished" && r.recordedCondition === "refurbished")) &&
        Number.isFinite(r.amount) &&
        r.amount > 0 &&
        Number.isInteger(r.storageGB) &&
        r.storageGB > 0 &&
        r.sourceUrl.startsWith("https://")
    )
    .map(
      (r): GalleryArchiveRow => ({
        modelId,
        brand,
        releaseYear,
        market,
        track,
        kind: "gallery-archived",
        storageGB: r.storageGB,
        amount: r.amount,
        currency: r.currency,
        observedOn: r.recordedOn,
        checkedOn: r.recordedOn,
        seller: r.seller,
        sourceUrl: r.sourceUrl,
        sourceMarket: market,
        taxBasis: "Advertised amount; final taxes, fees and delivery may vary.",
        note: r.note,
        conditional: true,
        recordedCondition: r.recordedCondition,
      })
    )
    .sort((a, b) => a.storageGB - b.storageGB);
}
