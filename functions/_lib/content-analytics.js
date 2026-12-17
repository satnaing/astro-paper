// RA-V1.0: explicit, bounded content event vocabulary. No visitor identifiers.
export const CATALOG = Object.freeze({
  home: ["website", "Home", ["view"]],
  "guides-hub": ["diagnostics-guides", "Diagnostics & Guides", ["view"]],
  "guides-step-2": ["diagnostics-guides", "D&G step 2", ["view"]],
  "guides-step-3": ["diagnostics-guides", "D&G step 3", ["view"]],
  "guides-step-4": ["diagnostics-guides", "D&G step 4", ["view"]],
  "guides-step-5": ["diagnostics-guides", "D&G step 5", ["view"]],
  "parenting-hub": ["digital-parenting", "Digital Parenting", ["view"]],
  "parenting-source-archive": ["digital-parenting", "Parenting source archive", ["open"]],
  "ethical-ai-t01": ["training", "Understanding AI", ["open"]],
  "ethical-ai-t02": ["training", "Ethical boundaries", ["open"]],
  "ethical-ai-t03": ["training", "AI and independent learning", ["open"]],
  "ethical-ai-t04": ["training", "AI companions and wellbeing", ["open"]],
  "ethical-ai-t05-preview": ["training", "Premium training preview", ["open"]],
  "phones-hub": ["phones", "Phones hub", ["view"]],
  "phones-gallery": ["phones", "Phones gallery", ["view"]],
  "tablets-gallery": ["tablets", "Tablets gallery", ["view"]],
  "computers-hub": ["computers", "Computers hub", ["view"]],
  "computers-gallery": ["computers", "Computers gallery", ["view"]],
  "internet-hub": ["internet", "Internet hub", ["view"]],
});
export const LANGUAGES = ["en", "de"];
export const AREAS = [...new Set(Object.values(CATALOG).map(row => row[0]))];
export const EVENTS = ["view", "open"];
export const ORIGIN = "https://onocra.com";
export const MIN_REPORT_COUNT = 5;
export const collectionEnabled = env => env.CONTENT_ANALYTICS_ENABLED === "true";
export const countryCode = code => typeof code === "string" && /^[A-Z]{2}$/.test(code) && code !== "XX" ? code : "ZZ";
const europe = new Set("AL AD AT BY BE BA BG HR CY CZ DK EE FI FR GE GR HU IS IE IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA VA".split(" "));
const middleEast = new Set("BH EG IR IQ IL JO KW LB OM PS QA SA SY TR AE YE".split(" "));
const asia = new Set("AF AM AZ BD BT BN KH CN HK IN ID JP KZ KG LA MO MY MV MN MM NP KP KR PK PH SG LK TW TJ TH TL TM UZ VN".split(" "));
export function regionalGroup(country) {
  if (["US", "GB", "DE"].includes(country)) return country;
  if (country === "ZZ") return "Unknown";
  if (europe.has(country)) return "Other Europe";
  if (middleEast.has(country)) return "Middle East";
  if (asia.has(country)) return "Asia";
  return "Rest of world";
}
export function validateEvent(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  if (Object.keys(value).sort().join(",") !== "contentId,event,language") return null;
  const { contentId, event, language } = value;
  if (typeof contentId !== "string" || !Object.hasOwn(CATALOG, contentId) || !LANGUAGES.includes(language)) return null;
  const [area, , allowed] = CATALOG[contentId];
  return allowed.includes(event) ? { contentId, area, event, language } : null;
}
// Match existing private Reviews administration session protocol, read only.
export async function adminSessionFor(request, env) {
  const token = (request.headers.get("Cookie") || "").split(";").map(s => s.trim())
    .find(s => s.startsWith("__Host-onocra-review-admin="))?.slice("__Host-onocra-review-admin=".length) || "";
  const password = env.REVIEW_ADMIN_PASSWORD;
  if (!/^[a-f0-9]{64}$/.test(token) || typeof password !== "string" ||
      password.length < 24 || password.length > 256 || !env.REVIEW_DB) return null;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const hash = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode("session:" + token))), b => b.toString(16).padStart(2, "0")).join("");
  return env.REVIEW_DB.prepare("SELECT csrf, expires_at FROM review_admin_sessions WHERE token_hash=? AND expires_at>?")
    .bind(hash, Math.floor(Date.now() / 1000)).first();
}
