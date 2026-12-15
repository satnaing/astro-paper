// Independent measured results, not ONOCRA ratings or approved B52 evidence.
export const B53_METHODS = {
  single: {
    en: "Geekbench 6.7 · single-core (published table)",
    de: "Geekbench 6.7 · Einzelkern (Quelltabelle)",
    unit: "pts",
  },
  multi: {
    en: "Geekbench 6.7 · multi-core (published table)",
    de: "Geekbench 6.7 · Mehrkern (Quelltabelle)",
    unit: "pts",
  },
  gpu: {
    en: "3DMark Wild Life Extreme Unlimited",
    de: "3DMark Wild Life Extreme Unlimited",
    unit: "pts",
  },
  wifi: {
    en: "Wi-Fi browsing · v1.3 (rounded hours)",
    de: "WLAN-Surfen · v1.3 (gerundete Stunden)",
    unit: "h",
  },
  wifi_unspecified: {
    en: "Wi-Fi browsing · revision unconfirmed",
    de: "WLAN-Surfen · Testversion nicht bestätigt",
    unit: "h",
  },
} as const;
type Metric = keyof typeof B53_METHODS;
type Observation = {
  value: number;
  sourceUrl: string;
  testedConfiguration: string;
};
type Model = {
  modelId: string;
  brand: string;
  catalogueName: string;
  measurements: Partial<Record<Metric, Observation>>;
};
type Ledger = {
  schema: string;
  checkedOn: string;
  sourcePublisher: string;
  scope: string;
  models: Model[];
};
type DeviceLike = { id: string; brand: string; name: string };
type Translate = (en: string, de: string) => string;
const brands = ["Apple", "Samsung", "Google", "Xiaomi", "Motorola", "Nothing"];
const h = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );
const nonempty = (s: unknown): s is string =>
  typeof s === "string" && s.trim().length > 0 && s.length <= 220;
export const b53Source = (v: unknown): boolean => {
  if (typeof v !== "string") return false;
  try {
    const u = new URL(v);
    return (
      u.protocol === "https:" &&
      u.hostname === "www.notebookcheck.net" &&
      !u.username &&
      !u.password &&
      !u.port &&
      !u.search &&
      !u.hash &&
      /^\/[A-Za-z0-9._-]+\.\d+\.0\.html$/.test(u.pathname)
    );
  } catch {
    return false;
  }
};
const metricKeys = Object.keys(B53_METHODS) as Metric[];
export function b53Validate(raw: unknown): raw is Ledger {
  if (!raw || typeof raw !== "object") return false;
  const d = raw as Ledger;
  if (
    d.schema !== "ONOCRA-B53-MEASUREMENTS" ||
    d.sourcePublisher !== "Notebookcheck" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(d.checkedOn) ||
    !Number.isFinite(Date.parse(d.checkedOn)) ||
    !Array.isArray(d.models) ||
    !d.models.length
  )
    return false;
  const ids = new Set<string>();
  for (const m of d.models) {
    if (
      !m ||
      !nonempty(m.modelId) ||
      ids.has(m.modelId) ||
      !brands.includes(m.brand) ||
      !nonempty(m.catalogueName) ||
      !m.measurements ||
      typeof m.measurements !== "object"
    )
      return false;
    ids.add(m.modelId);
    if (
      !m.measurements.single ||
      !m.measurements.multi ||
      (m.measurements.wifi && m.measurements.wifi_unspecified)
    )
      return false;
    for (const [k, o] of Object.entries(m.measurements)) {
      if (
        !metricKeys.includes(k as Metric) ||
        !o ||
        !Number.isFinite(o.value) ||
        o.value <= 0 ||
        !b53Source(o.sourceUrl) ||
        !nonempty(o.testedConfiguration)
      )
        return false;
      if (
        k.startsWith("wifi")
          ? o.value > 200
          : !Number.isInteger(o.value) || o.value > 100000
      )
        return false;
      if (
        Object.keys(o).sort().join(",") !==
        "sourceUrl,testedConfiguration,value"
      )
        return false;
    }
  }
  return true;
}
export function b53Index(raw: unknown): Map<string, Model> {
  return b53Validate(raw)
    ? new Map(raw.models.map(m => [m.modelId, m]))
    : new Map();
}
export function b53For(
  index: Map<string, Model>,
  d: DeviceLike
): Model | undefined {
  const m = index.get(d.id);
  return m?.brand === d.brand ? m : undefined;
}
export function b53Inventory(raw: unknown, devices: DeviceLike[]) {
  const index = b53Index(raw);
  const byBrand = Object.fromEntries(
    brands.map(b => [b, { catalogue: 0, measured: 0, observations: 0 }])
  );
  let count = 0,
    observations = 0;
  for (const d of devices) {
    if (!byBrand[d.brand]) continue;
    byBrand[d.brand].catalogue++;
    const m = b53For(index, d);
    if (!m) continue;
    count++;
    byBrand[d.brand].measured++;
    const n = Object.keys(m.measurements).length;
    observations += n;
    byBrand[d.brand].observations += n;
  }
  return {
    models: count,
    observations,
    byBrand,
    unmatched: [...index.keys()].filter(
      id => !devices.some(d => d.id === id && b53For(index, d))
    ),
  };
}
export function renderB53Measurements(
  index: Map<string, Model>,
  a: DeviceLike,
  b: DeviceLike,
  region: string,
  t: Translate,
  checkedOn: string
): string {
  const aa = b53For(index, a),
    bb = b53For(index, b);
  const value = (d: DeviceLike, m: Model | undefined, k: Metric) => {
    const o = m?.measurements[k];
    if (!o)
      return (
        '<div class="b53-observation" data-b53-model="' +
        h(d.id) +
        '"><b>' +
        h(d.name) +
        "</b><small>" +
        t("No checked result", "Kein geprüfter Messwert") +
        "</small></div>"
      );
    const rendered =
      B53_METHODS[k].unit === "h" ? o.value.toFixed(1) : String(o.value);
    return (
      '<div class="b53-observation" data-b53-model="' +
      h(d.id) +
      '" data-b53-value="' +
      h(o.value) +
      '"><b>' +
      h(d.name) +
      " · " +
      h(rendered) +
      " " +
      h(B53_METHODS[k].unit) +
      "</b><small>" +
      h(o.testedConfiguration) +
      '</small><a href="' +
      h(o.sourceUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      t("Notebookcheck test table", "Notebookcheck-Testtabelle") +
      " ↗</a></div>"
    );
  };
  const rows = metricKeys.filter(
    k => aa?.measurements[k] || bb?.measurements[k]
  );
  return (
    '<details class="b53-panel" data-b53-measurements data-no-translate data-b53-primary="' +
    h(a.id) +
    '" data-b53-alternative="' +
    h(b.id) +
    '"><summary>' +
    t(
      "Independent lab measurements · B53",
      "Unabhängige Labormesswerte · B53"
    ) +
    "</summary><p>" +
    t(
      "Source tables checked " +
        checkedOn +
        ". Results describe the tested hardware only; " +
        region +
        " retail variant and exact benchmark app builds are not confirmed.",
      "Quelltabellen geprüft am " +
        checkedOn +
        ". Ergebnisse gelten nur für die getestete Hardware; " +
        region +
        "-Handelsvariante und genaue Benchmark-App-Versionen sind nicht bestätigt."
    ) +
    "</p>" +
    (rows.length
      ? rows
          .map(
            k =>
              '<section class="b53-metric" data-b53-metric="' +
              k +
              '"><strong>' +
              t(B53_METHODS[k].en, B53_METHODS[k].de) +
              '</strong><div class="b53-pair">' +
              value(a, aa, k) +
              value(b, bb, k) +
              "</div></section>"
          )
          .join("")
      : "<p>" +
        t(
          "No B53 measurements collected for these models yet.",
          "Für diese Modelle liegen noch keine B53-Messwerte vor."
        ) +
        "</p>") +
    "<p>" +
    t(
      "Raw test observations, not ONOCRA points. Browser, OS, cooling and test configuration may differ. No cross-version delta, local-SKU assertion or GL/VM/combined score is approved by this evidence.",
      "Rohmesswerte, keine ONOCRA-Punkte. Browser, Betriebssystem, Kühlung und Testkonfiguration können abweichen. Diese Daten bestätigen weder versionsübergreifende Differenzen noch lokale Varianten oder GL-/VM-/Gesamtwertungen."
    ) +
    "</p></details>"
  );
}
