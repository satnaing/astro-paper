// ONOCRA B52: validation and aggregation, NOT a phone rating database.
// Numerical judgements must be individually approved under a documented rubric.
// The existing B44 conditional references and B50/B51 editorial observations
// are deliberately not accepted as scoring evidence.
const GL = [
  {
    key: "performance",
    weight: 25,
    keys: ["chipset", "ram", "storage", "cpuTest", "gpuTest"],
  },
  {
    key: "camera",
    weight: 20,
    keys: ["cameras", "zoom", "cameraTest", "videoTest"],
  },
  {
    key: "battery",
    weight: 15,
    keys: ["battery", "charging", "enduranceTest", "fullChargeTest"],
  },
  { key: "display", weight: 15, keys: ["display", "refresh", "brightness"] },
  { key: "software", weight: 10, keys: ["software", "support", "security"] },
  {
    key: "design",
    weight: 15,
    keys: ["dimensions", "connectivity", "ipRating", "sim", "network"],
  },
] as const;
const VM = [
  {
    key: "price",
    weight: 40,
    keys: ["offers", "premium", "percentage", "netCost"],
  },
  {
    key: "performance",
    weight: 25,
    keys: ["processor", "cpu", "gpu", "sustained"],
  },
  {
    key: "features",
    weight: 25,
    keys: ["camera", "screen", "software", "design"],
  },
  { key: "battery", weight: 10, keys: ["endurance", "fullCharge", "charging"] },
] as const;
export const B52_GL_SCHEMA = GL;
export const B52_VM_SCHEMA = VM;
export const B52_JOURNEY_WEIGHTS = {
  explore: { technical: 45, value: 30, fit: 15, ownership: 10 },
  buy: { technical: 15, value: 30, fit: 45, ownership: 10 },
} as const;
type Kind = "gl" | "vm" | "verdict";
type Journey = keyof typeof B52_JOURNEY_WEIGHTS;
type Track = "new" | "refurbished";
export type B52Context = {
  primaryId: string;
  alternativeId: string;
  region: string;
  today: string;
  primaryVariant?: string;
  alternativeVariant?: string;
  storageGB?: number | null;
  track?: Track | null;
  purchaseScenario?: "new-purchase" | "owner-upgrade" | "unspecified";
  journey?: Journey;
  priorities?: readonly string[];
  budget?: number | null;
};
type Obj = Record<string, any>;
type Category = { key: string; weight: number; keys: readonly string[] };
export type B52CategoryResult = { earned: number; max: number; raw: number };
type Key = "technical" | "value" | "fit" | "ownership";
type Parts = Record<Key, number | null>;
type Composite = { parts: Parts; earned: Parts; total: number | null };
const keys: Key[] = ["technical", "value", "fit", "ownership"];
const weights = (kind: "gl" | "vm"): readonly Category[] =>
  kind === "gl" ? GL : VM;
const currency: Record<string, string> = { US: "USD", UK: "GBP", DE: "EUR" };
const validPriority = new Set([
  "price",
  "battery",
  "camera",
  "ecosystem",
  "display",
  "longevity",
  "storage",
  "gaming",
]);
const own = (o: Obj, k: string) => Object.prototype.hasOwnProperty.call(o, k);
const obj = (v: unknown): v is Obj =>
  !!v && typeof v === "object" && !Array.isArray(v);
const text = (v: unknown): v is string =>
  typeof v === "string" && !!v.trim() && v.length <= 4000;
const number = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);
const score = (v: unknown): v is number => number(v) && v >= 0 && v <= 100;
const date = (v: unknown): v is string => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(v + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === v;
};
const https = (v: unknown) => {
  if (!text(v)) return false;
  try {
    const u = new URL(v);
    return (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      !u.port &&
      !!u.hostname
    );
  } catch {
    return false;
  }
};
const r1 = (v: number) => Math.round((v + Number.EPSILON) * 10) / 10;
const exact = (a: unknown, b: readonly string[]) =>
  Array.isArray(a) && a.length === b.length && b.every((v, i) => a[i] === v);
const exactKeys = (a: unknown, b: readonly string[]) =>
  obj(a) && Object.keys(a).length === b.length && b.every(k => own(a, k));
const normalPriorities = (p: unknown): p is string[] =>
  Array.isArray(p) &&
  p.length >= 1 &&
  p.length <= 5 &&
  p.every(v => typeof v === "string" && validPriority.has(v)) &&
  new Set(p).size === p.length;
const validContext = (ctx: B52Context) =>
  text(ctx.primaryId) &&
  text(ctx.alternativeId) &&
  ctx.primaryId !== ctx.alternativeId &&
  own(currency, ctx.region) &&
  date(ctx.today);
// "model-wide" requires explicit documented equivalence of all regional variants.
// Otherwise the record AND every evidence row must match the known regional variant.
const variants = (ctx: B52Context) => [
  ctx.primaryVariant || "model-wide",
  ctx.alternativeVariant || "model-wide",
];
export function b52ReviewedPair(
  record: unknown,
  ctx: B52Context,
  kind: Kind
): Obj | null {
  if (
    !validContext(ctx) ||
    !obj(record) ||
    record.validated !== true ||
    record.schema !== "ONOCRA-B52" ||
    record.kind !== kind ||
    record.primaryId !== ctx.primaryId ||
    record.alternativeId !== ctx.alternativeId ||
    record.region !== ctx.region ||
    record.primaryVariant !== variants(ctx)[0] ||
    record.alternativeVariant !== variants(ctx)[1] ||
    !obj(record.approval) ||
    record.approval.approved !== true ||
    !text(record.approval.reviewer) ||
    !text(record.approval.rubricVersion) ||
    !https(record.approval.rubricSource) ||
    !date(record.approval.approvedOn) ||
    record.approval.approvedOn > ctx.today
  )
    return null;
  if (
    variants(ctx).includes("model-wide") &&
    record.approval.modelWideEquivalent !== true
  )
    return null;
  if (kind !== "gl") {
    if (
      !Number.isInteger(ctx.storageGB) ||
      !(ctx.storageGB! > 0) ||
      !["new", "refurbished"].includes(ctx.track || "") ||
      record.storageGB !== ctx.storageGB ||
      record.track !== ctx.track ||
      record.purchaseScenario !== (ctx.purchaseScenario || "unspecified")
    )
      return null;
  }
  if (kind !== "verdict") {
    if (
      !obj(record.categories) ||
      Object.keys(record.categories).some(
        k => !weights(kind).some(c => c.key === k)
      )
    )
      return null;
  } else {
    if (
      !ctx.journey ||
      !own(B52_JOURNEY_WEIGHTS, ctx.journey) ||
      record.journey !== ctx.journey ||
      !normalPriorities(ctx.priorities) ||
      !exact(record.priorityOrder, ctx.priorities) ||
      (ctx.budget !== undefined &&
        ctx.budget !== null &&
        (!number(ctx.budget) || ctx.budget <= 0)) ||
      record.budget !== (ctx.budget ?? null)
    )
      return null;
  }
  return record;
}
// A model's own reference description or a single separate review is not a
// matched, approved comparison. Require a dated observation of each model,
// the exact intended variants and market, a checked comparable method and a
// named calibrated rubric. Source truth still requires editorial verification.
type Basis = "documented-spec" | "matched-test" | "local-checkout";
function evidencePair(
  e: unknown,
  record: Obj,
  ctx: B52Context,
  basis: Basis
): boolean {
  if (!Array.isArray(e) || e.length !== 2) return false;
  const ids = [ctx.primaryId, ctx.alternativeId];
  const v = variants(ctx);
  const found = ids.map(id => e.find(x => obj(x) && x.modelId === id));
  if (found.some(x => !obj(x))) return false;
  const [a, b] = found as Obj[];
  for (let i = 0; i < 2; i++) {
    const x = found[i] as Obj;
    if (
      x.verified !== true ||
      x.publicationApproved !== true ||
      x.variantVerified !== true ||
      x.researchOnly !== false ||
      x.conditional !== false ||
      x.market !== ctx.region ||
      x.variantId !== v[i] ||
      !https(x.sourceUrl) ||
      !text(x.observation) ||
      !text(x.methodId) ||
      !date(x.observedOn) ||
      !date(x.checkedOn) ||
      x.observedOn > x.checkedOn ||
      x.checkedOn > record.approval.approvedOn ||
      !["manufacturer", "independent", "checkout"].includes(x.kind)
    )
      return false;
  }
  if (a.methodId !== b.methodId) return false;
  if (basis === "matched-test") {
    return (
      [a, b].every(
        x =>
          x.kind === "independent" &&
          number(x.measuredValue) &&
          text(x.unit) &&
          text(x.protocol)
      ) &&
      a.unit === b.unit &&
      a.protocol === b.protocol
    );
  }
  if (basis === "local-checkout") {
    return (
      [a, b].every(
        x =>
          x.kind === "checkout" &&
          x.localCheckoutVerified === true &&
          x.sourceMarket === ctx.region &&
          x.currency === currency[ctx.region] &&
          x.storageGB === ctx.storageGB &&
          x.track === ctx.track &&
          number(x.measuredValue) &&
          x.measuredValue > 0 &&
          date(x.validThrough) &&
          x.checkedOn <= x.validThrough &&
          ctx.today <= x.validThrough
      ) &&
      Math.abs(Date.parse(a.observedOn) - Date.parse(b.observedOn)) <=
        7 * 86400000 &&
      (ctx.track !== "refurbished" || (text(a.grade) && a.grade === b.grade))
    );
  }
  return [a, b].every(
    x => x.kind === "manufacturer" || x.kind === "independent"
  );
}
const GL_TEST = new Set([
  "cpuTest",
  "gpuTest",
  "cameraTest",
  "videoTest",
  "enduranceTest",
  "fullChargeTest",
]);
const VM_TEST = new Set(["cpu", "gpu", "sustained", "endurance", "fullCharge"]);
const basisFor = (kind: "gl" | "vm", category: string, key: string): Basis =>
  kind === "vm" && category === "price"
    ? "local-checkout"
    : (kind === "gl" ? GL_TEST : VM_TEST).has(key)
      ? "matched-test"
      : "documented-spec";
function reviewedRow(
  row: unknown,
  record: Obj,
  ctx: B52Context,
  basis: Basis
): row is Obj {
  return (
    obj(row) &&
    row.validated === true &&
    row.rubricVersion === record.approval.rubricVersion &&
    text(row.rubricItem) &&
    text(row.impact) &&
    text(row.rationale) &&
    row.basis === basis &&
    evidencePair(row.evidence, record, ctx, basis)
  );
}
export function b52CategoryScore(
  record: unknown,
  ctx: B52Context,
  kind: "gl" | "vm",
  category: string,
  checkoutApproved = false
): B52CategoryResult | null {
  const pair = b52ReviewedPair(record, ctx, kind),
    schema = weights(kind).find(c => c.key === category);
  if (!pair || !schema) return null;
  // No B44 reference, conversion, or unverified checkout can open the price score.
  if (
    kind === "vm" &&
    category === "price" &&
    (checkoutApproved !== true ||
      !["new-purchase", "owner-upgrade"].includes(ctx.purchaseScenario || ""))
  )
    return null;
  const cat = pair.categories[category];
  if (!obj(cat) || cat.validated !== true || !exactKeys(cat.rows, schema.keys))
    return null;
  let max = 0,
    raw = 0;
  let priceSnapshot: string | null = null;
  for (const key of schema.keys) {
    const row = cat.rows[key];
    if (!obj(row)) return null;
    if (row.notApplicable === true) {
      // Reviewed new purchase may exclude resale ONLY. No other omission earns points.
      if (
        kind !== "vm" ||
        category !== "price" ||
        key !== "netCost" ||
        ctx.purchaseScenario !== "new-purchase" ||
        row.validated !== true ||
        row.weight !== 0 ||
        row.earned !== 0 ||
        row.rubricVersion !== pair.approval.rubricVersion ||
        !text(row.rationale) ||
        !text(row.impact)
      )
        return null;
      continue;
    }
    if (
      !reviewedRow(row, pair, ctx, basisFor(kind, category, key)) ||
      !number(row.weight) ||
      row.weight <= 0 ||
      !number(row.earned) ||
      row.earned < 0 ||
      row.earned > row.weight
    )
      return null;
    if (kind === "vm" && category === "price") {
      const snapshot = JSON.stringify(
        [...row.evidence]
          .sort((a, b) => a.modelId.localeCompare(b.modelId))
          .map(e => [
            e.modelId,
            e.variantId,
            e.sourceUrl,
            e.measuredValue,
            e.observedOn,
            e.checkedOn,
            e.validThrough,
            e.currency,
            e.storageGB,
            e.track,
            e.grade ?? null,
          ])
      );
      if (priceSnapshot !== null && priceSnapshot !== snapshot) return null;
      priceSnapshot = snapshot;
    }
    // An owner's net cost needs actual dated resale evidence, not just two retail prices.
    if (kind === "vm" && category === "price" && key === "netCost") {
      const resale = row.ownerResale;
      if (
        ctx.purchaseScenario !== "owner-upgrade" ||
        !obj(resale) ||
        resale.verified !== true ||
        resale.modelId !== ctx.alternativeId ||
        resale.variantId !== variants(ctx)[1] ||
        resale.market !== ctx.region ||
        resale.currency !== currency[ctx.region] ||
        !number(resale.amount) ||
        resale.amount < 0 ||
        !text(resale.grade) ||
        !https(resale.sourceUrl) ||
        !date(resale.checkedOn) ||
        resale.checkedOn > pair.approval.approvedOn ||
        !date(resale.validThrough) ||
        resale.checkedOn > resale.validThrough ||
        resale.validThrough < ctx.today
      )
        return null;
    }
    max += row.weight;
    raw += row.earned;
  }
  if (
    Math.abs(max - schema.weight) > 1e-7 ||
    raw < 0 ||
    raw > schema.weight + 1e-7
  )
    return null;
  return { earned: r1(raw), max: schema.weight, raw };
}
export function b52Total(
  record: unknown,
  ctx: B52Context,
  kind: "gl" | "vm",
  checkoutApproved = false
): number | null {
  const parts = weights(kind).map(c =>
    b52CategoryScore(record, ctx, kind, c.key, checkoutApproved)
  );
  if (parts.some(p => p === null)) return null;
  // Round the true total once. Never sum individually rounded display values.
  return Math.min(100, r1(parts.reduce((n, p) => n + p!.raw, 0)));
}
export function b52PriorityEvidence(
  record: unknown,
  ctx: B52Context,
  priority: string,
  checkoutApproved = false
): Obj | null {
  const pair = b52ReviewedPair(record, ctx, "vm");
  const row = pair?.priorityEvidence?.[priority];
  if (
    !pair ||
    !validPriority.has(priority) ||
    !obj(row) ||
    row.validated !== true ||
    !["gain", "little-change", "drawback"].includes(row.outcome) ||
    !text(row.explanation) ||
    row.rubricVersion !== pair.approval.rubricVersion ||
    !text(row.rubricItem) ||
    !text(row.rationale)
  )
    return null;
  const basis: Basis =
    priority === "price"
      ? "local-checkout"
      : ["battery", "gaming", "camera"].includes(priority)
        ? "matched-test"
        : "documented-spec";
  if (priority === "price" && checkoutApproved !== true) return null;
  return row.basis === basis && evidencePair(row.evidence, pair, ctx, basis)
    ? row
    : null;
}
export function b52ApprovedVerdict(
  record: unknown,
  ctx: B52Context,
  gl: number | null,
  vm: number | null,
  checkoutApproved = false
): Obj | null {
  const pair = b52ReviewedPair(record, ctx, "vm");
  if (
    checkoutApproved !== true ||
    !score(gl) ||
    !score(vm) ||
    !pair ||
    pair.verdictValidated !== true ||
    pair.priceEvidenceValidated !== true ||
    !normalPriorities(ctx.priorities) ||
    !exact(pair.priorityOrder, ctx.priorities) ||
    pair.journey !== ctx.journey ||
    pair.budget !== (ctx.budget ?? null) ||
    !text(pair.verdict) ||
    !text(pair.takeaway) ||
    ctx.priorities.some(
      p => !b52PriorityEvidence(pair, ctx, p, checkoutApproved)
    ) ||
    b52Total(pair, ctx, "vm", checkoutApproved) !== vm
  )
    return null;
  // In a buying journey, an approved purchase verdict must not contradict the
  // visitor's budget. The dated actual checkout value includes mandatory costs.
  const primaryOffer = pair.categories.price.rows.offers.evidence.find(
    (e: Obj) => e.modelId === ctx.primaryId
  );
  if (
    ctx.journey === "buy" &&
    number(ctx.budget) &&
    ctx.budget > 0 &&
    primaryOffer.measuredValue > ctx.budget
  )
    return null;
  return pair;
}
const empty = (): Composite => ({
  parts: { technical: null, value: null, fit: null, ownership: null },
  earned: { technical: null, value: null, fit: null, ownership: null },
  total: null,
});
// Isolated arithmetic: use the locked mix and reconcile visible tenths to the
// total using largest remainders; never let rounding manufacture an extra point.
export function b52WeightedVerdict(parts: Parts, journey: Journey): Composite {
  if (!own(B52_JOURNEY_WEIGHTS, journey) || !keys.every(k => score(parts[k])))
    return empty();
  const mix = B52_JOURNEY_WEIGHTS[journey];
  const fractions = keys.map((k, i) => {
    const units = (parts[k]! * mix[k]) / 10;
    return { k, i, units, floor: Math.floor(units + 1e-10) };
  });
  const totalUnits = Math.round(
    fractions.reduce((n, f) => n + f.units, 0) + 1e-10
  );
  let remaining = totalUnits - fractions.reduce((n, f) => n + f.floor, 0);
  const sorted = [...fractions].sort(
    (a, b) => b.units - b.floor - (a.units - a.floor) || a.i - b.i
  );
  const display = empty().earned;
  for (const f of sorted) {
    const canAdd = remaining > 0 && f.floor < mix[f.k] * 10;
    display[f.k] = (f.floor + (canAdd ? 1 : 0)) / 10;
    if (canAdd) remaining--;
  }
  if (remaining !== 0) return empty();
  return { parts: { ...parts }, earned: display, total: totalUnits / 10 };
}
export function b52CompositeScore(
  record: unknown,
  ctx: B52Context,
  gl: number | null,
  vm: number | null,
  verdictApproved: boolean,
  checkoutApproved = false
): Composite {
  if (!verdictApproved || checkoutApproved !== true || !score(gl) || !score(vm))
    return empty();
  const pair = b52ReviewedPair(record, ctx, "verdict");
  if (
    !pair ||
    pair.technical !== gl ||
    pair.value !== vm ||
    !score(pair.fit) ||
    !score(pair.ownership) ||
    !obj(pair.components) ||
    !reviewedRow(pair.components.fit, pair, ctx, "documented-spec") ||
    !reviewedRow(pair.components.ownership, pair, ctx, "documented-spec") ||
    pair.components.fit.score !== pair.fit ||
    pair.components.ownership.score !== pair.ownership
  )
    return empty();
  return b52WeightedVerdict(
    { technical: gl, value: vm, fit: pair.fit, ownership: pair.ownership },
    ctx.journey!
  );
}
