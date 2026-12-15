/** B32 · A conditional editorial verdict, independent of the strict GL/VM score gate.
 * Never converts a spec difference, source opinion, or indicative price into points.
 */
import {
  compareGermanyPrices,
  storageLabel,
  type PhonePriceCondition,
} from "./germanyPhonePricing";
import { b44VerdictMoney, type B44VerdictPair } from "./b44VerdictPricing";
// ONOCRA_B44_STEP5_V1 — B44 conditional pair is supplied by Step 5.
import {
  thirdPartyReviews,
  PUBLISHERS,
  type ReviewFinding,
  type ThirdPartyReview,
} from "../data/thirdPartySynopsisData";
export type LocalText = { en: string; de: string };
type Model = {
  id: string;
  name: string;
  brand: string;
  family?: string;
  year?: number;
};
type Field = { value: string; source: string; researchOnly?: boolean };
type Context = {
  primary: Model;
  alternative: Model;
  region: string;
  condition: PhonePriceCondition;
  priorities: string[];
  buying: boolean;
  budget?: number | null;
  field: (model: Model, key: string) => Field | null;
  now?: Date;
  referencePair?: B44VerdictPair | null;
};
const t = (en: string, de: string): LocalText => ({ en, de });
const fieldNames: Record<string, LocalText> = {
  cameras: t("Camera equipment", "Kameraausstattung"),
  zoom: t("Zoom", "Zoom"),
  battery: t("Manufacturer battery claim", "Herstellerangabe zum Akku"),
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
const priorityFields: Record<string, string[]> = {
  price: [],
  camera: ["cameras", "zoom"],
  battery: ["battery", "charging"],
  display: ["refresh", "display", "brightness"],
  storage: ["storage"],
  gaming: ["chipset", "ram", "refresh"],
  longevity: ["support", "software", "ipRating"],
  ecosystem: ["software", "connectivity"],
};
const fallback = [
  "display",
  "refresh",
  "cameras",
  "battery",
  "chipset",
  "storage",
  "dimensions",
  "charging",
  "software",
];
export const reviewsForModel = (
  id: string,
  region: string
): ThirdPartyReview[] =>
  thirdPartyReviews.filter(r => {
    const allowed =
      region === "US"
        ? ["consumer-reports", "pcmag"]
        : ["which", "notebookcheck"];
    if (
      r.deviceId !== id ||
      !allowed.includes(r.publisher) ||
      r.status !== "verified" ||
      !r.findings.length ||
      !r.variant.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(r.publishedOn) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(r.checkedOn) ||
      r.publishedOn > r.checkedOn
    )
      return false;
    try {
      const u = new URL(r.articleUrl),
        home = new URL(PUBLISHERS[r.publisher].homepage);
      return (
        u.protocol === "https:" &&
        !u.username &&
        !u.password &&
        u.hostname === home.hostname &&
        u.pathname !== "/"
      );
    } catch {
      return false;
    }
  });
function usable(f: Field | null): f is Field {
  if (
    !f ||
    !f.value?.trim() ||
    /^(not verified|not documented|unknown|unavailable|—)$/i.test(
      f.value.trim()
    )
  )
    return false;
  try {
    const u = new URL(f.source);
    return u.protocol === "https:" && !u.username && !u.password;
  } catch {
    return false;
  }
}
function baseStorage(v: string): number | null {
  const options = [...v.matchAll(/(\d+(?:\.\d+)?)\s*(GB|TB)\b/gi)].map(
    m => Number(m[1]) * (m[2].toUpperCase() === "TB" ? 1024 : 1)
  );
  return options.length ? Math.min(...options) : null;
}
function maximumRefresh(v: string): number | null {
  const options = [...v.matchAll(/(\d+(?:\.\d+)?)\s*Hz\b/gi)].map(m =>
    Number(m[1])
  );
  return options.length ? Math.max(...options) : null;
}
const clean = (v: string) => v.replace(/\s+/g, " ").trim();
function pickFinding(
  review: ThirdPartyReview,
  priorities: string[]
): ReviewFinding {
  return [...review.findings].sort((a, b) => {
    const rank = (f: ReviewFinding) => {
      const n = priorities.findIndex(p => f.priorities?.includes(p));
      return n < 0 ? 99 : n;
    };
    return rank(a) - rank(b);
  })[0];
}
export function qualitativePhoneVerdict(ctx: Context) {
  const {
    primary: a,
    alternative: b,
    region,
    condition,
    priorities,
    buying,
  } = ctx;
  const keys = [
    ...new Set([
      ...priorities.flatMap(p => priorityFields[p] ?? []),
      ...fallback,
    ]),
  ];
  const facts = keys
    .flatMap(key => {
      const x = ctx.field(a, key),
        y = ctx.field(b, key);
      if (
        !usable(x) ||
        !usable(y) ||
        clean(x.value).toLowerCase() === clean(y.value).toLowerCase()
      )
        return [];
      return [
        {
          key,
          label: fieldNames[key],
          a: x,
          b: y,
          referenceOnly: !!x.researchOnly || !!y.researchOnly,
        },
      ];
    })
    .slice(0, 3);
  // A present null means no comparable B44 pair: never fall back to a stale price.
  const price =
    ctx.referencePair === undefined
      ? compareGermanyPrices(a.id, b.id, region, condition, ctx.now)
      : ctx.referencePair;
  const format = (amount: number, lang: "en" | "de" = "en") =>
    b44VerdictMoney(amount, region, lang);
  const priceTrack = ctx.referencePair?.a.track ?? condition;
  const overseas = ctx.referencePair?.overseas === true;
  let priceText = price
    ? t(
        `${a.name}: ${format(price.a.amount)}; ${b.name}: ${format(price.b.amount)} at ${storageLabel(price.a.storageGB)} (${priceTrack === "new" ? "new manufacturer references" : "qualified refurbished references"}). ${price.diff === 0 ? "Same reference price." : (price.diff > 0 ? a.name : b.name) + " costs " + format(Math.abs(price.diff)) + " more at reference prices."} Verify the actual purchase price before deciding.`,
        `${a.name}: ${format(price.a.amount, "de")}; ${b.name}: ${format(price.b.amount, "de")} bei ${storageLabel(price.a.storageGB)} (${priceTrack === "new" ? "Herstellerpreise für Neugeräte" : "Richtpreise für generalüberholte Geräte"}). ${price.diff === 0 ? "Gleicher Richtpreis." : (price.diff > 0 ? a.name : b.name) + " kostet laut Richtpreisen " + format(Math.abs(price.diff), "de") + " mehr."} Vor dem Kauf tatsächliche Preise prüfen.`
      )
    : t(
        "No current same-storage price pair for the selected market and condition. Compare actual offers; no price advantage or resale value is assumed.",
        "Kein aktuelles Preispaar mit gleichem Speicher für Markt und Zustand. Tatsächliche Angebote vergleichen; kein Preisvorteil oder Wiederverkaufswert wird angenommen."
      );
  if (
    buying &&
    price &&
    typeof ctx.budget === "number" &&
    Number.isFinite(ctx.budget) &&
    ctx.budget > 0
  ) {
    const limit = ctx.budget;
    const over = [a, b]
      .filter((_, i) => (i === 0 ? price.a.amount : price.b.amount) > limit)
      .map(m => m.name);
    if (over.length)
      priceText = t(
        priceText.en +
          ` Reference price above your ${format(limit)} budget: ${over.join(", ")}. Look for a qualifying actual offer.`,
        priceText.de +
          ` Richtpreis über Ihrem Budget von ${format(limit, "de")}: ${over.join(", ")}. Passendes tatsächliches Angebot suchen.`
      );
  }
  if (overseas)
    priceText = t(
      priceText.en +
        " At least one figure is an overseas conversion, not a local offer; actual availability, taxes, warranty and purchase cost may differ.",
      priceText.de +
        " Mindestens ein Preis ist eine Auslandsumrechnung, kein lokales Angebot; Verfügbarkeit, Steuern, Garantie und Kaufpreis können abweichen."
    );
  const sources = [a, b].map(model => {
    const reviews = reviewsForModel(model.id, region);
    const review = reviews[0];
    const finding = review ? pickFinding(review, priorities) : null;
    const caveat =
      review?.findings.find(
        f =>
          f !== finding &&
          (f.direction === "negative" || f.direction === "mixed") &&
          (!priorities.length ||
            priorities.some(p => f.priorities?.includes(p)))
      ) ?? null;
    return { model, review: review ?? null, finding, caveat };
  });
  // Only unambiguous published quantities, and only for the first ranked preference.
  // Research-only Samsung descriptions never qualify as a confirmed local advantage.
  const first = priorities[0];
  const key =
    first === "storage" ? "storage" : first === "display" ? "refresh" : null;
  const x = key ? ctx.field(a, key) : null,
    y = key ? ctx.field(b, key) : null;
  let advantage: { model: Model; other: Model; why: LocalText } | null = null;
  if (key && usable(x) && usable(y) && !x.researchOnly && !y.researchOnly) {
    const xv =
      key === "storage" ? baseStorage(x.value) : maximumRefresh(x.value);
    const yv =
      key === "storage" ? baseStorage(y.value) : maximumRefresh(y.value);
    if (xv !== null && yv !== null && xv !== yv) {
      const winner = xv > yv ? a : b,
        loser = xv > yv ? b : a,
        higher = Math.max(xv, yv),
        lower = Math.min(xv, yv);
      advantage = {
        model: winner,
        other: loser,
        why:
          key === "storage"
            ? t(
                `${winner.name} starts at ${storageLabel(higher)} versus ${storageLabel(lower)}; useful if that extra base storage is needed. Compare the actual storage configuration before buying.`,
                `${winner.name} startet mit ${storageLabel(higher)} statt ${storageLabel(lower)}. Relevant bei höherem Speicherbedarf; tatsächliche Speichervariante prüfen.`
              )
            : t(
                `${winner.name} has a published maximum refresh rate of ${higher} Hz versus ${lower} Hz. Prefer it if smoother scrolling matters to you; this is not a complete display-quality judgment.`,
                `${winner.name} bietet laut Hersteller maximal ${higher} Hz statt ${lower} Hz. Bei Bedarf an flüssigerem Scrollen bevorzugen; keine Gesamtbewertung der Displayqualität.`
              ),
      };
    }
  }
  const cheap = price && price.diff !== 0 ? (price.diff > 0 ? b : a) : null;
  const expensive = cheap ? (cheap.id === a.id ? b : a) : null;
  const reviewed = sources.filter(s => s.finding !== null);
  const positives =
    first && first !== "price"
      ? sources.filter(
          s =>
            s.finding?.direction === "positive" &&
            s.finding.priorities?.includes(first)
        )
      : [];
  const relevantPositive = positives.length === 1 ? positives[0] : undefined;
  let headline: LocalText, advice: LocalText;
  if (
    buying &&
    price &&
    typeof ctx.budget === "number" &&
    ctx.budget > 0 &&
    price.a.amount > ctx.budget &&
    price.b.amount > ctx.budget
  ) {
    headline = t(
      "Both reference prices exceed your budget",
      "Beide Richtpreise liegen über Ihrem Budget"
    );
    advice = t(
      "Do not stretch your budget on the basis of a specification alone. Look for a current qualifying offer within budget or select a less expensive alternative.",
      "Das Budget nicht allein wegen einer Spezifikation überschreiten. Ein aktuelles geeignetes Angebot im Budget suchen oder eine günstigere Alternative wählen."
    );
  } else if (advantage) {
    headline = t(
      `${advantage.model.name} — conditional choice for your leading preference`,
      `${advantage.model.name} – bedingte Wahl für Ihre wichtigste Priorität`
    );
    advice = advantage.why;
    if (cheap && cheap.id !== advantage.model.id)
      advice = t(
        advice.en +
          ` ${cheap.name} is the lower-priced reference; pay more only if the difference matters.`,
        advice.de +
          ` ${cheap.name} hat den niedrigeren Richtpreis; nur bei echtem Bedarf mehr bezahlen.`
      );
  } else if (buying && cheap && expensive && first === "price") {
    headline = t(
      `${cheap.name} — the lower dated reference price`,
      `${cheap.name} – der günstigere Ausgangspunkt`
    );
    advice = t(
      `If both phones meet your essential needs, begin with ${cheap.name}. Pay the premium for ${expensive.name} only for an evidenced feature you will actually use. The reference-price difference is not an approved value score.`,
      `Wenn beide Geräte Ihre Anforderungen erfüllen, beginnen Sie mit ${cheap.name}. Den Aufpreis für ${expensive.name} nur für nachgewiesene, tatsächlich benötigte Funktionen zahlen. Der Richtpreisunterschied ist keine freigegebene Preis-Leistungs-Wertung.`
    );
  } else if (relevantPositive) {
    headline = t(
      `${relevantPositive.model.name} — worth shortlisting for your priority`,
      `${relevantPositive.model.name} – für Ihre Priorität in die engere Wahl nehmen`
    );
    advice = t(
      `The independent review reports a strength relevant to your leading preference. Check the alternative’s findings and actual price before treating this as a buying preference; separate tests alone do not prove one phone wins.`,
      `Der unabhängige Test nennt eine für Ihre wichtigste Priorität relevante Stärke. Ergebnisse der Alternative und tatsächliche Preise prüfen; getrennte Tests allein belegen keinen Sieger.`
    );
  } else if (cheap && expensive) {
    headline = t(
      `${cheap.name} has the lower reference; compare needed features`,
      `${cheap.name} zum Sparen; ${expensive.name} nur bei benötigter Funktion`
    );
    advice = t(
      `Start from the lower reference price if both meet your needs. Assess the documented differences below and verify the actual price before paying more. If you already own either phone, keep it unless a specific useful improvement justifies the cost.`,
      `Wenn beide Ihre Anforderungen erfüllen, vom niedrigeren Richtpreis ausgehen. Unterschiede unten bewerten und tatsächlichen Preis prüfen. Ein vorhandenes Gerät behalten, sofern keine konkrete nützliche Verbesserung den Aufpreis rechtfertigt.`
    );
  } else if (facts.length || reviewed.length) {
    headline = t(
      `${a.name} vs ${b.name} — choose by the practical differences`,
      `${a.name} vs. ${b.name} – nach praktischen Unterschieden entscheiden`
    );
    advice = t(
      `Use the leading specification differences and independent findings below to decide which model meets your needs. Do not pay a premium just because one is newer or in a higher tier. If you already own one, keep it unless a specific improvement matters enough to justify the cost.`,
      `Die wichtigsten technischen Unterschiede und unabhängigen Testergebnisse unten zur Auswahl nutzen. Nicht allein für ein neueres oder höherklassiges Modell mehr bezahlen. Ein vorhandenes Gerät behalten, wenn keine konkrete Verbesserung den Aufpreis rechtfertigt.`
    );
  } else {
    headline = t(
      "Do not commit to either model on the available evidence",
      "Auf Basis der verfügbaren Belege noch keines der Modelle kaufen"
    );
    advice = t(
      `Obtain exact local specifications and comparable offers for ${a.name} and ${b.name} first. A winner is not established.`,
      `Zuerst genaue lokale Spezifikationen und vergleichbare Angebote für ${a.name} und ${b.name} einholen. Ein Sieger steht nicht fest.`
    );
  }
  if (overseas) {
    advice = t(
      advice.en +
        " This is conditional on the overseas estimate; do not treat it as a local selling price or confirmed saving.",
      advice.de +
        " Diese Einschätzung gilt nur unter Vorbehalt der Auslandsumrechnung; kein lokaler Verkaufspreis oder bestätigter Preisvorteil."
    );
  }
  return {
    headline,
    advice,
    priceText,
    facts,
    sources,
    coverage: reviewed.length,
    scope: t(
      "Conditional editorial guidance; not a validated numerical score or unconditional purchase recommendation.",
      "Bedingte redaktionelle Orientierung; keine validierte numerische Wertung oder uneingeschränkte Kaufempfehlung."
    ),
  };
}
