/** Editorially curated, attributable external review excerpts (PARAPHRASES only).
 * Add a row only after an editor has opened and verified the exact article URL,
 * tested model/variant, publication date and claimed findings.
 * Never use a publisher homepage as a citation for a specific claim.
 */
export type PublisherId =
  "consumer-reports" | "pcmag" | "which" | "notebookcheck";
export type ReviewRegion = "US" | "EU";
export type EvidenceStatus = "verified" | "pending";
export type ReviewFinding = {
  subject: string; // e.g. Battery endurance, Camera, Display
  finding: string; // ONOCRA's short paraphrase, not copied article text
  subjectDe?: string;
  findingDe?: string;
  priorities?: string[]; // ranked visitor preferences to which this observation is relevant
  direction: "positive" | "mixed" | "negative" | "neutral";
};
export interface ThirdPartyReview {
  deviceId: string;
  publisher: PublisherId;
  articleTitle: string;
  articleUrl: string; // exact https article URL
  publishedOn: string; // YYYY-MM-DD
  checkedOn: string; // YYYY-MM-DD
  variant: string; // precise tested variant/region
  methodologyNote?: string;
  findings: ReviewFinding[];
  status: EvidenceStatus;
}
export const PUBLISHERS: Record<
  PublisherId,
  { name: string; region: ReviewRegion; homepage: string }
> = {
  "consumer-reports": {
    name: "Consumer Reports",
    region: "US",
    homepage: "https://www.consumerreports.org/",
  },
  pcmag: { name: "PCMag", region: "US", homepage: "https://www.pcmag.com/" },
  which: { name: "Which?", region: "EU", homepage: "https://www.which.co.uk/" },
  notebookcheck: {
    name: "Notebookcheck",
    region: "EU",
    homepage: "https://www.notebookcheck.net/",
  },
};

// B32: first Germany/Europe evidence batch. Article-level paraphrases, not scores.
// Review conclusions refer only to the tested unit; storage/SKU is not assumed
// where the article does not establish its relevance to the summarized finding.
const checkedOn = "2026-12-06";
const f = (
  subject: string,
  subjectDe: string,
  finding: string,
  findingDe: string,
  direction: ReviewFinding["direction"],
  priorities: string[]
): ReviewFinding => ({
  subject,
  subjectDe,
  finding,
  findingDe,
  direction,
  priorities,
});
const nb = (
  deviceId: string,
  articleTitle: string,
  slug: string,
  publishedOn: string,
  variant: string,
  findings: ReviewFinding[]
): ThirdPartyReview => ({
  deviceId,
  publisher: "notebookcheck",
  articleTitle,
  articleUrl: "https://www.notebookcheck.net/" + slug,
  publishedOn,
  checkedOn,
  variant,
  findings,
  status: "verified",
  methodologyNote:
    "Independent editorial laboratory review of the specified test device; do not transfer results to another SKU or infer a numerical cross-model gain.",
});
export const thirdPartyReviews: ThirdPartyReview[] = [
  nb(
    "iphone18-pro",
    "The Apple A20 Pro impresses, but Apple falters in familiar areas",
    "Apple-iPhone-18-Pro-review-Compact-powerhouse-with-an-unresolved-weakness.1420103.0.html",
    "2026-10-10",
    "iPhone 18 Pro / A20 Pro (German retailer test unit)",
    [
      f(
        "Performance",
        "Leistung",
        "Very strong processing performance in a compact flagship.",
        "Sehr hohe Rechenleistung in einem kompakten Spitzenmodell.",
        "positive",
        ["gaming", "longevity"]
      ),
      f(
        "Cooling & display",
        "Kühlung und Display",
        "Cooling was less effective than the preceding model; low-frequency OLED flicker also drew criticism.",
        "Die Kühlung war weniger wirksam als beim Vorgänger; auch niederfrequentes OLED-Flimmern wurde kritisiert.",
        "negative",
        ["gaming", "display"]
      ),
      f(
        "Camera",
        "Kamera",
        "The reviewer considered its relatively small camera sensors a limitation against top Android rivals.",
        "Die vergleichsweise kleinen Kamerasensoren wurden gegenüber führenden Android-Modellen als Einschränkung bewertet.",
        "mixed",
        ["camera"]
      ),
    ]
  ),
  nb(
    "iphone17-standard",
    "Apple iPhone 17 smartphone review — The best iPhone of the year is unbelievably close to an iPhone Pro",
    "Apple-iPhone-17-smartphone-review-The-best-iPhone-of-the-year-is-unbelievably-close-to-an-iPhone-Pro.1129296.0.html",
    "2025-10-01",
    "iPhone 17 standard / A19 (self-purchased test unit)",
    [
      f(
        "Display & everyday value",
        "Display und Alltagsnutzen",
        "The 120 Hz display, larger screen and increased entry storage substantially strengthen the standard iPhone.",
        "120-Hz-Display, größerer Bildschirm und mehr Basisspeicher stärken das Standardmodell deutlich.",
        "positive",
        ["display", "storage", "price"]
      ),
      f(
        "Battery & charging",
        "Akku und Laden",
        "Runtime improved over the iPhone 16, but charging still trails some rivals.",
        "Die Laufzeit stieg gegenüber dem iPhone 16; beim Laden bleiben manche Konkurrenten schneller.",
        "mixed",
        ["battery"]
      ),
      f(
        "Cameras",
        "Kameras",
        "The rear and front camera updates narrow the gap to higher-tier models.",
        "Die überarbeiteten Rück- und Frontkameras verringern den Abstand zu höherklassigen Modellen.",
        "positive",
        ["camera"]
      ),
    ]
  ),
  nb(
    "iphone17-pro",
    "Apple iPhone 17 Pro review — Faster, longer, further. Is that enough?",
    "Apple-iPhone-17-Pro-review-Faster-longer-further-Is-that-enough.1140998.0.html",
    "2025-10-19",
    "iPhone 17 Pro / A19 Pro",
    [
      f(
        "Battery & performance",
        "Akku und Leistung",
        "Strong system performance and unusually long endurance for its class.",
        "Hohe Systemleistung und für die Geräteklasse besonders lange Laufzeit.",
        "positive",
        ["battery", "gaming"]
      ),
      f(
        "Camera & display",
        "Kamera und Display",
        "Improved telephoto versatility and display quality were noted; the overall evolution was gradual.",
        "Vielseitigeres Teleobjektiv und bessere Displayqualität; insgesamt eine schrittweise Weiterentwicklung.",
        "positive",
        ["camera", "display"]
      ),
    ]
  ),
  nb(
    "iphone17-promax",
    "Setting new battery life records — Apple iPhone 17 Pro Max smartphone review",
    "Setting-new-battery-life-records-Apple-iPhone-17-Pro-Max-smartphone-review.1148795.0.html",
    "2025-10-28",
    "iPhone 17 Pro Max / A19 Pro",
    [
      f(
        "Battery & screen",
        "Akku und Bildschirm",
        "Especially strong endurance and a large, bright OLED panel.",
        "Besonders lange Laufzeit und großes, helles OLED-Display.",
        "positive",
        ["battery", "display"]
      ),
      f(
        "Build",
        "Gehäuse",
        "The change to aluminum made the casing more vulnerable to scratching in the review.",
        "Der Wechsel zu Aluminium machte das Gehäuse im Test anfälliger für Kratzer.",
        "negative",
        ["longevity"]
      ),
    ]
  ),
  nb(
    "iphone17-air",
    "Apple iPhone Air review — The thinnest smartphone packs a ton of power",
    "Apple-iPhone-Air-review-The-thinnest-smartphone-packs-a-ton-of-power.1152091.0.html",
    "2025-10-31",
    "iPhone Air (2025) / A19 Pro, European eSIM model",
    [
      f(
        "Design & performance",
        "Design und Leistung",
        "Light, thin construction with high performance and a good display.",
        "Leichtes, dünnes Gehäuse mit hoher Leistung und gutem Display.",
        "positive",
        ["display", "gaming"]
      ),
      f(
        "Battery & camera",
        "Akku und Kamera",
        "The reviewer found compromises in endurance, single-camera flexibility and audio.",
        "Der Test nennt Kompromisse bei Laufzeit, Kamera-Vielseitigkeit und Ton.",
        "negative",
        ["battery", "camera"]
      ),
    ]
  ),
  nb(
    "iphone17-e",
    "A big seller despite many cut corners: Apple iPhone 17e smartphone review",
    "A-big-seller-despite-many-cut-corners-Apple-iPhone-17e-smartphone-review.1260530.0.html",
    "2026-03-29",
    "iPhone 17e / A19 (four GPU cores)",
    [
      f(
        "Performance & storage",
        "Leistung und Speicher",
        "Strong processor performance and doubled base storage compared with the 16e.",
        "Hohe Prozessorleistung und verdoppelter Basisspeicher gegenüber dem 16e.",
        "positive",
        ["gaming", "storage", "price"]
      ),
      f(
        "Display & camera",
        "Display und Kamera",
        "The display is adequate rather than especially bright; the single main camera produces good images.",
        "Das Display ist ausreichend statt besonders hell; die einzelne Hauptkamera liefert gute Bilder.",
        "mixed",
        ["display", "camera"]
      ),
    ]
  ),
  nb(
    "iphone16-standard",
    "Apple iPhone 16 smartphone review — More innovations than one would think",
    "Apple-iPhone-16-smartphone-review-More-innovations-than-one-would-think.908118.0.html",
    "2024-10-28",
    "iPhone 16 / A18 (Apple Germany test unit)",
    [
      f(
        "Performance & battery",
        "Leistung und Akku",
        "The A18 and moderately better runtime make this a capable compact phone.",
        "Der A18 und die etwas längere Laufzeit machen das Modell zu einem leistungsfähigen kompakten Gerät.",
        "positive",
        ["gaming", "battery"]
      ),
      f(
        "Display",
        "Display",
        "The OLED panel remains limited to 60 Hz.",
        "Das OLED-Display bleibt auf 60 Hz begrenzt.",
        "negative",
        ["display"]
      ),
    ]
  ),
  nb(
    "galaxy-s26",
    "Exynos and more battery power make it a star — Samsung Galaxy S26 review",
    "Exynos-and-more-battery-power-make-it-a-star-Samsung-Galaxy-S26-review.1284566.0.html",
    "2026-04-29",
    "Galaxy S26 / Exynos 2600 (Samsung Germany test unit)",
    [
      f(
        "Display & everyday use",
        "Display und Alltag",
        "Bright, accurate screen and responsive everyday performance.",
        "Heller, farbtreuer Bildschirm und schnelle Alltagsleistung.",
        "positive",
        ["display", "gaming"]
      ),
      f(
        "Sustained load & camera",
        "Dauerlast und Kamera",
        "Performance falls under sustained load; camera changes are minor and charging remains slow.",
        "Die Leistung sinkt unter Dauerlast; Kameraänderungen sind gering und das Laden bleibt langsam.",
        "negative",
        ["gaming", "camera", "battery"]
      ),
      f(
        "Battery",
        "Akku",
        "A larger battery did not translate into exceptional tested endurance.",
        "Ein größerer Akku führte im Test nicht zu außergewöhnlicher Laufzeit.",
        "mixed",
        ["battery"]
      ),
    ]
  ),
  nb(
    "SAMSUNG-GALAXYS26PLUS",
    "Samsung could have saved itself this smartphone — Samsung Galaxy S26+ review",
    "Will-the-Exynos-2600-save-the-unwanted-flagship-Samsung-Galaxy-S26-review.1272005.0.html",
    "2026-04-13",
    "Galaxy S26+ / Exynos 2600 (Samsung Germany test unit)",
    [
      f(
        "Generational changes",
        "Generationswechsel",
        "The reviewer sees the chipset as the main change over the S25+, with limited other advances.",
        "Der Test sieht den Prozessor als wichtigste Änderung gegenüber dem S25+; sonst geringe Fortschritte.",
        "mixed",
        ["gaming", "price"]
      ),
      f(
        "Camera & features",
        "Kamera und Ausstattung",
        "Few changes to the camera, and no major Ultra-specific feature was added.",
        "Wenig Änderungen an der Kamera; keine wesentliche Ultra-spezifische Neuerung.",
        "negative",
        ["camera", "display"]
      ),
    ]
  ),
  nb(
    "SAMSUNG-GALAXYS26ULTRA",
    "Blocks prying eyes — Samsung Galaxy S26 Ultra review",
    "Blocks-prying-eyes-Samsung-Galaxy-S26-Ultra-review.1278349.0.html",
    "2026-04-22",
    "Galaxy S26 Ultra / Snapdragon 8 Elite Gen 5 for Galaxy (Samsung Germany test unit)",
    [
      f(
        "Battery & performance",
        "Akku und Leistung",
        "Excellent endurance and powerful overall hardware.",
        "Sehr lange Laufzeit und insgesamt leistungsstarke Hardware.",
        "positive",
        ["battery", "gaming"]
      ),
      f(
        "Privacy display",
        "Sichtschutzdisplay",
        "Side-view privacy works, but some modes reduce brightness and color stability.",
        "Der seitliche Sichtschutz funktioniert, einige Modi verringern jedoch Helligkeit und Farbstabilität.",
        "mixed",
        ["display"]
      ),
    ]
  ),
  nb(
    "galaxy-s25",
    "Samsung Galaxy S25 review — The star among compact smartphones is losing ground",
    "Samsung-Galaxy-S25-review-The-star-among-compact-smartphones-is-losing-ground.989246.0.html",
    "2025-03-28",
    "Galaxy S25 / Snapdragon 8 Elite for Galaxy (German test unit)",
    [
      f(
        "Compact design & support",
        "Kompaktes Design und Support",
        "Light compact construction, strong hardware and a favorable update policy.",
        "Leichtes, kompaktes Gehäuse, starke Hardware und gute Updatepolitik.",
        "positive",
        ["gaming", "longevity"]
      ),
      f(
        "Battery & camera",
        "Akku und Kamera",
        "Endurance and charging are modest relative to some competing compact phones; the main camera has changed little.",
        "Laufzeit und Ladegeschwindigkeit sind gegenüber einigen kompakten Konkurrenten mäßig; die Hauptkamera änderte sich wenig.",
        "mixed",
        ["battery", "camera"]
      ),
    ]
  ),
  nb(
    "SAMSUNG-GALAXYS25PLUS",
    "Samsung Galaxy S25+ review: Still one of the best Android smartphones despite an innovation standstill",
    "Samsung-Galaxy-S25-review-Still-one-of-the-best-Android-smartphones-despite-an-innovation-standstill.978765.0.html",
    "2025-03-14",
    "Galaxy S25+ / Snapdragon 8 Elite for Galaxy (Samsung Germany test unit)",
    [
      f(
        "Display & endurance",
        "Display und Laufzeit",
        "Bright LTPO screen and long endurance were strengths.",
        "Helles LTPO-Display und lange Laufzeit zählen zu den Stärken.",
        "positive",
        ["display", "battery"]
      ),
      f(
        "Changes & camera",
        "Änderungen und Kamera",
        "Only modest advances over the S24+; optical zoom remains limited versus the Ultra.",
        "Nur geringe Fortschritte gegenüber dem S24+; der optische Zoom bleibt gegenüber dem Ultra begrenzt.",
        "mixed",
        ["camera", "price"]
      ),
    ]
  ),
  nb(
    "SAMSUNG-GALAXYS25ULTRA",
    "Samsung Galaxy S25 Ultra review — The AI phone relies fully on artificial intelligence and small hardware upgrades",
    "Samsung-Galaxy-S25-Ultra-review-The-AI-phone-relies-fully-on-artificial-intelligence-and-small-hardware-upgrades.968346.0.html",
    "2025-02-28",
    "Galaxy S25 Ultra / Snapdragon 8 Elite for Galaxy (Samsung Germany test unit)",
    [
      f(
        "Display & endurance",
        "Display und Laufzeit",
        "The low-reflection screen, endurance and extended updates make a coherent flagship.",
        "Entspiegeltes Display, lange Laufzeit und erweiterte Updates machen ein stimmiges Spitzenmodell.",
        "positive",
        ["display", "battery", "longevity"]
      ),
      f(
        "Camera & S Pen",
        "Kamera und S Pen",
        "The 3x zoom hardware shows its age, and the S Pen loses its Bluetooth functions.",
        "Die 3-fach-Zoom-Hardware wirkt älter; der S Pen verliert Bluetooth-Funktionen.",
        "negative",
        ["camera", "ecosystem"]
      ),
    ]
  ),
  nb(
    "galaxy-s24",
    "Samsung Galaxy S24 review — The best small Android smartphone gets cheaper but not better",
    "Samsung-Galaxy-S24-review-The-best-small-Android-smartphone-gets-cheaper-but-not-better.809474.0.html",
    "2024-03-05",
    "Galaxy S24 / Exynos 2400 (European test unit)",
    [
      f(
        "Compact hardware",
        "Kompakte Hardware",
        "A capable compact model with relatively few hardware changes from the S23.",
        "Leistungsfähiges Kompaktmodell mit relativ wenigen Hardwareänderungen gegenüber dem S23.",
        "mixed",
        ["gaming", "price"]
      ),
      f(
        "Software emphasis",
        "Software-Schwerpunkt",
        "The review identifies software and sustainability rather than major hardware revisions as the generation’s focus.",
        "Der Test sieht Software und Nachhaltigkeit statt großer Hardwareänderungen als Schwerpunkt.",
        "neutral",
        ["longevity", "ecosystem"]
      ),
    ]
  ),
  nb(
    "SAMSUNG-GALAXYA565G",
    "Loads of innovations in the premium mid-range — Samsung Galaxy A56 5G review",
    "Loads-of-innovations-in-the-premium-mid-range-Samsung-Galaxy-A56-5G-review.1020512.0.html",
    "2025-05-21",
    "Galaxy A56 5G / Exynos (Samsung Germany test unit)",
    [
      f(
        "Endurance & performance",
        "Laufzeit und Leistung",
        "Efficient everyday operation, strong endurance and longer update support were highlights.",
        "Effizienter Alltagsbetrieb, lange Laufzeit und längerer Update-Support zählen zu den Stärken.",
        "positive",
        ["battery", "gaming", "longevity"]
      ),
      f(
        "Camera & storage",
        "Kamera und Speicher",
        "Rear camera hardware has made little progress, and microSD expansion was removed.",
        "Wenig Fortschritt bei der Rückkamera; microSD-Erweiterung wurde gestrichen.",
        "negative",
        ["camera", "storage"]
      ),
    ]
  ),
  nb(
    "ONOCRA-SAMSUNG-GALAXY-A26-5G",
    "The new Galaxy A smartphone brings a breath of fresh air to the mid-range: Samsung Galaxy A26 5G review",
    "The-new-Galaxy-A-smartphone-brings-a-breath-of-fresh-air-to-the-mid-range-Samsung-Galaxy-A26-5G-review.1015052.0.html",
    "2025-05-13",
    "Galaxy A26 5G / Exynos 1380",
    [
      f(
        "Display & support",
        "Display und Support",
        "A bright AMOLED screen, IP67 protection and long update commitment stand out for this class.",
        "Helles AMOLED-Display, IP67-Schutz und lange Update-Zusage fallen in dieser Klasse positiv auf.",
        "positive",
        ["display", "longevity", "price"]
      ),
      f(
        "Battery & features",
        "Akku und Ausstattung",
        "Endurance is average; no eSIM or wireless charging in the tested configuration.",
        "Durchschnittliche Laufzeit; kein eSIM oder kabelloses Laden in der getesteten Variante.",
        "mixed",
        ["battery", "ecosystem"]
      ),
    ]
  ),
  nb(
    "SAMSUNG-GALAXYA365G",
    "Samsung Galaxy A36 5G review — The affordable smartphone focuses on security & a premium feel",
    "Samsung-Galaxy-A36-5G-review-The-affordable-smartphone-focuses-on-security-a-premium-feel.1013221.0.html",
    "2025-05-11",
    "Galaxy A36 5G / Snapdragon 6 Gen 3",
    [
      f(
        "Security & build",
        "Sicherheit und Gehäuse",
        "Strong security emphasis, IP67 protection and six years of security updates.",
        "Starker Fokus auf Sicherheit, IP67-Schutz und sechs Jahre Sicherheitsupdates.",
        "positive",
        ["longevity", "price"]
      ),
      f(
        "Performance",
        "Leistung",
        "The reviewer questioned long-term performance headroom; gains over the A35 were small.",
        "Der Test hinterfragt langfristige Leistungsreserven; geringe Fortschritte gegenüber dem A35.",
        "mixed",
        ["gaming", "longevity"]
      ),
    ]
  ),
  nb(
    "galaxy-a57-5g",
    "Samsung Galaxy A57 5G Review: The new mid-range favorite?",
    "Samsung-Galaxy-A57-5G-Review-The-new-mid-range-favorite.1340192.0.html",
    "2026-07-12",
    "Galaxy A57 5G / Exynos 1680",
    [
      f(
        "Display & build",
        "Display und Gehäuse",
        "Bright AMOLED, a lighter design and improved IP68 protection are notable strengths.",
        "Helles AMOLED-Display, leichteres Design und verbesserter IP68-Schutz sind Stärken.",
        "positive",
        ["display", "longevity"]
      ),
      f(
        "Battery & camera",
        "Akku und Kamera",
        "Measured runtime fell behind the A56 despite equal battery capacity; camera results were unexceptional.",
        "Gemessene Laufzeit unter dem A56 trotz gleicher Akkukapazität; unauffällige Kameraergebnisse.",
        "negative",
        ["battery", "camera"]
      ),
    ]
  ),
  nb(
    "iphone16-pro",
    "Apple iPhone 16 Pro smartphone review — The small Pro phone with the big display",
    "Apple-iPhone-16-Pro-smartphone-review-The-small-Pro-phone-with-the-big-display.899301.0.html",
    "2024-10-10",
    "iPhone 16 Pro / A18 Pro, 128 GB test unit",
    [
      f(
        "Camera & display",
        "Kamera und Display",
        "The compact Pro gained a larger screen and 5x optical zoom, matching the Pro Max camera configuration.",
        "Das kompakte Pro erhielt ein größeres Display und 5-fach optischen Zoom, entsprechend der Kameraausstattung des Pro Max.",
        "positive",
        ["camera", "display"]
      ),
      f(
        "Performance",
        "Leistung",
        "The review reports a faster chipset than the preceding generation.",
        "Der Test berichtet von einem schnelleren Prozessor gegenüber dem Vorgänger.",
        "positive",
        ["gaming"]
      ),
    ]
  ),
];
