import { adminNavigation } from "../_lib/admin-navigation.js";
import { adminSessionFor, ORIGIN } from "../_lib/content-analytics.js";
import snapshot from "../_lib/gallery-control.generated.js";
import { DOMAINS, TASKS, taskRows, inspectRegistry } from "../_lib/gallery-control-tasks.js";
import { SCHEDULE, maintenanceRows, maintenanceSummary } from "../_lib/gallery-control-schedule.js";
export { inspectRegistry };

const ROUTE = "/admin/gallery-control";
const MARKETS = ["US", "UK", "DE"];
const galleryDomains = ["phones", "tablets", "computers"];
const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, private, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const respond = (body, status = 200, extra = {}) => new Response(body, { status, headers: { ...HEADERS, ...extra } });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const hidden = (name, value) => `<input type="hidden" name="${esc(name)}" value="${esc(value)}">`;
const q = (db, sql, ...args) => db.prepare(sql).bind(...args);
function equal(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; ++i) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}


async function readForm(request) {
  if (!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get("Content-Type") || "")) throw Error("format");
  const reader = request.body?.getReader();
  if (!reader) throw Error("body");
  let bytes = 0, body = "";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > 4096) { await reader.cancel(); throw Error("size"); }
    body += decoder.decode(value, { stream: true });
  }
  const form = new URLSearchParams(body + decoder.decode());
  const fields = ["csrf", "task", "status", "expected", "note", "domain", "lane", "filter"];
  if ([...form].length !== fields.length || fields.some(key => form.getAll(key).length !== 1)) throw Error("fields");
  return form;
}

function filters(p) {
  const domain = p.get("domain"), lane = p.get("lane"), filter = p.get("filter"), market = p.get("market"), schedule = p.get("schedule");
  return {
    domain: Object.hasOwn(DOMAINS, domain) ? domain : "all",
    lane: ["mandatory", "supplementary"].includes(lane) ? lane : "mandatory",
    filter: ["completed", "pending"].includes(filter) ? filter : "all",
    market: MARKETS.includes(market) ? market : "all",
    brand: (p.get("brand") || "").slice(0, 80),
    search: (p.get("search") || "").trim().slice(0, 100),
    gaps: p.get("gaps") === "1",
    schedule: ["alerts","upcoming","models","prices"].includes(schedule) ? schedule : "all",
  };
}
function route(f, changes = {}) {
  const v = { ...f, ...changes };
  return ROUTE + "?" + new URLSearchParams(Object.entries(v).filter(([,value]) => value !== "" && value !== false).map(([k,value]) => [k, value === true ? "1" : String(value)]));
}
const link = (f, label, changes, active = false) => `<a class="chip${active ? " active" : ""}" href="${esc(route(f,changes))}${Object.hasOwn(changes,"schedule")?"#schedule":""}"${active ? ' aria-current="true"' : ""}>${esc(label)}</a>`;
const option = (value, label, selected) => `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
const ratio = (a,b) => Number.isSafeInteger(a) && Number.isSafeInteger(b) && b > 0 ? `${a} / ${b}` : "Unverified";
function metric(label, numerator, denominator) {
  const value = ratio(numerator, denominator);
  const pct = value === "Unverified" ? 0 : Math.round(100 * numerator / denominator);
  return `<div class="metric"><span>${esc(label)}</span><strong>${value}</strong>${value === "Unverified" ? "" : `<progress value="${pct}" max="100" aria-label="${esc(label)}"></progress>`}</div>`;
}

function cards(f) {
  return galleryDomains.map(domain => {
    const d = snapshot.domains?.[domain];
    const audited = d?.status === "audited";
    const description = domain === "phones" ? "Descriptive CTS fields" : "Displayed specification fields";
    return `<article class="domain"><h2><a href="${esc(route(f,{domain,brand:"",search:"",market:"all",gaps:false,filter:"all"}))}">${esc(DOMAINS[domain])}</a></h2>
      <p class="status">${audited ? "Audited gallery • " + d.modelCount + " models" : d?.status === "planned" ? "Catalogue planned • placeholder shelves only" : "Deployment inventory unverified"}</p>
      ${audited ? metric("Image candidates",d.images,d.modelCount)+metric(description,d.specPresent,d.specTotal)+metric("Regional indicative references",d.pricePresent,d.priceTotal) : ""}
      ${audited && domain === "phones" ? `<p>Archived seller estimate cells: ${d.archivePrice}. Separate from Value Matrix evidence.</p>` : ""}
      ${audited && domain === "tablets" ? "<p>Tablet price counts reflect rows eligible for gallery display at build time. Not an approval of CTS scoring or cellular variants.</p>" : ""}
      <a class="chip" href="${esc(route(f,{domain,brand:"",search:"",market:"all",gaps:false,filter:"all"}))}#inventory">Open inventory</a></article>`;
  }).join("");
}
function inventory(f) {
  const d = snapshot.domains?.[f.domain];
  if (!galleryDomains.includes(f.domain)) return "";
  if (d?.status !== "audited") return `<section id="inventory"><h2>${esc(DOMAINS[f.domain])} inventory</h2><p>${d?.status === "planned" ? "No model catalogue is yet published in this gallery." : "No verified deployment snapshot. Records and percentages are held."}</p></section>`;
  const brands = [...new Set(d.records.map(r => r.brand))].sort();
  const markets = f.market === "all" ? MARKETS : [f.market];
  const rows = selectedInventory(d,f);
  const fields = row => markets.map(m => `${m}: ${row.fields[m].required-row.fields[m].missing.length}/${row.fields[m].required}`).join(" · ");
  const prices = row => markets.map(m => `${m}: ${row.prices[m].length ? row.prices[m].map(kind => ({ "gallery-archived": "dated estimate", "manufacturer-new": "manufacturer", "local-single-source": "seller", "overseas-converted": "overseas" })[kind] ?? "reference").join(", ") : "missing"}`).join(" · ");
  const gaps = row => markets.flatMap(m => row.fields[m].missing.map(key => m+": "+key)).join(", ") || "None";
  const summarise = (list, ms) => {
    let presentFields=0,totalFields=0,prices=0;
    for (const r of list) for (const m of ms) {
      const f=r.fields[m]; totalFields+=f.required; presentFields+=f.required-f.missing.length; prices+=Boolean(r.prices[m].length);
    }
    return { models:list.length, fields:ratio(presentFields,totalFields), prices:ratio(prices,list.length*ms.length) };
  };
  const brandRows = brands.map(b=>{
    const n=summarise(d.records.filter(r=>r.brand===b),MARKETS);
    return `<tr><th scope="row">${esc(b)}</th><td>${n.models}</td><td>${n.fields}</td><td>${n.prices}</td></tr>`;
  }).join("");
  const marketRows = MARKETS.map(m=>{
    const n=summarise(d.records,[m]);
    return `<tr><th scope="row">${m}</th><td>${n.models}</td><td>${n.fields}</td><td>${n.prices}</td></tr>`;
  }).join("");
  return `<section id="inventory"><h2>${esc(DOMAINS[f.domain])} inventory</h2>
    <div class="grid totals"><div class="scroll"><h3>Brand coverage</h3><table><thead><tr><th>Brand</th><th>Models</th><th>Specs</th><th>Prices</th></tr></thead><tbody>${brandRows}</tbody></table></div>
    <div class="scroll"><h3>Regional coverage</h3><table><thead><tr><th>Region</th><th>Models</th><th>Specs</th><th>Prices</th></tr></thead><tbody>${marketRows}</tbody></table></div></div>
    <form class="filters" method="get" action="${ROUTE}">${hidden("domain",f.domain)}${hidden("lane",f.lane)}${hidden("filter",f.filter)}
    <label>Brand<select name="brand">${option("","All brands",f.brand)}${brands.map(b=>option(b,b,f.brand)).join("")}</select></label>
    <label>Market<select name="market">${option("all","All markets",f.market)}${MARKETS.map(m=>option(m,m,f.market)).join("")}</select></label>
    <label>Search model<input name="search" value="${esc(f.search)}" maxlength="100"></label>
    <label class="check"><input type="checkbox" name="gaps" value="1"${f.gaps?" checked":""}> Gaps only</label>
    <button>Apply</button><a class="chip" href="${esc(route(f,{format:"csv"}))}">Export filtered inventory CSV</a></form>
    <p>${rows.length} of ${d.modelCount} models · price presence means a dated/indicative reference, not verified live stock.</p>
    <div class="scroll"><table><thead><tr><th>Brand / model</th><th>Year / condition</th><th>Image candidate</th><th>Specifications</th><th>Prices</th><th>Missing fields</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r.brand)} · ${esc(r.name)}</th><td>${esc(r.year)} · ${esc(r.condition)}</td><td>${r.image?"Present":"Pending"}</td><td>${esc(fields(r))}</td><td>${esc(prices(r))}</td><td>${esc(gaps(r))}</td></tr>`).join("") || '<tr><td colspan="6">No models match the filters.</td></tr>'}</tbody></table></div>
    ${f.domain === "phones" ? `<p>Supplementary measured-test coverage: ${ratio(d.measured,d.measuredTotal)}. Excluded from launch-ready descriptive coverage.</p>` : ""}</section>`;
}

function selectedInventory(d, f) {
  const markets = f.market === "all" ? MARKETS : [f.market];
  return d.records.filter(r =>
    (!f.brand || r.brand === f.brand) &&
    (!f.search || (r.name+" "+r.id+" "+r.brand).toLowerCase().includes(f.search.toLowerCase())) &&
    (!f.gaps || !r.image || markets.some(m=>r.fields[m].missing.length || !r.prices[m].length))
  );
}
function csvCell(value) {
  let s = String(value ?? "");
  if (/^[\s]*[=+\-@]/.test(s)) s = "'" + s;
  return '"' + s.replaceAll('"','""') + '"';
}
function exportInventory(f) {
  const d = snapshot.domains?.[f.domain];
  if (!galleryDomains.includes(f.domain) || d?.status !== "audited") return respond("Inventory unavailable",404);
  const markets = f.market === "all" ? MARKETS : [f.market];
  const rows = [["Model ID","Brand","Model","Year","Condition","Market","Image candidate","Specification fields present","Fields required","Missing specification fields","Price reference kinds"]];
  for (const row of selectedInventory(d,f)) for (const m of markets) {
    const fields=row.fields[m];
    rows.push([row.id,row.brand,row.name,row.year,row.condition,m,row.image?"present":"pending",fields.required-fields.missing.length,fields.required,fields.missing.join("; "),row.prices[m].join("; ")||"missing"]);
  }
  return respond("\uFEFF"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n",200,{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":`attachment; filename="onocra-${f.domain}-inventory.csv"`});
}

function tasks(f, registry, session) {
  const all = taskRows(snapshot, registry.events);
  const scope = all.filter(t => (f.domain === "all" || t.domain === f.domain));
  const mandatory = scope.filter(t=>t.lane==="mandatory");
  const supplement = scope.filter(t=>t.lane==="supplementary");
  const selected = f.lane==="mandatory"?mandatory:supplement;
  const completed = selected.filter(t=>t.status==="completed").length;
  const shown = selected.filter(t=>f.filter==="all"||t.status===f.filter);
  const statusLinks = ["all","pending","completed"].map(s=>link(f, (s==="all"?"All":s==="pending"?"Pending":"Completed")+" ("+(s==="all"?selected.length:s==="pending"?selected.length-completed:completed)+")",{filter:s},f.filter===s)).join("");
  const rows = shown.map(t=>{
    const status=t.status==="completed"?"Completed":"Pending";
    const action=t.status==="completed"?"pending":"completed";
    const date=t.date ? new Date(t.date*1000).toISOString().slice(0,10) : "";
    const control=t.auto?"Automatic — evidence only":registry.ready?
      `<form class="task-action" method="post" action="${ROUTE}">${hidden("csrf",session.csrf)}${hidden("task",t.id)}${hidden("status",action)}${hidden("expected",t.head)}${hidden("domain",f.domain)}${hidden("lane",f.lane)}${hidden("filter",f.filter)}
        <input name="note" aria-label="Optional note for ${esc(t.title)}" maxlength="300" placeholder="Optional note"><button class="${action==="pending"?"secondary":""}">${action==="completed"?"Mark complete":"Reopen"}</button></form>`:"Migration required";
    return `<tr><th scope="row">${esc(t.title)}<small>${esc(DOMAINS[t.domain])}</small></th><td><span class="state ${t.status}">${status}</span><small>${esc(t.detail)}${date?" · "+esc(date):""}</small>${t.note?`<small>${esc(t.note)}</small>`:""}</td><td>${control}</td></tr>`;
  }).join("");
  return `<section id="tasks"><h2>Things to do</h2><p>Mandatory tasks are the launch checklist. Supplementary work does not block launch. A manual completion records an administrative decision only; it cannot approve publication, prices or assessment scores.</p>
    ${registry.ready ? '<p class="state completed">Task register available · changes are recorded in D1</p>' : '<p class="notice">Task storage setup pending. Apply <code>scripts/sql/gallery-control-tasks-v1.sql</code> to REVIEW_DB; task buttons stay disabled until the required schema is present.</p>'}
    <form method="get" class="filters" action="${ROUTE}"><label>Task domain<select name="domain">${option("all","All workstreams",f.domain)}${Object.entries(DOMAINS).map(([k,v])=>option(k,v,f.domain)).join("")}</select></label>${hidden("lane",f.lane)}${hidden("filter",f.filter)}<button>Show tasks</button></form>
    <nav aria-label="Task category">${link(f,"Mandatory ("+mandatory.length+")",{lane:"mandatory",filter:"all"},f.lane==="mandatory")}${link(f,"Supplementary ("+supplement.length+")",{lane:"supplementary",filter:"all"},f.lane==="supplementary")}</nav>
    <nav aria-label="Task status">${statusLinks}</nav><p><strong>${completed} / ${selected.length}</strong> tasks completed for this view.</p>
    <div class="scroll"><table><thead><tr><th>Task</th><th>State / evidence</th><th>Action</th></tr></thead><tbody>${rows||'<tr><td colspan="3">No tasks in this view.</td></tr>'}</tbody></table></div></section>`;
}
function maintenance(f, registry, session) {
  const full = maintenanceRows(registry.events);
  const summary = maintenanceSummary(registry.events);
  const scope = full.filter(r=>f.domain==="all"||f.domain===r.domain);
  const shown=scope.filter(r=>f.schedule==="all"||(f.schedule==="alerts"&&["due","overdue"].includes(r.state))||(f.schedule==="upcoming"&&r.state==="upcoming")||f.schedule===r.kind);
  const scheduleLinks = [["all","All reviews"],["alerts","Due / overdue"],["upcoming","Next 3 days"],["models","Latest models"],["prices","Pricing"]].map(([k,label])=>link(f,label,{schedule:k},f.schedule===k)).join("");
  const rows=shown.map(r=>{
    const label=({overdue:"Overdue",due:"Due today",upcoming:"Upcoming",scheduled:"Scheduled"})[r.state];
    const control=registry.ready?(r.canRecord?`<form method="post" class="task-action" action="${ROUTE}">${hidden("csrf",session.csrf)}${hidden("task",r.id)}${hidden("status","completed")}${hidden("expected",r.head)}${hidden("domain",f.domain)}${hidden("lane",f.lane)}${hidden("filter",f.filter)}<input name="note" aria-label="Review outcome for ${esc(r.brand)} ${esc(r.market)}" required maxlength="300" placeholder="Review outcome"><button>Record review</button></form>`:"Review recorded today"):"Migration required";
    return `<tr><th scope="row">${esc(DOMAINS[r.domain])} · ${esc(r.brand)}<small>${esc(r.title)} · ${esc(r.market)}</small></th><td>Every ${r.days} days</td><td>${esc(r.last||"Not recorded")}${r.note?`<small>${esc(r.note)}</small>`:""}</td><td>${esc(r.due)}<small><span class="state ${["due","overdue"].includes(r.state)?"pending":r.state==="upcoming"?"upcoming":"neutral"}">${label}</span></small></td><td>${control}</td></tr>`;
  }).join("");
  return `<section id="schedule"><h2>Maintenance planning &amp; alerts</h2>
    <p>Weekly brand model checks and fortnightly regional price reviews. Record the outcome even when nothing changes. Next due date rolls from the latest recorded review; dates are UTC. These are operational reminders, not price-validity cutoffs or launch blockers.</p>
    ${registry.ready?`<div class="alerts"><strong>${summary.overdue} overdue · ${summary.due} due today · ${summary.upcoming} due within 3 days</strong><span>All domains · ${summary.total} recurring reviews</span></div>`:'<p class="notice">Alert schedule preview only — completion history is unavailable until the task register schema is installed.</p>'}
    <nav aria-label="Maintenance filters">${scheduleLinks}${f.domain!=="all"?link(f,"All domains",{domain:"all",schedule:"all"}):""}</nav>
    <div class="scroll"><table><thead><tr><th>Review</th><th>Frequency</th><th>Last reviewed / outcome</th><th>Next due (UTC)</th><th>Action</th></tr></thead><tbody>${rows||'<tr><td colspan="5">No recurring reviews in this view.</td></tr>'}</tbody></table></div>
    <p>Alerts appear on the private administration overview and here. No email or subscriber notifications are sent.</p></section>`;
}
function page(f, registry, session) {
  const stamp = snapshot.generatedAt ? new Date(snapshot.generatedAt).toISOString() : "Not generated";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>ONOCRA Gallery Inventory &amp; Readiness</title><style>
*{box-sizing:border-box}body{margin:0;background:#faf7ee;color:#20392e;font:16px/1.5 system-ui,sans-serif}header{padding:18px 5%;background:#eee8d8;border-bottom:2px solid #bca56b;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.brand{font:700 29px Georgia,serif}main{max-width:1240px;margin:auto;padding:20px 18px 50px}h1,h2{font-family:Georgia,serif;line-height:1.25}h1{font-size:30px;margin-bottom:5px}h2{font-size:22px;margin:0 0 10px}p{margin:8px 0 13px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:14px}.domain,section{background:#fffdf6;border:1px solid #cac2ab;border-radius:12px;padding:16px;margin:14px 0}.status{font-size:14px;color:#526153}.metric{display:grid;grid-template-columns:1fr auto;gap:5px;margin:12px 0}.metric span{font-size:13px}progress{grid-column:1/-1;width:100%;height:10px;accent-color:#246449}.chip,button{display:inline-block;text-decoration:none;padding:8px 13px;border:1px solid #bcb39e;border-radius:7px;background:#f5f1e5;color:#204b39;font:inherit;font-weight:600;cursor:pointer;margin:3px 5px 3px 0}button,.chip.active{background:#204b39;color:#fffdf5;border-color:#204b39}button.secondary{background:#e9e4d8;color:#204b39}.filters{display:flex;gap:10px;align-items:end;flex-wrap:wrap;margin:10px 0}.filters label,.task-action label{display:grid;gap:4px;font-size:14px;font-weight:600}.filters .check{display:flex;align-items:center;gap:5px}input,select{font:inherit;border:1px solid #b5b3a6;border-radius:6px;padding:8px;background:white;color:#20392e;max-width:100%}input[type=checkbox]{padding:0}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;min-width:640px}th,td{padding:10px;border-bottom:1px solid #ded8c7;vertical-align:top;text-align:left}thead th{background:#eee9dc}.totals table{min-width:290px}.totals h3{font-size:16px;margin:6px 0}small{display:block;color:#546358;font-size:12px;margin:4px 0;overflow-wrap:anywhere}.state{display:inline-block;font-size:13px;font-weight:700;padding:3px 8px;border-radius:6px}.completed{background:#d5eddb;color:#174d31}.pending{background:#f5e7bb;color:#684a12}.upcoming{background:#dce9f5;color:#224667}.neutral{background:#ebe9e2;color:#454b43}.alerts{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;background:#f1e8d1;border-left:4px solid #a68d4d;padding:12px;margin:12px 0}.notice{background:#f5e7bb;padding:10px;border-radius:7px}.task-action{display:flex;align-items:end;gap:6px;flex-wrap:wrap}.task-action input{width:155px}.task-action label{font-size:11px}.sr{max-width:220px}footer{color:#546358;font-size:13px}a{color:#20533e}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #a88335;outline-offset:3px}@media(max-width:650px){main{padding:14px 10px}header{padding:12px}h1{font-size:25px}.domain,section{padding:12px}.grid{grid-template-columns:1fr}}
</style></head><body><header><div class="brand">ONOCRA.<sup>TECH</sup></div><form method="post" action="/admin/reviews">${hidden("action","logout")}${hidden("csrf",session.csrf)}<button>Sign out</button></form></header><main>${adminNavigation("gallery-control")}<h1>Gallery Inventory &amp; Readiness</h1><p>Private operational controls · deployment audit: ${esc(stamp)} (UTC). Counts derive from the generated gallery, not manual entries.</p><div class="grid">${cards(f)}</div>${tasks(f,registry,session)}${inventory(f)}${maintenance(f,registry,session)}<footer>Operational status is separate from public publication, scoring, live purchase availability and consent controls.</footer></main></body></html>`;
}

export async function onRequest({request,env}) {
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || ![ROUTE, ROUTE+"/"].includes(url.pathname)) return respond("Not found",404);
  if (!["GET","HEAD","POST"].includes(request.method)) return respond("Method not allowed",405,{Allow:"GET, HEAD, POST"});
  try {
    const session = await adminSessionFor(request,env);
    if (!session || typeof session.csrf !== "string" || !/^[a-f0-9]{64}$/.test(session.csrf)) return respond(null,303,{Location:"/admin/reviews"});
    const f = filters(url.searchParams);
    if (request.method === "HEAD") return respond(null);
    if (request.method === "GET") {
      if (url.searchParams.get("format")==="csv") return exportInventory(f);
      const registry = await inspectRegistry(env.REVIEW_DB);
      return respond(page(f,registry,session));
    }
    if (request.headers.get("Origin") !== ORIGIN) return respond("Forbidden",403);
    let form;
    try { form = await readForm(request); } catch { return respond("Invalid task form",400); }
    if (!equal(form.get("csrf"), session.csrf)) return respond("Forbidden",403);
    const task=TASKS.find(t=>t.id===form.get("task"));
    const scheduled=SCHEDULE.find(t=>t.id===form.get("task"));
    const status=form.get("status"), expected=form.get("expected"), note=form.get("note").trim();
    if ((!task&&!scheduled) || task?.auto || !["pending","completed"].includes(status) || !/^\d{1,15}$/.test(expected) || note.length>300 || /[\u0000-\u001f\u007f]/.test(note) || (scheduled&&(status!=="completed"||!note))) return respond("Invalid or automatic task",400);
    const registry=await inspectRegistry(env.REVIEW_DB);
    if (!registry.ready) return respond("Task register migration required; no change saved",503);
    const row=scheduled?maintenanceRows(registry.events).find(t=>t.id===scheduled.id):taskRows(snapshot,registry.events).find(t=>t.id===task.id);
    if (String(row.head)!==expected || (scheduled?!row.canRecord:row.status===status)) return respond("Task state changed; reload before updating",409);
    const result=await q(env.REVIEW_DB,`INSERT INTO gallery_control_task_events(task_id,status,note,actor,created_at)
      SELECT ?,?,?,'shared-onocra-admin',? WHERE COALESCE((SELECT MAX(event_id) FROM gallery_control_task_events WHERE task_id=?),0)=?`,
      row.id,status,note,Math.floor(Date.now()/1000),row.id,Number(expected)).run();
    if (result.meta?.changes!==1) return respond("Task state changed; reload before updating",409);
    return respond(null,303,{Location:route(filters(form))+(scheduled?"#schedule":"#tasks")});
  } catch {
    return respond("Gallery control unavailable. Verify the private session and database binding.",503);
  }
}
