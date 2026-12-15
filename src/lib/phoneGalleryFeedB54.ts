// ONOCRA B54 — shared public data contract. No independent price database or scores.
export const B54_SCHEMA = "ONOCRA-PHONE-GALLERY-FEED-V1" as const;
export const B54_BRANDS = [
  "Apple",
  "Samsung",
  "Google",
  "Motorola",
  "Nothing",
  "Xiaomi",
] as const;
export const B54_MARKETS = ["US", "UK", "DE"] as const;
export type B54Market = (typeof B54_MARKETS)[number];
export const B54_CURRENCIES = { US: "USD", UK: "GBP", DE: "EUR" } as const;
export function b54Day(v: unknown): v is string {
  return (
    typeof v === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(v) &&
    Number.isFinite(Date.parse(v + "T00:00:00Z")) &&
    new Date(v + "T00:00:00Z").toISOString().slice(0, 10) === v
  );
}
export function b54Https(v: unknown): string | null {
  if (typeof v !== "string") return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" && !u.username && !u.password && !u.port
      ? u.href
      : null;
  } catch {
    return null;
  }
}
export type B54Price = {
  market: B54Market;
  currency: string;
  sourceMarket: string;
  kind: string;
  track: string;
  amount: number;
  storageGB: number;
  ramGB: number | null;
  seller: string;
  sourceUrl: string;
  purchaseUrl: string | null;
  observedOn: string;
  checkedOn: string;
  validThrough: string;
  grade: string | null;
  battery: string | null;
  warranty: string | null;
  modelCode: string | null;
  originalAmount: number | null;
  originalCurrency: string | null;
  fxDate: string | null;
  fxSource: string | null;
  conditional: true;
};
const str = (x: unknown): string | null =>
  typeof x === "string" && x.trim() ? x : null;
const num = (x: unknown): number | null =>
  typeof x === "number" && Number.isFinite(x) && x > 0 ? x : null;
const integer = (x: unknown): number | null =>
  typeof x === "number" && Number.isInteger(x) && x > 0 ? x : null;
export function b54Track(year: number, day: string): "new" | "refurbished" {
  return year >= Number(day.slice(0, 4)) - 1 ? "new" : "refurbished";
}
// Recheck at consumption time, not only when a static feed was built.
export function b54PriceIsUsable(
  row: B54Price,
  market: B54Market,
  year: number,
  day: string
): boolean {
  if (
    !b54Day(day) ||
    !Number.isInteger(year) ||
    year > Number(day.slice(0, 4)) ||
    row.market !== market ||
    row.currency !== B54_CURRENCIES[market] ||
    row.conditional !== true ||
    row.track !== b54Track(year, day) ||
    !num(row.amount) ||
    !integer(row.storageGB) ||
    !b54Https(row.sourceUrl) ||
    !str(row.seller)
  )
    return false;
  if (
    !b54Day(row.observedOn) ||
    !b54Day(row.checkedOn) ||
    !b54Day(row.validThrough) ||
    row.observedOn > row.checkedOn ||
    row.checkedOn > day ||
    day > row.validThrough
  )
    return false;
  if (row.purchaseUrl !== null && !b54Https(row.purchaseUrl)) return false;
  if (row.kind === "manufacturer-new")
    return row.track === "new" && row.sourceMarket === market;
  if (row.kind === "local-single-source")
    return row.track === "refurbished" && row.sourceMarket === market;
  if (row.kind === "overseas-converted")
    return (
      row.track === "refurbished" &&
      row.sourceMarket !== market &&
      B54_MARKETS.includes(row.sourceMarket as B54Market) &&
      row.purchaseUrl === null &&
      !!num(row.originalAmount) &&
      row.originalCurrency === B54_CURRENCIES[row.sourceMarket as B54Market] &&
      b54Day(row.fxDate) &&
      row.fxDate <= day &&
      !!b54Https(row.fxSource)
    );
  return false;
}
// B44's own source/qualification gate is required before calling this projection.
// Separate storage-level reference and exact-configuration purchase rows; do not infer RAM.
export function b54PriceProjection(
  raw: Record<string, unknown>,
  market: B54Market,
  year: number,
  day: string,
  allowPurchase: boolean
): B54Price | null {
  const kind = str(raw.kind) ?? "";
  const row: B54Price = {
    market: raw.market as B54Market,
    currency: str(raw.currency) ?? "",
    sourceMarket: str(raw.sourceMarket) ?? "",
    kind,
    track: str(raw.track) ?? "",
    amount: num(raw.amount) ?? 0,
    storageGB: integer(raw.storageGB) ?? 0,
    ramGB: integer(raw.ramGB),
    seller: str(raw.seller) ?? "",
    sourceUrl: b54Https(raw.sourceUrl) ?? "",
    purchaseUrl:
      allowPurchase &&
      kind !== "overseas-converted" &&
      raw.sourceMarket === market
        ? b54Https(raw.purchaseUrl)
        : null,
    observedOn: str(raw.observedOn) ?? "",
    checkedOn: str(raw.checkedOn) ?? "",
    validThrough: str(raw.validThrough) ?? "",
    grade: str(raw.grade),
    battery: str(raw.battery),
    warranty: str(raw.warranty),
    modelCode: str(raw.modelCode),
    originalAmount: num(raw.originalAmount),
    originalCurrency: str(raw.originalCurrency),
    fxDate: str(raw.fxDate),
    fxSource: b54Https(raw.fxSource),
    conditional: true,
  };
  return b54PriceIsUsable(row, market, year, day) ? row : null;
}
export function b54ImageCandidate(v: unknown, brand: string): string | null {
  if (
    typeof v !== "string" ||
    !B54_BRANDS.includes(brand as (typeof B54_BRANDS)[number])
  )
    return null;
  const prefix = "/phones/" + brand.toLowerCase() + "/";
  if (!v.startsWith(prefix)) return null;
  const file = v.slice(prefix.length);
  return /^[A-Za-z0-9][A-Za-z0-9_.-]*\.(png|jpe?g|webp|avif)$/i.test(file) &&
    !file.includes("..")
    ? v
    : null;
}
export type B54Identity = {
  id: string;
  brand: string;
  name: string;
  year: number;
  category: string;
  catalogueRole?: string;
};
export function b54Catalogue<T extends B54Identity>(
  devices: readonly T[],
  day: string
): T[] {
  if (!b54Day(day)) throw new Error("Invalid feed date");
  const models = devices.filter(
    d =>
      d.category === "phones" &&
      B54_BRANDS.includes(d.brand as (typeof B54_BRANDS)[number]) &&
      !!d.id &&
      !!d.name &&
      Number.isInteger(d.year) &&
      d.year >= 2000 &&
      d.year <= Number(day.slice(0, 4)) &&
      !/forecast|rumou?r|unreleased/i.test(d.catalogueRole ?? "")
  );
  if (new Set(models.map(d => d.id)).size !== models.length)
    throw new Error("Duplicate phone identity in B54 source");
  return models.sort(
    (a, b) =>
      b.year - a.year ||
      a.name.localeCompare(b.name, "en", { numeric: true }) ||
      a.id.localeCompare(b.id)
  );
}
