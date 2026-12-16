
export const BASE = "/phones/reviews";

export type ModeId = "generations" | "brands" | "value" | "match";

export type ExplorerProfileId =
  | "student"
  | "professional"
  | "creator"
  | "enthusiast"
  | "other";

export type WhoId = "adult" | "under13" | "teen" | "young";

export type PriorityId =
  | "price"
  | "battery"
  | "camera"
  | "ecosystem"
  | "display"
  | "longevity"
  | "storage"
  | "gaming";

export type RegionId = "US" | "UK" | "DE" | "FR" | "IT" | "ES";

export type FitLevel =
  | "strong"
  | "adequate"
  | "limited"
  | "unverified";

export const MODES = [
  {
    id: "generations",
    label: "Explore & Compare",
    desc: "Explore generations, specifications and alternatives",
    icon: "🔎",
  },
  {
    id: "brands",
    label: "Explore & Compare",
    desc: "Explore generations, specifications and alternatives",
    icon: "🔎",
  },
  {
    id: "value",
    label: "Explore & Compare",
    desc: "Understand improvements and value",
    icon: "🔎",
  },
  {
    id: "match",
    label: "Help Me Choose",
    desc: "Find a product for your priorities and budget",
    icon: "🎯",
  },
] as const;

export const WHO = [
  {
    id: "adult",
    label: "Adult, 26 or over",
    emphasis:
      "Personal priorities, usability, productivity, accessibility and long-term value.",
    icon: "🧑",
  },
  {
    id: "under13",
    label: "Parent, child under 13",
    emphasis:
      "A parent or guardian decision: parental controls, safety, durability and suitability.",
    icon: "👪",
  },
  {
    id: "teen",
    label: "Teenager, 13 to 17",
    emphasis:
      "Digital safety, parental oversight, learning and balanced performance.",
    icon: "🎒",
  },
  {
    id: "young",
    label: "Young person, 18 to 25",
    emphasis: "Budget, study, gaming, cameras and productivity.",
    icon: "🎓",
  },
] as const;

export const PRIORITIES = [
  { id: "price", label: "Price & value", icon: "💰" },
  { id: "battery", label: "Battery", icon: "🔋" },
  { id: "camera", label: "Camera", icon: "📷" },
  { id: "ecosystem", label: "Brand & ecosystem", icon: "🌐" },
  { id: "display", label: "Display", icon: "📱" },
  { id: "longevity", label: "Longevity & updates", icon: "🔄" },
  { id: "storage", label: "Storage", icon: "💾" },
  { id: "gaming", label: "Gaming", icon: "🎮" },
] as const;

export const MAX_PRIORITIES = 5;

// PREF-V2-P01: Detailed visitor priority preferences.
// Stable IDs are shared by English and German interfaces.

export const PRIORITY_DETAILS = {
  price: [
    {
      id: "lowest-price",
      en: "Lowest possible purchase price",
      de: "Möglichst niedriger Kaufpreis",
    },
    {
      id: "balanced-value",
      en: "Best balance of price and features",
      de: "Bestes Verhältnis von Preis und Ausstattung",
    },
    {
      id: "long-term-value",
      en: "Willing to pay more for longer-term value",
      de: "Mehr bezahlen für langfristigen Nutzen",
    },
  ],
  battery: [
    {
      id: "everyday-battery",
      en: "Reliable battery for everyday use",
      de: "Zuverlässiger Akku für den Alltag",
    },
    {
      id: "extended-battery",
      en: "Extended battery life for heavy use or travel",
      de: "Lange Akkulaufzeit für intensive Nutzung oder Reisen",
    },
    {
      id: "fast-charging",
      en: "Fast and convenient charging",
      de: "Schnelles und bequemes Laden",
    },
  ],
  camera: [
    {
      id: "family-camera",
      en: "Family photographs and video calls",
      de: "Familienfotos und Videoanrufe",
    },
    {
      id: "quality-camera",
      en: "High-quality photographs, including at night",
      de: "Hochwertige Fotos, auch bei Nacht",
    },
    {
      id: "advanced-camera",
      en: "Advanced photography and video recording",
      de: "Anspruchsvolle Fotografie und Videoaufnahmen",
    },
  ],
  ecosystem: [
    {
      id: "familiar-brand",
      en: "Prefer my existing or familiar brand",
      de: "Meine bisherige oder vertraute Marke bevorzugen",
    },
    {
      id: "device-compatibility",
      en: "Compatibility with my other devices",
      de: "Kompatibilität mit meinen anderen Geräten",
    },
    {
      id: "open-brands",
      en: "Open to other brands offering better value",
      de: "Offen für andere Marken mit besserem Preis-Leistungs-Verhältnis",
    },
  ],
  display: [
    {
      id: "comfortable-reading",
      en: "Clear and comfortable reading",
      de: "Klares und angenehmes Lesen",
    },
    {
      id: "smooth-display",
      en: "Smooth scrolling and entertainment",
      de: "Flüssiges Scrollen und Unterhaltung",
    },
    {
      id: "premium-display",
      en: "Premium display quality and outdoor visibility",
      de: "Hochwertiges Display und gute Lesbarkeit im Freien",
    },
  ],
  longevity: [
    {
      id: "everyday-security",
      en: "Reliable and secure everyday use",
      de: "Zuverlässige und sichere Alltagsnutzung",
    },
    {
      id: "long-support",
      en: "Longer software and security support",
      de: "Längere Software- und Sicherheitsunterstützung",
    },
    {
      id: "future-technology",
      en: "Latest technology for future needs",
      de: "Aktuelle Technik für zukünftige Anforderungen",
    },
  ],
  storage: [
    {
      id: "essential-storage",
      en: "Everyday applications and essential files",
      de: "Alltags-Apps und wichtige Dateien",
    },
    {
      id: "family-storage",
      en: "Family photographs, videos and documents",
      de: "Familienfotos, Videos und Dokumente",
    },
    {
      id: "large-storage",
      en: "Large games, files and high-resolution videos",
      de: "Große Spiele, Dateien und hochauflösende Videos",
    },
  ],
  gaming: [
    {
      id: "everyday-performance",
      en: "Smooth everyday performance",
      de: "Flüssige Leistung im Alltag",
    },
    {
      id: "balanced-performance",
      en: "Multitasking and occasional gaming",
      de: "Multitasking und gelegentliches Spielen",
    },
    {
      id: "advanced-performance",
      en: "Demanding games and intensive applications",
      de: "Anspruchsvolle Spiele und intensive Anwendungen",
    },
  ],
} as const satisfies Record<
  PriorityId,
  readonly { id: string; en: string; de: string }[]
>;

// These categories represent alternative requirement levels.
// All other categories allow compatible multiple selections.

export const SINGLE_CHOICE_PRIORITIES: readonly PriorityId[] = [
  "price",
  "storage",
  "gaming",
];

// Validate detailed preferences against selected main priorities.
// Unknown IDs, duplicates and orphaned preferences are discarded.

export function normalizePriorityDetails(
  values: readonly string[],
  priorities: readonly PriorityId[]
): string[] {
  const result: string[] = [];
  const selected = [...new Set(priorities)]
    .filter(id => PRIORITIES.some(priority => priority.id === id))
    .slice(0, MAX_PRIORITIES);

  for (const priority of selected) {
    const valid = PRIORITY_DETAILS[priority]
      .map(option => option.id)
      .filter(id => values.includes(id));

    result.push(
      ...(SINGLE_CHOICE_PRIORITIES.includes(priority)
        ? valid.slice(0, 1)
        : valid)
    );
  }

  return result;
}

// Return a localized preference label for future Verdict presentation.

export function priorityDetailLabel(
  id: string,
  lang: "en" | "de" = "en"
): string {
  for (const priority of PRIORITIES) {
    const option = PRIORITY_DETAILS[priority.id].find(
      item => item.id === id
    );

    if (option) return option[lang];
  }

  return "";
}

// Return validated, ranked preferences for the future TAB and Verdict engines.

export function rankedPriorityProfile(
  state: Partial<FlowState>,
  lang: "en" | "de" = "en"
) {
  const priorities = [...new Set(state.prio ?? [])]
    .filter(id => PRIORITIES.some(priority => priority.id === id))
    .slice(0, MAX_PRIORITIES);

  const details = normalizePriorityDetails(
    state.prioDetails ?? [],
    priorities
  );

  return priorities.map((id, index) => ({
    id,
    rank: index + 1,
    details: PRIORITY_DETAILS[id]
      .filter(option => details.includes(option.id))
      .map(option => ({
        id: option.id,
        label: option[lang],
      })),
  }));
}

export const REGIONS = [
  { id: "US", label: "United States", currency: "USD", symbol: "$" },
  { id: "UK", label: "United Kingdom", currency: "GBP", symbol: "£" },
  { id: "DE", label: "Germany", currency: "EUR", symbol: "€" },
  { id: "FR", label: "France", currency: "EUR", symbol: "€" },
  { id: "IT", label: "Italy", currency: "EUR", symbol: "€" },
  { id: "ES", label: "Spain", currency: "EUR", symbol: "€" },
] as const;

export const CATEGORIES = ["phones", "tablets", "wearables"] as const;

// ONOCRA_PHONE_B48_ACTIVE

export const BRANDS = [
  "Apple",
  "Samsung",
  "Google",
  "Xiaomi",
  "Motorola",
  "Nothing",
] as const;

export interface FlowState {
  mode: ModeId | "";
  explorer: ExplorerProfileId | "";
  who: WhoId | "";
  intent: "researching" | "buying" | "";
  prio: PriorityId[];

  // PREF-V2-P01: Optional for backward compatibility.
  prioDetails?: string[];

  cat: string;
  brand: string;
  brands: string[];
  region: RegionId;
  budget: number | null;
  model: string;
  compare: string[];
  priceCondition?: "new" | "refurbished";
  from?: "gallery";
  storageGB?: number;
  purchase?: "new" | "upgrade";
  journey?: "explore" | "buy";
  purpose?: string;
  lang?: "en" | "de";
}

const has = <T extends string>(
  list: readonly { id: T }[],
  v: string | null
): v is T => !!v && list.some(x => x.id === v);

const uniq = (values: string[]) => [...new Set(values)];

export function readState(search: string): FlowState {
  const p = new URLSearchParams(search);

  const mode = p.get("mode"),
    who = p.get("who"),
    intent = p.get("intent"),
    region = p.get("region");

  const budgetRaw = Number(p.get("budget"));
  const storageRaw = p.get("storageGB") || "";
  const purchase = p.get("purchase");
  const journey = p.get("journey");
  const lang = p.get("lang");
  const legacyBrand = p.get("brand");

  const brands = uniq(
    (
      p.get("brands")?.split(",") ??
      (legacyBrand && legacyBrand !== "all" ? [legacyBrand] : [])
    ).filter(b => (BRANDS as readonly string[]).includes(b))
  );

  // Read and validate the ranked main priorities.

  const priorities = uniq(
    (p.get("prio") || "").split(",").filter(x => has(PRIORITIES, x))
  ).slice(0, MAX_PRIORITIES) as PriorityId[];

  // Read the detailed visitor preferences.

  const priorityDetails = normalizePriorityDetails(
    (p.get("prioDetails") || "").split(","),
    priorities
  );

  return {
    mode: has(MODES, mode) ? mode : "",

    explorer: (
      ["student", "professional", "creator", "enthusiast", "other"] as string[]
    ).includes(p.get("explorer") || "")
      ? (p.get("explorer") as ExplorerProfileId)
      : "",

    who: has(WHO, who) ? who : "",

    intent: intent === "buying" || intent === "researching" ? intent : "",

    prio: priorities,

    prioDetails: priorityDetails,

    cat: (CATEGORIES as readonly string[]).includes(p.get("cat") || "")
      ? p.get("cat")!
      : "phones",

    brand: brands.length === 1 ? brands[0] : "all",

    brands,

    region: has(REGIONS, region) ? region : "DE",

    priceCondition:
      p.get("priceCondition") === "refurbished" ? "refurbished" : "new",

    budget: Number.isFinite(budgetRaw) && budgetRaw > 0 ? budgetRaw : null,

    model: (p.get("model") || "").slice(0, 120),

    from: p.get("from") === "gallery" ? "gallery" : undefined,

    storageGB:
      /^\d{1,5}$/.test(storageRaw) && Number(storageRaw) > 0
        ? Number(storageRaw)
        : undefined,

    purchase:
      purchase === "new" || purchase === "upgrade" ? purchase : undefined,

    journey: journey === "explore" || journey === "buy" ? journey : undefined,

    purpose: (p.get("purpose") || "").slice(0, 140),

    lang: lang === "en" || lang === "de" ? lang : undefined,

    compare: uniq((p.get("compare") || "").split(",").filter(Boolean)).slice(
      0,
      2
    ),
  };
}

export function toQuery(s: Partial<FlowState>): string {
  const p = new URLSearchParams();

  if (s.mode) p.set("mode", s.mode);

  if (s.explorer) p.set("explorer", s.explorer);

  if (s.who) p.set("who", s.who);

  if (s.intent) p.set("intent", s.intent);

  // Preserve ranked main priorities.

  const priorities = [...new Set(s.prio ?? [])]
    .filter(id => PRIORITIES.some(priority => priority.id === id))
    .slice(0, MAX_PRIORITIES);

  if (priorities.length) {
    p.set("prio", priorities.join(","));
  }

  // PREF-V2-P01: Preserve detailed preferences across comparison steps.

  const details = normalizePriorityDetails(
    s.prioDetails ?? [],
    priorities
  );

  if (details.length) {
    p.set("prioDetails", details.join(","));
  }

  if (s.cat && s.cat !== "phones") p.set("cat", s.cat);

  if (s.brands?.length) p.set("brands", uniq(s.brands).join(","));
  else if (s.brand && s.brand !== "all") p.set("brand", s.brand);

  if (s.region) p.set("region", s.region);

  if (s.priceCondition === "refurbished")
    p.set("priceCondition", "refurbished");

  if (s.budget != null && s.budget > 0)
    p.set("budget", String(s.budget));

  if (s.model) {
    p.set("model", s.model);

    if (s.from === "gallery") p.set("from", s.from);

    if (
      typeof s.storageGB === "number" &&
      Number.isInteger(s.storageGB) &&
      s.storageGB > 0 &&
      s.storageGB <= 99999
    )
      p.set("storageGB", String(s.storageGB));
  }

  if (s.purchase) p.set("purchase", s.purchase);

  if (s.journey) p.set("journey", s.journey);

  if (s.purpose) p.set("purpose", s.purpose.slice(0, 140));

  if (s.lang) p.set("lang", s.lang);

  if (s.compare?.length)
    p.set(
      "compare",
      uniq(s.compare.filter(id => id !== s.model))
        .slice(0, 2)
        .join(",")
    );

  const q = p.toString();

  return q ? `?${q}` : "";
}

export const stepUrl = (
  step: "who" | "priorities" | "models" | "verdict",
  s: Partial<FlowState>
) => `${BASE}/${step}/${toQuery(s)}`;

export const regionInfo = (id: RegionId) =>
  REGIONS.find(r => r.id === id) ?? REGIONS[0];

export const priorityLabel = (id: string) =>
  PRIORITIES.find(x => x.id === id)?.label ?? id;

// Existing assessment methodology retained.
// Detailed preferences will be interpreted separately by the
// future personalized Verdict and TAB integration.

const RANK_WEIGHT = [5, 4, 3, 2, 1];

const LEVEL_VALUE: Record<FitLevel, number> = {
  strong: 1,
  adequate: 0.6,
  limited: 0.2,
  unverified: 0,
};

export type FitBand =
  | "strong"
  | "partial"
  | "weak"
  | "insufficient";

export interface FitResult {
  band: FitBand;
  label: string;
  evidenced: number;
  total: number;
  rank: number;
  perPriority: { id: PriorityId; level: FitLevel }[];
}

export function fitFor(
  fit: Partial<Record<PriorityId, FitLevel>>,
  prio: PriorityId[]
): FitResult {
  const per = prio.map(id => ({
    id,
    level: (fit[id] ?? "unverified") as FitLevel,
  }));

  let got = 0,
    max = 0,
    known = 0;

  per.forEach((x, i) => {
    const w = RANK_WEIGHT[i] ?? 1;

    max += w;

    if (x.level !== "unverified") {
      known++;
      got += w * LEVEL_VALUE[x.level];
    }
  });

  const ratio = max ? got / max : 0;

  let band: FitBand = "insufficient";

  if (prio.length && known / prio.length >= 0.5)
    band = ratio >= 0.7 ? "strong" : ratio >= 0.4 ? "partial" : "weak";

  const label = {
    strong: "Strong fit",
    partial: "Partial fit",
    weak: "Weak fit",
    insufficient: "Not enough evidence",
  }[band];

  return {
    band,
    label,
    evidenced: known,
    total: prio.length,
    rank: ratio,
    perPriority: per,
  };
}

export const esc = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );

export function money(region: RegionId, amount: number | undefined) {
  if (amount == null) return null;

  const r = regionInfo(region);

  return `${r.symbol}${amount.toLocaleString("en-US")}`;
}
