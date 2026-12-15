/** Samsung staging catalogue for Steps 4 and 5; no price, score or retail availability asserted. */
import { samsungReferences } from "./samsungReferenceData";
import { samsungMarkets, samsungSpecSet } from "../lib/samsungEvidenceBridge";
import type { Device } from "./devices";
export const samsungDevices: Device[] = samsungReferences.map(r => {
  const regionalSpecs: NonNullable<Device["regionalSpecs"]> = {};
  const regionalVariants: NonNullable<Device["regionalVariants"]> = {};
  for (const region of samsungMarkets) {
    regionalSpecs[region] = samsungSpecSet(r.id, region);
    const local = r.regions[region];
    if (local)
      regionalVariants[region] = {
        modelNumber: local.modelNumber?.value,
        sim: local.sim?.value,
        network: local.network?.value,
        availability: "Local stock and retail availability not verified",
      };
  }
  return {
    id: r.id,
    brand: "Samsung",
    family: "samsung-" + r.tier.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: r.name,
    year: r.year,
    generation: r.year,
    category: "phones",
    catalogueRole: r.role,
    identitySource: r.identitySource,
    image: `/phones/samsung/${r.slug}.png`,
    summary:
      "Source-market model reference. Exact local configuration, independent comparisons and current price remain subject to verification.",
    specs: samsungSpecSet(r.id),
    regionalSpecs,
    regionalVariants,
    regionalOffers: {},
    prices: {},
    fit: {},
    strengths: [],
    tradeoffs: [],
    status: "specimen",
  };
});
export const activeSamsungPhones = samsungDevices.filter(
  d => d.catalogueRole === "Active research candidate"
);
