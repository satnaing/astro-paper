import type { Device } from "../data/devices";
import models from "../data/phones/otherPhonesB45.json";
import reviews from "../data/phones/otherPhoneReviewsB45.json";
import { makeB45Devices, type B45Model } from "./otherPhoneCatalogueB45";
export const PHONE_BRANDS_B48 = [
  "Apple",
  "Samsung",
  "Google",
  "Xiaomi",
  "Motorola",
  "Nothing",
] as const;
const extension = makeB45Devices(models as unknown as B45Model[]);
const extensionIds = new Set(extension.map(d => d.id));
if (extensionIds.size !== extension.length)
  throw new Error("Duplicate B48 models");
// Non-phone catalogues and original Apple/Samsung identities are untouched.
// Superseded legacy other-phone records stay in source history, not active discovery.
export function activatePhoneCatalogueB48(
  existing: readonly Device[]
): Device[] {
  const retained = existing.filter(
    d => d.category !== "phones" || d.brand === "Apple" || d.brand === "Samsung"
  );
  const retainedIds = new Set(retained.map(d => d.id));
  if (extension.some(d => retainedIds.has(d.id)))
    throw new Error("B48 catalogue identity collision");
  const additions = extension.map(d => {
    const matches = existing.filter(
      x => x.id === d.id && x.brand === d.brand && x.name === d.name
    );
    const image = matches.length === 1 ? matches[0].image : undefined;
    return image ? { ...d, image } : d;
  });
  return [...retained, ...additions];
}
// Research-only attributed evidence; never a review score or publication approval.
export function getB48IndependentReviewEvidence(modelId: string) {
  return reviews.filter(
    r => r.modelId === modelId && extensionIds.has(r.modelId)
  );
}
