import { adminNavigation } from "../_lib/admin-navigation.js";
import { adminSessionFor, AREAS, CATALOG, collectionEnabled, countryCode, EVENTS, LANGUAGES, MIN_REPORT_COUNT, ORIGIN, regionalGroup } from "../_lib/content-analytics.js";
const ROUTE = "/admin/content-analytics";
const headers = {
  "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, private, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive", "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const response = (body, status = 200) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>ONOCRA Content Analytics</title><style>
*{box-sizing:border-box}body{margin:0;background:#f6f3e9;color:#17372b;font:15px/1.55 system-ui,sans-serif}header{background:#ece7d6;border-bottom:1px solid #c4bda9;padding:20px 5%;font:700 24px Georgia,serif}main{max-width:1200px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif}section{background:#fdfbf5;border:1px solid #ddd3bd;border-radius:10px;padding:18px;margin:16px 0}nav,form{display:flex;gap:14px;flex-wrap:wrap;align-items:end}label{display:grid;gap:5px}select,input,button{font:inherit;padding:9px;border:1px solid #918a78;border-radius:6px;max-width:100%}button{background:#204e3c;color:white}a{color:#204e3c}table{border-collapse:collapse;width:100%;min-width:420px}td,th{text-align:left;padding:8px;border-bottom:1px solid #ded9c9}.scroll{overflow:auto}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.metric{font:700 32px Georgia,serif}.muted{color:#546257}small{font-size:13px}
</style></head><body><header>ONOCRA.<small>TECH</small> · Private Content Analytics</header><main>${body}</main></body></html>`, { status, headers });
const option = (value, label, selected) => `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
const select = (name, label, values, current) => `<label>${esc(label)}<select name="${esc(name)}">${values.map(([v, l]) => option(v, l, current)).join("")}</select></label>`;
const count = n => n >= MIN_REPORT_COUNT ? Number(n).toLocaleString("en-US") : n === 0 ? "0" : "Below reporting threshold";
function table(title, pairs) {
  const visible = pairs.filter(([, n]) => n >= MIN_REPORT_COUNT).sort((a, b) => b[1] - a[1]);
  const rows = visible.map(([label, n]) => `<tr><td>${esc(label)}</td><td>${esc(count(n))}</td></tr>`).join("");
  return `<section><h2>${esc(title)}</h2><div class="scroll"><table><thead><tr><th>Category</th><th>Interactions</th></tr></thead><tbody>${rows || '<tr><td colspan="2">No reportable activity.</td></tr>'}</tbody></table></div></section>`;
}
const navigation = adminNavigation("analytics");
const windowDays = ["1", "7", "30", "90", "365"];
function filters(url) {
  const p = url.searchParams;
  const period = windowDays.includes(p.get("days")) ? p.get("days") : "30";
  const country = countryCode(p.get("country"));
  const selectedCountry = p.get("country") === "ZZ" ? "ZZ" : country === "ZZ" ? "" : country;
  return {
    period, country: selectedCountry,
    area: AREAS.includes(p.get("area")) ? p.get("area") : "",
    language: LANGUAGES.includes(p.get("language")) ? p.get("language") : "",
    event: EVENTS.includes(p.get("event")) ? p.get("event") : "",
  };
}
function sumPairs(rows, label) {
  const sums = new Map();
  for (const row of rows) {
    const key = label(row);
    sums.set(key, (sums.get(key) || 0) + Number(row.n));
  }
  return [...sums.entries()];
}
async function report(db, f) {
  const today = new Date();
  const from = new Date(today.getTime() - (Number(f.period) - 1) * 86400000).toISOString().slice(0, 10);
  const to = today.toISOString().slice(0, 10);
  const where = ["day >= ?", "day <= ?"];
  const args = [from, to];
  for (const field of ["country", "area", "language", "event"]) {
    if (f[field]) { where.push(field + " = ?"); args.push(f[field]); }
  }
  // Query aggregate rows only; no visitor-level information exists.
  const result = await db.prepare("SELECT country,area,content_id,event,language,SUM(count) AS n FROM content_analytics_daily WHERE " + where.join(" AND ") + " GROUP BY country,area,content_id,event,language").bind(...args).all();
  return result.results || [];
}
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || url.pathname !== ROUTE) return response("<h1>Not found</h1>", 404);
  if (request.method !== "GET") return response("<h1>Method not allowed</h1>", 405);
  try {
    if (!await adminSessionFor(request, env)) return response('<h1>Private administration</h1><p><a href="/admin/reviews">Sign in through Reviews administration.</a></p>', 401);
    const state = collectionEnabled(env) ? "Enabled by configuration" : "Disabled — activation held";
    const heading = navigation + `<h1>Regional Content Analytics</h1><p>RA-V1.0 · Aggregate event counts, not unique visitors. No individual profiles. Country is indicative; time windows use UTC.</p><section><strong>Collection: ${esc(state)}</strong><p>Only approved content IDs and event types are accepted. Browser instrumentation, consent integration and activation are separate steps.</p></section>`;
    if (!env.CONTENT_ANALYTICS_DB) return response(heading + "<section><h2>Database setup pending</h2><p>The active deployment cannot see the dedicated <code>CONTENT_ANALYTICS_DB</code> binding. If the database and schema already exist, verify that the binding is saved for Production on the ONOCRA Pages project and redeploy. Do not change <code>REVIEW_DB</code>. Collection remains unavailable.</p></section>", 503);
    const f = filters(url);
    let rows;
    try { rows = await report(env.CONTENT_ANALYTICS_DB, f); }
    catch { return response(heading + "<section><h2>Database schema unavailable</h2><p>Verify the dedicated analytics binding and schema.</p></section>", 503); }
    const form = `<section><form method="get" action="${ROUTE}">${select("days", "Period (UTC)", windowDays.map(n => [n, n === "1" ? "Today" : "Last " + n + " days"]), f.period)}<label>Country code<input name="country" value="${esc(f.country)}" placeholder="All · US, GB, DE" maxlength="2" pattern="[A-Z]{2}"></label>${select("area", "Section", [["", "All sections"], ...AREAS.map(a => [a, a])], f.area)}${select("language", "Language", [["", "All"], ["en", "English"], ["de", "German"]], f.language)}${select("event", "Event", [["", "All"], ["view", "Page view"], ["open", "Content open"]], f.event)}<button>Filter</button><a href="${ROUTE}">Reset</a></form></section>`;
    const total = rows.reduce((n, row) => n + Number(row.n), 0);
    const totals = `<section><h2>Recorded interactions</h2><div class="metric">${esc(count(total))}</div><p class="muted">Breakdowns below ${MIN_REPORT_COUNT} interactions are omitted. Blank data is not evidence of zero website traffic.</p></section>`;
    return response(heading + form + totals +
      '<div class="grid">' + table("Regional distribution", sumPairs(rows, r => regionalGroup(r.country))) +
      table("Country distribution (ISO code)", sumPairs(rows, r => r.country)) + '</div>' +
      table("Content sections", sumPairs(rows, r => r.area)) +
      table("Most accessed content", sumPairs(rows, r => Object.hasOwn(CATALOG, r.content_id) ? CATALOG[r.content_id][1] : "Unmapped content")) +
      table("Language", sumPairs(rows, r => r.language === "de" ? "German" : "English")) +
      table("Interaction type", sumPairs(rows, r => r.event === "view" ? "Page view" : "Content open")));
  } catch { return response("<h1>Analytics administration unavailable</h1><p>Verify the administrator session and database binding.</p>", 503); }
}
