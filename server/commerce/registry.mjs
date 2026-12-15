import { freezeCatalogue, MARKET_CURRENCY } from "./catalogue.mjs";

const prices = () =>
  Object.fromEntries(
    Object.entries(MARKET_CURRENCY).map(([market, currency]) => [
      market,
      {
        currency,
        version: 1,
        amountMinor: null,
        approval: null,
        taxClassification: null,
        taxDisplay: null,
        effectiveFrom: null,
        effectiveUntil: null,
      },
    ])
  );

function entry(sku, kind, level, title, description, durationMinutes = null) {
  const access = level === "foundation" ? "free" : "paid";
  return {
    sku,
    version: 1,
    kind,
    channel: kind === "course" ? "central-dg" : "digital-parenting",
    level,
    title,
    description,
    status: "editorial-preview",
    access,
    billing: access === "free" ? "none" : "one-time",
    requiresAccount: false,
    markets: Object.keys(MARKET_CURRENCY),
    languages: ["en", "de"],
    format: kind === "course" ? "online-course" : "printable-pdf",
    durationMinutes,
    accessPeriod: null,
    editorialApproval: null,
    commercialApproval: null,
    termsVersion: null,
    merchantIdentity: null,
    refundPolicyVersion: null,
    deliveryVersion: null,
    accessibilityApproval: null,
    prices: access === "free" ? {} : prices(),
  };
}

// Metadata only; no product material, private asset paths, historical preview
// price migration or approval implied. Existing public pages are not changed.
export const CATALOGUE = freezeCatalogue([
  entry(
    "EAI-T01",
    "course",
    "foundation",
    {
      en: "Understanding AI — a foundation for parents",
      de: "KI verstehen – Grundlagen für Eltern",
    },
    { en: "AI basics for parents.", de: "KI-Grundlagen für Eltern." },
    25
  ),
  entry(
    "EAI-T02",
    "course",
    "foundation",
    {
      en: "An Introduction to Ethical Boundaries",
      de: "Eine Einführung in ethische Grenzen",
    },
    {
      en: "Dignity, consent, fairness and responsibility.",
      de: "Würde, Einwilligung, Fairness und Verantwortung.",
    },
    35
  ),
  entry(
    "EAI-T03",
    "course",
    "foundation",
    {
      en: "AI, homework and independent learning",
      de: "KI, Hausaufgaben und selbstständiges Lernen",
    },
    {
      en: "Learning without outsourcing thinking.",
      de: "Lernen, ohne das Denken abzugeben.",
    },
    35
  ),
  entry(
    "EAI-T04",
    "course",
    "foundation",
    {
      en: "AI companions, cyberbullying and wellbeing",
      de: "KI-Begleiter, Cybermobbing und Wohlbefinden",
    },
    {
      en: "Digital relationships and safe responses.",
      de: "Digitale Beziehungen und sichere Reaktionen.",
    },
    40
  ),
  entry(
    "EAI-T05",
    "course",
    "advanced",
    {
      en: "Ethical AI Parenting in Practice",
      de: "Ethische KI-Erziehung in der Praxis",
    },
    {
      en: "Proposed applied course for parents and carers.",
      de: "Geplanter Praxiskurs für Eltern und Betreuungspersonen.",
    },
    60
  ),
  entry(
    "EAI-P01",
    "download",
    "practical",
    {
      en: "Raising Ethical AI Users",
      de: "Kinder zu verantwortungsvoller KI-Nutzung begleiten",
    },
    {
      en: "Parent and carer guide.",
      de: "Ratgeber für Eltern und Betreuungspersonen.",
    }
  ),
  entry(
    "EAI-P02",
    "download",
    "practical",
    {
      en: "The Ethical Red Line",
      de: "Die ethische rote Linie",
    },
    {
      en: "Family activity workbook.",
      de: "Aktivitätsheft für Familien.",
    }
  ),
  entry(
    "EAI-P03",
    "download",
    "practical",
    {
      en: "Our Family Ethical AI Agreement",
      de: "Unsere Familienvereinbarung für ethische KI-Nutzung",
    },
    {
      en: "Printable agreement and checklist.",
      de: "Druckbare Vereinbarung und Checkliste.",
    }
  ),
]);

export const PROVIDER_MAPPINGS = Object.freeze([]);
