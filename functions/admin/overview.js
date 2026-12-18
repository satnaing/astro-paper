import { ORPMS_MODULES } from "../_lib/orpms-modules.js";
import { ADMIN_SECTIONS, adminNavigation } from "../_lib/admin-navigation.js";
import { adminSessionFor, collectionEnabled, ORIGIN } from "../_lib/content-analytics.js";
import { inspectRegistry } from "../_lib/gallery-control-tasks.js";
import { maintenanceSummary } from "../_lib/gallery-control-schedule.js";

import { articleAlertCounts } from "../_lib/latest-article-control.js";

const ROUTE = "/admin/overview";
const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, private, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const response = (body, status = 200, extra = {}) => new Response(body, { status, headers: { ...HEADERS, ...extra } });
const signIn = () => response(null, 303, { Location: "/admin/reviews" });
function dashboard(env, session, taskRegistry, selectedId) {
  // Binding availability is not a schema validation or an activation approval.
  const binding = env.CONTENT_ANALYTICS_DB ? "Database binding present; verify schema in analytics" : "Database binding unavailable in this deployment";
    const collection = collectionEnabled(env) ? "Collection enabled by configuration" : "Collection disabled";

  let articleStatus = "Article review register unavailable";
  try {
    const a = articleAlertCounts();
    articleStatus = `${a.total} registered · ${a.actionRequired + a.overdue + a.dueToday} need attention · ${a.dueSoon} upcoming within 7 days`;
  } catch {
    /* Do not prevent access to other administration modules. */
  }

  const alerts = maintenanceSummary(taskRegistry.events);

  const sectionStatus = section =>

      section.id === "analytics"
        ? `<p class="status">${binding}<br>${collection}</p>`
        : section.id === "articles"
          ? `<p class="status">${articleStatus}</p>`
          : section.id === "gallery-control"
            ? `<p class="status">${taskRegistry.ready ? `${alerts.overdue} overdue · ${alerts.due} due today · ${alerts.upcoming} due in 3 days` : "Operational task storage setup pending"}<br>Brand model and regional-price review alerts</p>`
            : "";

  const sectionCard = section => {
    const status = sectionStatus(section);
    return `<a class="module" href="${section.href}"><h2>${section.label}</h2><p>${section.detail}</p>${status}<span class="open">Open section &rarr;</span></a>`;
  };
  const cards = ORPMS_MODULES.filter(module => module.state !== "archived" && module.state !== "disabled").map(module => {
    const sections = module.sections.map(id => ADMIN_SECTIONS.find(section => section.id === id)).filter(Boolean);
    if (module.state !== "active" || !sections.length) return `<article class="module planned"><span class="symbol" aria-hidden="true">${module.icon}</span><h2>${module.title}</h2><p>Planned module</p></article>`;
    return `<a class="module" href="${ROUTE}?module=${module.id}"><span class="symbol" aria-hidden="true">${module.icon}</span><h2>${module.title}</h2><p>${sections.map(section => section.label).join(" · ")}</p>${sections.map(sectionStatus).join("")}<span class="open">Open module &rarr;</span></a>`;
  }).join("");
  const selected = ORPMS_MODULES.find(module => module.id === selectedId && module.state === "active");
  const selectedCards = selected ? selected.sections.map(id => ADMIN_SECTIONS.find(section => section.id === id)).filter(Boolean).map(sectionCard).join("") : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>ONOCRA · ORPMS</title><style>
*{box-sizing:border-box}body{margin:0;background:#faf7ee;color:#20392e;font:16px/1.55 system-ui,sans-serif}header{padding:20px 5%;border-bottom:2px solid #bca56b;background:#eee8d8;display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}.brand{font:700 29px Georgia,serif;letter-spacing:.035em}.brand sup{font-size:.48em;margin-left:1px;color:#356143}main{max-width:1180px;margin:auto;padding:24px 20px 50px}h1,h2{font-family:Georgia,serif;line-height:1.25}h1{font-size:32px;margin:22px 0 6px}h2{font-size:22px;margin:0 0 10px}p{margin:8px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:16px;margin:24px 0}.module{color:inherit;text-decoration:none;padding:22px;display:flex;flex-direction:column;min-height:180px;border:1px solid #c8bfa8;border-radius:12px;background:#fffdf6;box-shadow:0 5px 13px #20392e0a}.module:hover{border-color:#456553;background:#f5f2e6}.module p{color:#53645a}.open{display:block;margin-top:auto;padding-top:14px;font-weight:700;color:#214e39}.status{font-size:13px;border-left:3px solid #a68d4d;padding:8px;background:#f3eee0}button{font:inherit;font-weight:600;border:1px solid #204b39;border-radius:7px;background:#204b39;color:white;padding:9px 15px;cursor:pointer}a:focus-visible,button:focus-visible{outline:3px solid #a88335;outline-offset:3px}footer{color:#59665d;font-size:13px}
.hero{border:1px solid #c8bfa8;border-radius:14px;overflow:hidden;background:#eee8d8;margin:16px 0 24px}.hero img{display:block;width:100%;height:clamp(130px,22vw,250px);object-fit:cover}.hero-copy{padding:20px}.logo{width:180px;max-width:45vw;height:auto;display:block}.symbol{font-size:30px;color:#456553}.planned{opacity:.75}.back{display:inline-block;margin:12px 0;color:inherit}.module:focus-visible{outline:3px solid #a88335}@media(prefers-color-scheme:dark){body{background:#182820;color:#f4efdf}main .module{background:#263a30;border-color:#68776b}main .module p,main .open,footer{color:#e4e9dc}main .status{background:#34463a;color:#f4efdf}.hero{background:#263a30;border-color:#68776b}.symbol{color:#d5c18a}header{color:#20392e}}</style></head><body><header><div><img class="logo" src="/Header/logonamehero.onocra-optimized.webp" alt="ONOCRA"><small>Private administration · ORPMS V1.0</small></div><form method="post" action="/admin/reviews"><input type="hidden" name="action" value="logout"><input type="hidden" name="csrf" value="${session.csrf}"><button>Sign out</button></form></header><main>${adminNavigation("home")}${selected ? `<a class="back" href="${ROUTE}">&larr; ORPMS Home</a><h1>${selected.title}</h1><div class="grid">${selectedCards}</div>` : `<section class="hero"><img src="/homepage/hero-image-light.webp" alt="" /><div class="hero-copy"><h1>Resource Planning &amp; Management System</h1><p>Administration overview</p><p>Plan · Develop · Manage · Monitor</p></div></section><h2>Functional modules</h2><div class="grid">${cards}</div>`}${selected?.id === "gallery" ? `<section class="module"><h2>Phones pricing register · GC07</h2><p>441/441 regional records populated; 100 evidence holds. Register coverage is not verified offer coverage or live display verification.</p><table><thead><tr><th>Brand</th><th>Models</th><th>Regional rows</th><th>Holds</th></tr></thead><tbody><tr><td>Apple</td><td>21</td><td>63</td><td>0</td></tr><tr><td>Samsung</td><td>75</td><td>225</td><td>23</td></tr><tr><td>Google</td><td>12</td><td>36</td><td>15</td></tr><tr><td>Xiaomi</td><td>24</td><td>72</td><td>29</td></tr><tr><td>Motorola</td><td>4</td><td>12</td><td>7</td></tr><tr><td>Nothing</td><td>11</td><td>33</td><td>26</td></tr></tbody></table><p>Snapshot: 17 Dec 2026. Configuration and VM gates unchanged.</p></section>` : ""}<footer>Confidential operational workspace. Access and publication controls remain separate.</footer></main></body></html>`;
}
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || ![ROUTE, ROUTE + "/"].includes(url.pathname)) return response("Not found", 404);
  if (!["GET", "HEAD"].includes(request.method)) return response("Method not allowed", 405, { Allow: "GET, HEAD" });
  try {
    const session = await adminSessionFor(request, env);
    if (!session || typeof session.csrf !== "string" || !/^[a-f0-9]{64}$/.test(session.csrf)) return signIn();
    if (request.method === "HEAD") return response(null);
    const taskRegistry = await inspectRegistry(env.REVIEW_DB);
    return response(dashboard(env, session, taskRegistry, url.searchParams.get("module")));
  } catch {
    return response("Administration unavailable. Check the private session and Reviews database binding.", 503);
  }
}
