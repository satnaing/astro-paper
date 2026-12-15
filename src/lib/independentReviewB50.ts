// ONOCRA_B51_REVIEW_CONTEXT — qualitative context only; original data gate unchanged.
// ONOCRA B50 — source-attributed narrative only. No review-derived score or verdict.
import rawReviews from "../data/phones/otherPhoneReviewsB45.json";

const SCOPE = "attributed-independent-summary-only";
const brands = new Set(["Google", "Xiaomi", "Motorola", "Nothing"]);
const publishers: Record<string, string> = {
  "www.notebookcheck.net": "Notebookcheck",
  "www.techradar.com": "TechRadar",
  "www.tomsguide.com": "Tom's Guide",
  "www.gadgets360.com": "Gadgets 360",
  "www.theguardian.com": "The Guardian",
  "www.techadvisor.com": "Tech Advisor",
  "www.androidauthority.com": "Android Authority",
  "stuff.co.za": "Stuff",
  "www.digitalcameraworld.com": "Digital Camera World",
  "www.lowyat.net": "Lowyat.NET",
  "www.smartzone.de": "Smartzone",
  "www.wired.com": "WIRED",
};
type Model = { id: string; name: string; brand: string; category?: string };
type Localize = (en: string, de: string) => string;
type Review = {
  modelId: string;
  brand: string;
  sourceUrl: string;
  publisher: string;
  reviewDate: string;
  reviewDateType: "published" | "updated" | "tested";
  reviewDateCheckedOn: string;
  findingCheckedOn: string;
  positive: string;
  limitation: string;
  positiveDe: string;
  limitationDe: string;
  publicationApproved: boolean;
  publicationScope: string;
  verdictApproved: boolean;
  score: null;
  evidenceValidation: string;
  reviewerAttributionRequired: boolean;
};
const input = rawReviews as unknown as Review[];
const reviewMap = new Map<string, Review>();
const duplicate = new Set<string>();
for (const r of input) {
  if (!r || typeof r.modelId !== "string") continue;
  if (reviewMap.has(r.modelId)) {
    duplicate.add(r.modelId);
    continue;
  }
  reviewMap.set(r.modelId, r);
}
const esc = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );
const dateOK = (v: unknown): v is string => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const ms = Date.parse(v + "T00:00:00Z");
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === v;
};
// B49 audit dates use the editorial calendar in Pakistan, not UTC midnight.
const auditDay = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (name: string) => parts.find(p => p.type === name)?.value ?? "";
  return get("year") + "-" + get("month") + "-" + get("day");
};
const hasText = (v: unknown) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= 1000;
export const isB50ReviewModel = (m: Model) =>
  brands.has(m.brand) && (!m.category || m.category === "phones");
export function b50ReviewFor(m: Model): Review | undefined {
  if (!isB50ReviewModel(m) || duplicate.has(m.id)) return;
  const r = reviewMap.get(m.id);
  if (
    !r ||
    r.brand !== m.brand ||
    r.publicationApproved !== true ||
    r.publicationScope !== SCOPE ||
    r.verdictApproved !== false ||
    r.score !== null ||
    r.evidenceValidation !== "balanced-source-checked" ||
    r.reviewerAttributionRequired !== true ||
    !dateOK(r.reviewDate) ||
    !dateOK(r.reviewDateCheckedOn) ||
    !dateOK(r.findingCheckedOn) ||
    r.reviewDate > r.reviewDateCheckedOn ||
    r.findingCheckedOn > r.reviewDateCheckedOn ||
    r.reviewDateCheckedOn > auditDay() ||
    !["published", "updated", "tested"].includes(r.reviewDateType) ||
    ![r.positive, r.limitation, r.positiveDe, r.limitationDe].every(hasText)
  )
    return;
  try {
    const url = new URL(r.sourceUrl);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      url.pathname === "/" ||
      !Object.prototype.hasOwnProperty.call(publishers, url.hostname) ||
      publishers[url.hostname] !== r.publisher
    )
      return;
  } catch {
    return;
  }
  return r;
}
export function renderB50IndependentReviews(
  models: readonly Model[],
  t: Localize
): string {
  const seen = new Set<string>();
  const targets = models.filter(
    m => isB50ReviewModel(m) && !seen.has(m.id) && !!seen.add(m.id)
  );
  if (!targets.length) return "";
  const dates: Record<Review["reviewDateType"], [string, string]> = {
    published: ["Published", "Veröffentlicht"],
    updated: ["Article updated", "Artikel aktualisiert"],
    tested: ["Test date", "Testdatum"],
  };
  return `<section class="tp-synopsis" data-no-translate>
    <p class="tp-summary">${t("Independent editorial and test evidence · selected phones", "Unabhängige redaktionelle Berichte und Tests · ausgewählte Smartphones")}</p>
    <p class="tp-caution">${t("These are attributed observations from the reviewed variant at the documented date, not a regional availability promise or a direct comparison test. They inform qualitative guidance as attributed context only; they do not establish a head-to-head winner or approve numerical scores.", "Dies sind zugeordnete Beobachtungen zur getesteten Variante am dokumentierten Datum, keine Zusage regionaler Verfügbarkeit und kein direkter Vergleichstest. Sie dienen nur als zugeordneter Kontext für qualitative Orientierung; sie belegen keinen direkten Sieger und geben keine Zahlenwertung frei.")}</p>
    ${targets
      .map(m => {
        const r = b50ReviewFor(m);
        if (!r)
          return `<article class="tp-model"><h3>${esc(m.name)}</h3><p>${t("No approved independent summary is available for this model yet.", "Für dieses Modell liegt noch keine freigegebene unabhängige Zusammenfassung vor.")}</p></article>`;
        const [en, de] = dates[r.reviewDateType];
        return `<article class="tp-model"><h3>${esc(m.name)}</h3><div class="tp-article">
        <h4>${esc(r.publisher)} · ${t(en, de)} ${esc(r.reviewDate)}</h4>
        <p><strong>${t("Reported strength", "Berichtete Stärke")}:</strong> ${t(r.positive, r.positiveDe)}</p>
        <p><strong>${t("Reported limitation", "Berichtete Einschränkung")}:</strong> ${t(r.limitation, r.limitationDe)}</p>
        <p class="tp-meta">${t("Finding checked", "Befund geprüft")}: ${esc(r.findingCheckedOn)} · ${t("Date checked", "Datum geprüft")}: ${esc(r.reviewDateCheckedOn)} · ${t("Source-specific variant; verify local configuration.", "Quellspezifische Variante; lokale Konfiguration prüfen.")}</p>
        <a href="${esc(r.sourceUrl)}" target="_blank" rel="noopener noreferrer">${t("Read the original independent review", "Unabhängigen Originaltest lesen")} ↗</a>
      </div></article>`;
      })
      .join("")}
  </section>`;
}
