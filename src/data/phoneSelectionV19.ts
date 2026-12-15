/** Step 4 and Step 5 shared selection contract. No forecast model is selectable. */
import type { Device } from "./devices";
import { canonicalSamsungId } from "../lib/samsungEvidenceBridge";
const appleIds: Record<string, string> = {
  "iphone-duo": "iphone-duo",
  "apple-iphone18pro": "iphone18-pro",
  "iphone18-pro": "iphone18-pro",
  "apple-iphone18promax": "iphone18-promax",
  "iphone18-promax": "iphone18-promax",
  "apple-iphone17": "iphone17-standard",
  "iphone17-standard": "iphone17-standard",
  "apple-iphone17pro": "iphone17-pro",
  "iphone17-pro": "iphone17-pro",
  "apple-iphone17promax": "iphone17-promax",
  "iphone17-promax": "iphone17-promax",
  "apple-iphoneair": "iphone17-air",
  "iphone17-air": "iphone17-air",
  "onocra-apple-iphone-17e": "iphone17-e",
  "iphone17-e": "iphone17-e",
  "apple-iphone16": "iphone16-standard",
  "iphone16-standard": "iphone16-standard",
  "apple-iphone16plus": "iphone16-plus",
  "iphone16-plus": "iphone16-plus",
  "apple-iphone16pro": "iphone16-pro",
  "iphone16-pro": "iphone16-pro",
  "apple-iphone16promax": "iphone16-promax",
  "iphone16-promax": "iphone16-promax",
  "apple-iphone16e": "iphone16-e",
  "iphone16-e": "iphone16-e",
  "apple-iphone15": "iphone15-standard",
  "iphone15-standard": "iphone15-standard",
  "apple-iphone15plus": "iphone15-plus",
  "iphone15-plus": "iphone15-plus",
  "apple-iphone15pro": "iphone15-pro",
  "iphone15-pro": "iphone15-pro",
  "apple-iphone15promax": "iphone15-promax",
  "iphone15-promax": "iphone15-promax",
  "apple-iphone14": "iphone14-standard",
  "iphone14-standard": "iphone14-standard",
  "apple-iphone14plus": "iphone14-plus",
  "iphone14-plus": "iphone14-plus",
  "apple-iphone14pro": "iphone14-pro",
  "iphone14-pro": "iphone14-pro",
  "apple-iphone14promax": "iphone14-promax",
  "iphone14-promax": "iphone14-promax",
};
export function resolvePhoneId(id: unknown): string {
  if (typeof id !== "string") return "";
  return appleIds[id.toLowerCase()] ?? canonicalSamsungId(id);
}
export function phoneById(id: string, catalogue: Device[]): Device | null {
  const resolved = resolvePhoneId(id);
  return (
    catalogue.find(d => d.id === resolved && d.category === "phones") ?? null
  );
}
export function primaryGallery(brand: string, catalogue: Device[]): Device[] {
  return catalogue
    .filter(
      d =>
        d.category === "phones" &&
        d.brand === brand &&
        (brand === "Apple"
          ? d.year >= 2024
          : brand === "Samsung"
            ? d.catalogueRole === "Active research candidate"
            : true)
    )
    .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
}
// Previous and specialty references remain manually selectable, not active-retail claims.
export function comparisonGallery(
  brand: string,
  catalogue: Device[]
): Device[] {
  return catalogue
    .filter(d => d.category === "phones" && d.brand === brand)
    .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
}
export function selectedPhones(
  modelId: string,
  compareIds: string[],
  catalogue: Device[]
): Device[] {
  const primary = phoneById(modelId, catalogue);
  if (!primary) return [];
  const seen = new Set([primary.id]);
  const out = [primary];
  for (const id of compareIds) {
    const d = phoneById(id, catalogue);
    if (!d || seen.has(d.id)) continue;
    seen.add(d.id);
    out.push(d);
    if (out.length === 3) break;
  }
  return out;
}
