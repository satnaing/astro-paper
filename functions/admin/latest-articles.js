import { adminNavigation } from "../_lib/admin-navigation.js";
import { adminSessionFor, ORIGIN } from "../_lib/content-analytics.js";
import { articleInventory, articleAlertCounts } from "../_lib/latest-article-control.js";

const ROUTE = "/admin/latest-articles";
const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, private, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const response = (body, status = 200, extra = {}) => new Response(body, { status, headers: { ...HEADERS, ...extra } });
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const safePath = value => typeof value === "string" && /^\/(?!\/)[a-z0-9/?&=#._%-]+$/i.test(value) ? value : "/guides/";
function render() {
  const counts = articleAlertCounts();
  const rows = articleInventory();
  const metrics = [["Registered items",counts.total],["Action required",counts.actionRequired],["Overdue",counts.overdue],["Due today",counts.dueToday],["Within 7 days",counts.dueSoon],["Scheduled",counts.scheduled]];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>ONOCRA · Latest articles</title><style>
*{box-sizing:border-box}body{margin:0;background:#faf7ee;color:#20392e;font:16px/1.5 system-ui,sans-serif}header{background:#eee8d8;padding:20px 5%;border-bottom:2px solid #bca56b;font:700 29px Georgia,serif}header sup{font-size:.48em;color:#356143}main{max-width:1180px;margin:auto;padding:20px}h1,h2{font-family:Georgia,serif}a{color:#214e39}a:focus-visible{outline:3px solid #a88335;outline-offset:3px}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:20px 0}.tile,.item{background:#fffdf6;border:1px solid #c8bfa8;border-radius:10px;padding:16px}.tile strong{display:block;font-size:26px}.list{display:grid;gap:12px}.item h2{font-size:20px;margin:6px 0}.item p{margin:8px 0}.badge{padding:4px 10px;border-radius:30px;display:inline-block;font-weight:700;background:#e3eddf;color:#234637}.urgent{background:#f4ded6;color:#8a281b}.soon{background:#efe2b8;color:#694a12}.facts{display:flex;flex-wrap:wrap;gap:8px 20px;color:#47594e;font-size:14px}.links{display:flex;gap:18px;flex-wrap:wrap}small{color:#526458}code{overflow-wrap:anywhere}.notice{border-left:4px solid #ae8d43;background:#f4eddb;padding:12px}
</style></head><body><header>ONOCRA.<sup>TECH</sup></header><main>${adminNavigation("articles")}<h1>Latest from ONOCRA — Article inventory</h1><p>D&amp;G · Read &amp; Learn · private editorial maintenance</p><div class="metrics">${metrics.map(([k,v])=>`<div class="tile"><small>${k}</small><strong>${v}</strong></div>`).join("")}</div><p class="notice">Review alerts are calculated daily on access (UTC). First reviews are scheduled; later due dates follow completed review history. Keep an unresolved finding open until editorial checks are complete. This register does not publish or send subscriber messages.</p><p>Review cycles: 7 days for security and seasonal buying guidance, 14 days for changing connectivity policy, 30 days for general technology guidance. Review the sources, accuracy, applicability, translations and public links; record the outcome in the versioned article register.</p><div class="list">${rows.map(r=>`<section class="item"><div class="facts"><span>${esc(r.id)} · ${esc(r.hub)}</span><span>${esc(r.kindLabel)}</span><span class="badge ${["Action required","Overdue","Due today"].includes(r.status)?"urgent":r.status==="Due soon"?"soon":""}">${esc(r.status)}</span></div><h2>${esc(r.title)}</h2><div class="facts"><span>Originally published: ${esc(r.originalPublishedDate ?? "Not verified")}</span><span>Last completed review: ${esc(r.lastReview ?? "Not recorded")}</span><span>Next review: <strong>${esc(r.nextDue)}</strong></span><span>Cycle: ${r.reviewEveryDays} days</span></div><p>${esc(r.reviewScope)}</p><p><small>${esc(r.language)} · Source: <code>${esc(r.sourceFile)}</code></small></p>${r.reviewHistory.length?`<details><summary>Review history</summary><ul>${r.reviewHistory.map(e=>`<li>${esc(e.date)} · ${esc(e.outcome)} · ${esc(e.note)}</li>`).join("")}</ul></details>`:""}<div class="links"><a href="${esc(safePath(r.hubOrArticlePath))}">Open article or hub item →</a><a href="${esc(safePath(r.readingPath))}">D&amp;G reading area →</a></div></section>`).join("")}</div><p><small>Source of record: functions/_lib/latest-article-register.json. Add future articles as new stable records and retain review history. Publication and approval are separate.</small></p></main></body></html>`;
}
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || ![ROUTE, ROUTE + "/"].includes(url.pathname)) return response("Not found", 404);
  if (!["GET","HEAD"].includes(request.method)) return response("Method not allowed", 405, { Allow: "GET, HEAD" });
  try {
    if (!await adminSessionFor(request, env)) return response(null, 303, { Location: "/admin/reviews" });
    return response(request.method === "HEAD" ? null : render());
  } catch {
    return response("Private article inventory unavailable.", 503);
  }
}
