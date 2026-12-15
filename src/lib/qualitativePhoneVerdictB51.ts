// ONOCRA B51 — conditional qualitative guidance from the existing B44/B48/B50 sources.
// No score, rating, head-to-head test, checkout offer or additional price database.
type Text = { en: string; de: string };
type Model = {
  id: string;
  name: string;
  brand: string;
  category?: string;
  specs?: unknown;
  regionalSpecs?: unknown;
};
type Field = {
  value: string;
  source: string;
  researchOnly?: boolean;
  checkedAt?: string;
  sourceScope?: string;
  sourceNote?: string;
  sourceType?: string;
  confidence?: string;
};
type PriceRow = {
  market: string;
  currency: string;
  sourceMarket: string;
  kind: string;
  track: string;
  amount: number;
  storageGB: number;
  observedOn: string;
  checkedOn: string;
  validThrough: string;
  grade?: string;
};
type Pair = {
  a: PriceRow;
  b: PriceRow;
  diff: number;
  conditional: true;
  overseas: boolean;
};
type Finding = {
  finding: string;
  findingDe?: string;
  direction: string;
  priorities?: readonly string[];
};
type LegacyReview = {
  publisher: string;
  articleUrl: string;
  publishedOn: string;
  checkedOn: string;
  findings: readonly Finding[];
};
type Review = {
  modelId: string;
  brand: string;
  publisher: string;
  sourceUrl: string;
  reviewDate: string;
  reviewDateType: string;
  findingCheckedOn: string;
  positive: string;
  positiveDe: string;
  limitation: string;
  limitationDe: string;
  publicationApproved: boolean;
  publicationScope: string;
  verdictApproved: boolean;
  score: null;
};
type Observation = { text: Text; priorities: readonly string[] };
type Evidence = {
  model: Model;
  publisher: string;
  url: string;
  date: string;
  dateType: Text;
  positive: Observation[];
  limitation: Observation[];
};
type Context = {
  primary: Model;
  alternative: Model;
  region: string;
  priorities: readonly string[];
  buying: boolean;
  budget?: number | null;
  field: (m: Model, key: string) => Field | null;
  referencePair: Pair | null;
  today: string;
  reviewFor: (m: Model) => Review | undefined;
  legacyFor: (id: string, region: string) => readonly LegacyReview[];
};
const t = (en: string, de: string): Text => ({ en, de });
const esc = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );
const text = (v: unknown): v is string =>
  typeof v === "string" && !!v.trim() && v.length <= 2000;
const date = (s: unknown): s is string =>
  typeof s === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(s + "T00:00:00Z")) &&
  new Date(s + "T00:00:00Z").toISOString().slice(0, 10) === s;
function url(v: unknown): URL | null {
  if (typeof v !== "string") return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" && !u.username && !u.password && !u.port
      ? u
      : null;
  } catch {
    return null;
  }
}
const domains: Record<string, string[]> = {
  Google: ["store.google.com", "support.google.com"],
  Xiaomi: ["mi.com"],
  Motorola: ["motorola.com", "motorolanews.com"],
  Nothing: ["nothing.tech", "nothing.community"],
};
const extension = (brand: string) =>
  Object.prototype.hasOwnProperty.call(domains, brand);
const fieldNames: Record<string, Text> = {
  cameras: t("Camera equipment", "Kameraausstattung"),
  zoom: t("Zoom", "Zoom"),
  battery: t("Published battery information", "Veröffentlichte Akkuangabe"),
  charging: t("Charging", "Laden"),
  display: t("Display", "Display"),
  refresh: t("Refresh rate", "Bildwiederholrate"),
  brightness: t("Brightness claim", "Helligkeitsangabe"),
  storage: t("Storage options", "Speicheroptionen"),
  chipset: t("Processor", "Prozessor"),
  ram: t("Memory", "Arbeitsspeicher"),
  software: t("Software", "Software"),
  support: t("Update support", "Update-Support"),
  connectivity: t("Connectivity", "Konnektivität"),
  dimensions: t("Size and weight", "Größe und Gewicht"),
  ipRating: t("Protection", "Schutzart"),
};
const priorities: Record<
  string,
  { label: Text; fields: string[]; question: Text }
> = {
  price: {
    label: t("Price & value", "Preis & Nutzen"),
    fields: [],
    question: t(
      "Confirm an actual local offer, total cost and warranty.",
      "Tatsächliches lokales Angebot, Gesamtkosten und Garantie prüfen."
    ),
  },
  battery: {
    label: t("Battery", "Akku"),
    fields: ["battery", "charging"],
    question: t(
      "Compare tested runtime and charging with your usage; capacity alone is not endurance.",
      "Getestete Laufzeit und Laden mit Ihrer Nutzung vergleichen; Kapazität allein ist keine Laufzeit."
    ),
  },
  camera: {
    label: t("Camera", "Kamera"),
    fields: ["cameras", "zoom"],
    question: t(
      "Compare sample photos and video in the conditions you use.",
      "Beispielfotos und Videos unter Ihren Einsatzbedingungen vergleichen."
    ),
  },
  ecosystem: {
    label: t("Brand & ecosystem", "Marke & Ökosystem"),
    fields: ["software", "connectivity"],
    question: t(
      "Check required apps, accessories, SIM and compatibility.",
      "Benötigte Apps, Zubehör, SIM und Kompatibilität prüfen."
    ),
  },
  display: {
    label: t("Display", "Display"),
    fields: ["display", "refresh", "brightness"],
    question: t(
      "Check legibility, comfort and smoothness; refresh is not overall quality.",
      "Lesbarkeit, Komfort und Flüssigkeit prüfen; Bildwiederholrate ist nicht die Gesamtqualität."
    ),
  },
  longevity: {
    label: t("Longevity & updates", "Langlebigkeit & Updates"),
    fields: ["support", "software", "ipRating"],
    question: t(
      "Verify remaining update support, repair and warranty terms for the exact model.",
      "Verbleibenden Update-Support, Reparatur und Garantie des konkreten Modells prüfen."
    ),
  },
  storage: {
    label: t("Storage", "Speicher"),
    fields: ["storage"],
    question: t(
      "Confirm the capacity you need is available in the local configuration.",
      "Verfügbarkeit der benötigten Kapazität in der lokalen Variante prüfen."
    ),
  },
  gaming: {
    label: t("Gaming", "Gaming"),
    fields: ["chipset", "ram", "refresh"],
    question: t(
      "Check sustained frame rates and heat in your games; processor specs are not a gaming benchmark.",
      "Dauerhafte Bildraten und Wärme in Ihren Spielen prüfen; Prozessordaten sind kein Gaming-Benchmark."
    ),
  },
};
export function b51ManufacturerField(
  device: any,
  key: string,
  region: string,
  today: string
): Field | null {
  if (
    !device ||
    !extension(device.brand) ||
    ![
      "display",
      "battery",
      "cameras",
      "refresh",
      "ram",
      "storage",
      "charging",
      "chipset",
    ].includes(key)
  )
    return null;
  // Regional lookup only when an explicitly approved local field exists.
  const item = device.regionalSpecs?.[region]?.[key] ?? device.specs?.[key];
  const u = url(item?.source);
  if (
    !item ||
    item.kind !== "manufacturer" ||
    item.publicationApproved !== true ||
    !text(item.value) ||
    !u ||
    !domains[device.brand].some(
      d => u.hostname === d || u.hostname.endsWith("." + d)
    ) ||
    !date(item.checkedAt) ||
    item.checkedAt > today ||
    !text(item.sourceScope)
  )
    return null;
  return {
    value: item.value,
    source: item.source,
    checkedAt: item.checkedAt,
    sourceScope: item.sourceScope,
    sourceNote: item.sourceNote,
    sourceType:
      "Manufacturer source-market reference; exact local SKU not confirmed",
    confidence: "not graded",
    researchOnly: true,
  };
}
const usable = (f: Field | null): f is Field =>
  !!f &&
  text(f.value) &&
  !!url(f.source) &&
  !/^(unknown|not verified|not documented|unavailable|—)$/i.test(
    f.value.trim()
  );
// B51 annotations identify topics in precisely the approved B50 observations.
// They are not measurements, scores, or additional review findings.
const topicIndex: Record<
  string,
  { signature: string; positive: string[]; limitation: string[] }
> = {
  "google-pixel-11": {
    signature: "2dadcc5",
    positive: ["display", "camera"],
    limitation: ["battery", "price"],
  },
  "google-pixel-11-pro": {
    signature: "35e743b",
    positive: ["battery", "camera", "ecosystem"],
    limitation: ["price"],
  },
  "google-pixel-11-pro-xl": {
    signature: "fae57e07",
    positive: ["battery", "camera"],
    limitation: ["price"],
  },
  "google-pixel-11-pro-fold": {
    signature: "b5fffd80",
    positive: ["display"],
    limitation: ["camera"],
  },
  "google-pixel-10a": {
    signature: "7b9215ae",
    positive: ["battery", "ecosystem"],
    limitation: ["camera"],
  },
  "google-pixel-10": {
    signature: "cf8b632d",
    positive: ["camera"],
    limitation: ["battery"],
  },
  "google-pixel-10-pro": {
    signature: "47d31e2",
    positive: ["ecosystem", "battery"],
    limitation: ["battery"],
  },
  "google-pixel-10-pro-xl": {
    signature: "e532cc18",
    positive: ["display", "camera", "ecosystem"],
    limitation: ["ecosystem"],
  },
  "google-pixel-9a": {
    signature: "b79ffba0",
    positive: ["display", "camera", "battery"],
    limitation: ["ecosystem"],
  },
  "google-pixel-9": {
    signature: "a6e1e948",
    positive: ["battery", "display", "camera"],
    limitation: ["price"],
  },
  "google-pixel-8a": {
    signature: "9bf30c99",
    positive: ["camera", "longevity"],
    limitation: ["battery", "camera", "longevity"],
  },
  "google-pixel-8-pro": {
    signature: "afcef2da",
    positive: ["ecosystem", "camera"],
    limitation: ["battery"],
  },
  "xiaomi-18-pro-max": {
    signature: "d2354f81",
    positive: ["camera", "display"],
    limitation: ["camera", "display"],
  },
  "xiaomi-17": {
    signature: "c77d244e",
    positive: ["battery", "camera"],
    limitation: ["price"],
  },
  "xiaomi-17-ultra": {
    signature: "a4e07381",
    positive: ["camera"],
    limitation: ["camera", "ecosystem"],
  },
  "xiaomi-17t": {
    signature: "75f73b82",
    positive: ["camera", "battery"],
    limitation: ["camera", "gaming"],
  },
  "xiaomi-redmi-note-17-5g": {
    signature: "3d755977",
    positive: ["battery", "longevity"],
    limitation: ["display", "camera"],
  },
  "xiaomi-poco-x8-pro": {
    signature: "985be1b7",
    positive: ["gaming"],
    limitation: ["ecosystem", "battery"],
  },
  "xiaomi-14": {
    signature: "da096ab1",
    positive: ["battery", "display", "camera"],
    limitation: [],
  },
  "motorola-edge-2026": {
    signature: "f23dbf0c",
    positive: ["camera"],
    limitation: ["price", "camera", "longevity"],
  },
  "motorola-moto-g-power-2026": {
    signature: "dae20f81",
    positive: ["battery", "longevity"],
    limitation: ["display", "battery"],
  },
  "motorola-razr-2026": {
    signature: "d680e88",
    positive: ["display", "battery"],
    limitation: ["camera"],
  },
  "motorola-edge-50-neo": {
    signature: "2d14d108",
    positive: ["display", "longevity", "camera"],
    limitation: ["battery"],
  },
  "xiaomi-redmi-17-4g": {
    signature: "7879b7a9",
    positive: ["battery"],
    limitation: [],
  },
  "xiaomi-17t-pro": {
    signature: "c66df66d",
    positive: ["battery", "display", "camera"],
    limitation: ["camera", "ecosystem"],
  },
  "xiaomi-redmi-note-17-pro-max-5g": {
    signature: "429609d0",
    positive: ["battery", "display"],
    limitation: ["camera"],
  },
  "xiaomi-redmi-note-17-pro-5g": {
    signature: "a7db9b51",
    positive: ["battery", "longevity"],
    limitation: ["camera"],
  },
  "xiaomi-poco-f9-ultra": {
    signature: "6bedeac5",
    positive: ["battery"],
    limitation: ["camera"],
  },
  "xiaomi-poco-f9-pro": {
    signature: "52dd2d8",
    positive: ["display", "battery"],
    limitation: ["camera", "price"],
  },
  "xiaomi-redmi-a7-pro": {
    signature: "711bc78f",
    positive: ["battery"],
    limitation: ["gaming", "battery"],
  },
  "xiaomi-15": {
    signature: "8405e730",
    positive: ["battery", "display"],
    limitation: ["camera"],
  },
  "xiaomi-redmi-note-15-pro-5g": {
    signature: "f83b205e",
    positive: ["display", "battery"],
    limitation: ["ecosystem"],
  },
  "xiaomi-redmi-note-15-pro-plus-5g": {
    signature: "40a88768",
    positive: ["longevity", "battery", "camera"],
    limitation: ["ecosystem", "camera"],
  },
  "xiaomi-poco-x8-pro-max": {
    signature: "40d31e97",
    positive: ["battery", "gaming"],
    limitation: ["camera", "ecosystem"],
  },
  "xiaomi-poco-f8-pro": {
    signature: "c6379bdc",
    positive: ["display", "battery"],
    limitation: ["camera", "ecosystem", "battery"],
  },
  "xiaomi-poco-f8-ultra": {
    signature: "8e15ea48",
    positive: ["display", "camera", "battery"],
    limitation: ["ecosystem", "display"],
  },
  "xiaomi-poco-x8s": {
    signature: "f1be6b64",
    positive: ["battery"],
    limitation: ["gaming"],
  },
  "xiaomi-poco-m8-pro-5g": {
    signature: "d3e159a5",
    positive: ["battery", "display"],
    limitation: ["ecosystem"],
  },
  "xiaomi-poco-m8-5g": {
    signature: "e1cdf233",
    positive: ["display", "battery"],
    limitation: ["display"],
  },
  "xiaomi-poco-c85": {
    signature: "d39cd46a",
    positive: ["battery", "longevity"],
    limitation: ["display"],
  },
  "nothing-phone-4b": {
    signature: "842a516f",
    positive: ["battery"],
    limitation: ["ecosystem"],
  },
  "nothing-phone-4a": {
    signature: "2bc7aa39",
    positive: ["camera", "battery", "display"],
    limitation: ["ecosystem", "longevity"],
  },
  "nothing-phone-4a-pro": {
    signature: "b1fa6054",
    positive: ["longevity", "display", "battery"],
    limitation: ["battery", "camera"],
  },
  "nothing-phone-3": {
    signature: "404f9c32",
    positive: ["camera", "battery"],
    limitation: [],
  },
  "nothing-phone-2a": {
    signature: "232c0223",
    positive: ["battery"],
    limitation: ["ecosystem", "battery"],
  },
  "nothing-phone-3a": {
    signature: "2fb1eff4",
    positive: ["battery"],
    limitation: ["battery", "ecosystem"],
  },
  "nothing-phone-3a-pro": {
    signature: "21b46f51",
    positive: ["display", "battery"],
    limitation: ["ecosystem"],
  },
  "nothing-phone-2a-plus": {
    signature: "4096f4b2",
    positive: ["ecosystem"],
    limitation: ["camera", "battery"],
  },
  "nothing-phone-1": {
    signature: "7556568c",
    positive: ["battery", "display"],
    limitation: ["battery", "ecosystem"],
  },
  "nothing-phone-2": {
    signature: "d44977c5",
    positive: ["camera", "battery"],
    limitation: ["ecosystem"],
  },
  "nothing-phone-3a-lite": {
    signature: "84ec050",
    positive: ["display", "battery", "ecosystem"],
    limitation: ["camera"],
  },
};
function signature(r: Review): string {
  let hash = 2166136261;
  for (const ch of JSON.stringify([
    r.modelId,
    r.sourceUrl,
    r.reviewDate,
    r.findingCheckedOn,
    r.positive,
    r.limitation,
    r.positiveDe,
    r.limitationDe,
  ])) {
    hash = Math.imul(hash ^ ch.codePointAt(0)!, 16777619);
  }
  return (hash >>> 0).toString(16);
}
export function b51ReviewTopics(r: Review) {
  const entry = topicIndex[r.modelId];
  return entry && entry.signature === signature(r)
    ? entry
    : { positive: [], limitation: [] };
}
const legacyPublishers: Record<string, string> = {
  "consumer-reports": "Consumer Reports",
  pcmag: "PCMag",
  which: "Which?",
  notebookcheck: "Notebookcheck",
};
function reviewEvidence(
  model: Model,
  ctx: Context,
  order: string[]
): Evidence | null {
  if (extension(model.brand)) {
    const r = ctx.reviewFor(model);
    if (
      !r ||
      r.modelId !== model.id ||
      r.brand !== model.brand ||
      r.publicationApproved !== true ||
      r.publicationScope !== "attributed-independent-summary-only" ||
      r.verdictApproved !== false ||
      r.score !== null ||
      !url(r.sourceUrl) ||
      !text(r.publisher) ||
      !date(r.reviewDate) ||
      ![r.positive, r.positiveDe, r.limitation, r.limitationDe].every(text)
    )
      return null;
    const topics = b51ReviewTopics(r);
    const dateType =
      r.reviewDateType === "updated"
        ? t("Article updated", "Artikel aktualisiert")
        : r.reviewDateType === "tested"
          ? t("Test date", "Testdatum")
          : t("Published", "Veröffentlicht");
    return {
      model,
      publisher: r.publisher,
      url: r.sourceUrl,
      date: r.reviewDate,
      dateType,
      positive: [
        { text: t(r.positive, r.positiveDe), priorities: topics.positive },
      ],
      limitation: [
        {
          text: t(r.limitation, r.limitationDe),
          priorities: topics.limitation,
        },
      ],
    };
  }
  if (model.brand !== "Apple" && model.brand !== "Samsung") return null;
  const r = ctx
    .legacyFor(model.id, ctx.region)
    .find(
      x =>
        legacyPublishers[x.publisher] &&
        !!url(x.articleUrl) &&
        date(x.publishedOn) &&
        date(x.checkedOn) &&
        x.publishedOn <= x.checkedOn &&
        x.checkedOn <= ctx.today &&
        x.findings.some(f => text(f.finding))
    );
  if (!r) return null;
  const ranked = (f: Finding) => {
    const n = order.findIndex(p => f.priorities?.includes(p));
    return n < 0 ? 99 : n;
  };
  const findings = r.findings
    .filter(f => text(f.finding))
    .slice()
    .sort((a, b) => ranked(a) - ranked(b));
  const collect = (filter: (f: Finding) => boolean) =>
    findings
      .filter(filter)
      .slice(0, 3)
      .map(f => ({
        text: t(f.finding, text(f.findingDe) ? f.findingDe : f.finding),
        priorities: (f.priorities ?? []).filter(p =>
          Object.prototype.hasOwnProperty.call(priorities, p)
        ),
      }));
  return {
    model,
    publisher: legacyPublishers[r.publisher],
    url: r.articleUrl,
    date: r.publishedOn,
    dateType: t("Published", "Veröffentlicht"),
    positive: collect(f => f.direction === "positive"),
    limitation: collect(
      f => f.direction === "negative" || f.direction === "mixed"
    ),
  };
}
const currency: Record<string, string> = { US: "USD", UK: "GBP", DE: "EUR" };
function priceContext(ctx: Context) {
  const p = ctx.referencePair;
  if (!p || p.conditional !== true || !currency[ctx.region]) return null;
  const [a, b] = [p.a, p.b];
  const valid = (r: PriceRow) =>
    r.market === ctx.region &&
    r.currency === currency[ctx.region] &&
    Number.isFinite(r.amount) &&
    r.amount > 0 &&
    Number.isInteger(r.storageGB) &&
    r.storageGB > 0 &&
    ["new", "refurbished"].includes(r.track) &&
    ["manufacturer-new", "local-single-source", "overseas-converted"].includes(
      r.kind
    ) &&
    date(r.observedOn) &&
    date(r.checkedOn) &&
    date(r.validThrough) &&
    r.observedOn <= r.checkedOn &&
    r.checkedOn <= ctx.today &&
    ctx.today <= r.validThrough;
  if (
    !valid(a) ||
    !valid(b) ||
    a.storageGB !== b.storageGB ||
    a.track !== b.track ||
    Math.abs(Date.parse(a.observedOn) - Date.parse(b.observedOn)) >
      7 * 86400000 ||
    (a.track === "refurbished" && (!a.grade || a.grade !== b.grade))
  )
    return null;
  const local =
    !p.overseas &&
    [a, b].every(
      r => r.kind !== "overseas-converted" && r.sourceMarket === ctx.region
    );
  return { a, b, local };
}
export function qualitativePhoneVerdictB51(ctx: Context) {
  const a = ctx.primary,
    b = ctx.alternative;
  const order = [
    ...new Set(
      ctx.priorities.filter(p =>
        Object.prototype.hasOwnProperty.call(priorities, p)
      )
    ),
  ].slice(0, 5);
  const keys = [
    ...new Set([
      ...order.flatMap(p => priorities[p].fields),
      "display",
      "refresh",
      "cameras",
      "battery",
      "chipset",
      "storage",
      "charging",
    ]),
  ];
  const facts = keys
    .flatMap(key => {
      const x = ctx.field(a, key),
        y = ctx.field(b, key);
      return usable(x) &&
        usable(y) &&
        x.value.trim().toLowerCase() !== y.value.trim().toLowerCase()
        ? [
            {
              key,
              label: fieldNames[key],
              a: x,
              b: y,
              referenceOnly: !!x.researchOnly || !!y.researchOnly,
            },
          ]
        : [];
    })
    .slice(0, 5);
  const sources = [a, b].map(model => ({
    model,
    evidence: reviewEvidence(model, ctx, order),
  }));
  const coverage = sources.filter(s => !!s.evidence).length;
  const price = priceContext(ctx);
  const money = (amount: number, lang: "en" | "de" = "en") =>
    new Intl.NumberFormat(
      lang === "de"
        ? "de-DE"
        : ctx.region === "US"
          ? "en-US"
          : ctx.region === "UK"
            ? "en-GB"
            : "en-IE",
      { style: "currency", currency: currency[ctx.region] }
    ).format(amount);
  const budget =
    ctx.buying &&
    typeof ctx.budget === "number" &&
    Number.isFinite(ctx.budget) &&
    ctx.budget > 0
      ? ctx.budget
      : null;
  let priceText = t(
    "No current same-storage comparable price pair for this market. No price advantage or budget fit established.",
    "Kein aktuelles vergleichbares Preispaar mit gleichem Speicher für diesen Markt. Kein Preisvorteil oder Budget-Fit belegt."
  );
  let headline = t(
    "Compare documented strengths and limitations",
    "Dokumentierte Stärken und Einschränkungen vergleichen"
  );
  let advice = t(
    "Use the evidence below against your priorities. Separate reviews do not establish a head-to-head winner. Verify the exact local configuration and actual offer before buying.",
    "Die Belege unten anhand Ihrer Prioritäten prüfen. Einzeltests belegen keinen direkten Sieger. Vor dem Kauf lokale Variante und tatsächliches Angebot prüfen."
  );
  if (!ctx.buying) {
    headline = t(
      "Explore the documented differences",
      "Dokumentierte Unterschiede erkunden"
    );
    advice = t(
      "Compare the recorded improvements and limitations. A newer model or higher specification alone does not establish a worthwhile upgrade. Keep an existing phone unless a useful, evidenced change justifies replacement.",
      "Dokumentierte Verbesserungen und Einschränkungen vergleichen. Ein neueres Modell oder höhere Spezifikation allein rechtfertigt kein Upgrade. Ein vorhandenes Gerät behalten, solange kein belegter, nützlicher Unterschied den Wechsel rechtfertigt."
    );
  }
  if (price) {
    const x = price.a,
      y = price.b,
      capacity = x.storageGB + " GB",
      track =
        x.track === "new"
          ? t("new", "neu")
          : t("refurbished", "generalüberholt");
    const dated = t(
      a.name +
        ": " +
        money(x.amount) +
        " (" +
        x.observedOn +
        "); " +
        b.name +
        ": " +
        money(y.amount) +
        " (" +
        y.observedOn +
        "); " +
        capacity +
        " · " +
        track.en +
        ".",
      a.name +
        ": " +
        money(x.amount, "de") +
        " (" +
        x.observedOn +
        "); " +
        b.name +
        ": " +
        money(y.amount, "de") +
        " (" +
        y.observedOn +
        "); " +
        capacity +
        " · " +
        track.de +
        "."
    );
    priceText = price.local
      ? t(
          dated.en +
            " Dated local references only; actual checkout, availability and warranty must be confirmed.",
          dated.de +
            " Nur datierte lokale Richtpreise; Kaufpreis, Verfügbarkeit und Garantie prüfen."
        )
      : t(
          dated.en +
            " At least one overseas conversion or non-local reference: comparison context only, not a local offer, saving or budget conclusion.",
          dated.de +
            " Mindestens eine Auslandsumrechnung oder nichtlokale Referenz: nur Vergleichskontext, kein lokales Kaufangebot, Sparvorteil oder Budgetnachweis."
        );
    if (price.local && ctx.buying) {
      const overA = budget !== null && x.amount > budget,
        overB = budget !== null && y.amount > budget;
      const cheaper = x.amount < y.amount ? a : y.amount < x.amount ? b : null;
      if (overA && overB) {
        headline = t(
          "Both dated local references exceed your budget",
          "Beide datierten lokalen Richtpreise überschreiten Ihr Budget"
        );
        advice = t(
          "Do not stretch your budget for a specification alone. Look for a suitable actual offer within budget or another model.",
          "Das Budget nicht allein wegen einer Spezifikation überschreiten. Ein geeignetes tatsächliches Angebot im Budget oder ein anderes Modell suchen."
        );
      } else if (overA !== overB) {
        const within = overA ? b : a;
        headline = t(
          within.name + " — conditional budget starting point",
          within.name + " – bedingter Ausgangspunkt im Budget"
        );
        advice = t(
          "Its dated local reference is within your budget; the other is above it. Check all essential needs and confirm the actual total purchase price; suitability is not yet established.",
          "Sein datierter lokaler Richtpreis liegt im Budget, der andere darüber. Alle wesentlichen Anforderungen und tatsächlichen Gesamtkaufpreis prüfen; Eignung ist noch nicht belegt."
        );
      } else if (order.includes("price") && cheaper) {
        headline = t(
          cheaper.name + " — lower dated local reference",
          cheaper.name + " – niedrigerer datierter lokaler Richtpreis"
        );
        advice = t(
          "Start here only if it meets your essential needs. Pay more only for a useful, evidenced benefit. This is price context, not a value score or an overall winner.",
          "Nur als Ausgangspunkt nutzen, wenn wesentliche Anforderungen erfüllt sind. Mehr nur für belegten, nützlichen Vorteil bezahlen. Dies ist Preiskontext, keine Preis-Leistungs-Wertung und kein Gesamtsieger."
        );
      }
    }
  }
  if (ctx.buying && (!price || !price.local)) {
    advice = t(
      advice.en +
        " Obtain comparable local purchase prices before judging affordability.",
      advice.de +
        " Vergleichbare lokale Kaufpreise vor einer Budgetentscheidung einholen."
    );
  }
  if (!order.length)
    advice = t(
      advice.en +
        " Choose your priorities to make the comparison personally useful.",
      advice.de +
        " Wählen Sie Ihre Prioritäten für einen persönlich relevanten Vergleich."
    );
  else
    advice = t(
      advice.en + " Check every selected priority below, in your order.",
      advice.de + " Jede gewählte Priorität unten in Ihrer Reihenfolge prüfen."
    );
  return {
    headline,
    advice,
    priceText,
    facts,
    sources,
    coverage,
    order,
    scope: t(
      "Conditional qualitative guidance · not an approved numerical score or unconditional purchase recommendation.",
      "Bedingte qualitative Orientierung · keine freigegebene Zahlenwertung oder uneingeschränkte Kaufempfehlung."
    ),
  };
}
type Result = ReturnType<typeof qualitativePhoneVerdictB51>;
export function renderB51ReviewContext(
  result: Result,
  localize: (en: string, de: string) => string
): string {
  const l = (v: Text) => localize(v.en, v.de); // Existing bilingual renderer escapes text and returns language spans.
  const summary = (observations: Observation[], label: Text) =>
    observations
      .map(o => "<p><strong>" + l(label) + ":</strong> " + l(o.text) + "</p>")
      .join("");
  return result.sources
    .map(
      ({ model, evidence: e }) =>
        '<div data-b51-review-model="' +
        esc(model.id) +
        '"><p><strong>' +
        esc(model.name) +
        "</strong></p>" +
        (!e
          ? "<p>" +
            l(
              t(
                "No approved independent observation available in this source panel.",
                "Keine freigegebene unabhängige Beobachtung in dieser Quellengruppe verfügbar."
              )
            ) +
            "</p>"
          : '<p><a href="' +
            esc(e.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(e.publisher) +
            " ↗</a> · " +
            l(e.dateType) +
            " " +
            esc(e.date) +
            "</p>" +
            summary(e.positive, t("Reported strength", "Berichtete Stärke")) +
            summary(
              e.limitation,
              t(
                "Reported limitation / caveat",
                "Berichtete Einschränkung / Vorbehalt"
              )
            ) +
            (!e.positive.length || !e.limitation.length
              ? "<p>" +
                l(
                  t(
                    "Other strengths or limitations remain unconfirmed.",
                    "Weitere Stärken oder Einschränkungen sind nicht bestätigt."
                  )
                ) +
                "</p>"
              : "")) +
        "</div>"
    )
    .join("");
}
export function renderB51PriorityContext(
  result: Result,
  localize: (en: string, de: string) => string
): string {
  const l = (v: Text) => localize(v.en, v.de); // Existing bilingual renderer escapes text and returns language spans.
  return (
    "<section data-b51-priorities><h4>" +
    l(
      t("Your priorities · evidence checks", "Ihre Prioritäten · Belegprüfung")
    ) +
    "</h4>" +
    (result.order.length
      ? result.order
          .map(
            (p, i) =>
              '<p data-b51-priority="' +
              esc(p) +
              '"><strong>' +
              String(i + 1) +
              ". " +
              l(priorities[p].label) +
              "</strong><br>" +
              l(priorities[p].question) +
              "<br>" +
              result.sources
                .map(({ model, evidence: e }) => {
                  const pos = !!e?.positive.some(o => o.priorities.includes(p)),
                    neg = !!e?.limitation.some(o => o.priorities.includes(p));
                  const context =
                    pos && neg
                      ? t(
                          "reported strength and limitation",
                          "berichtete Stärke und Einschränkung"
                        )
                      : pos
                        ? t(
                            "related reported strength",
                            "zugehörige berichtete Stärke"
                          )
                        : neg
                          ? t(
                              "related reported limitation",
                              "zugehörige berichtete Einschränkung"
                            )
                          : t(
                              "no classified review finding",
                              "kein zugeordneter Testbefund"
                            );
                  return esc(model.name) + ": " + l(context);
                })
                .join("<br>") +
              "</p>"
          )
          .join("")
      : "<p>" +
        l(t("No priorities selected.", "Keine Prioritäten gewählt.")) +
        "</p>") +
    "<small>" +
    l(
      t(
        "Topic labels refer to source observations, not validated priority ratings. Missing evidence is not a negative rating. Historical review price comments are not current offers.",
        "Themen beziehen sich auf Quellenbeobachtungen, nicht validierte Prioritätswertungen. Fehlende Belege sind keine negative Wertung. Historische Testpreisangaben sind keine aktuellen Angebote."
      )
    ) +
    "</small></section>"
  );
}
