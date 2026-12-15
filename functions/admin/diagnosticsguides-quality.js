import { buildEditorialInventory, editorialRevision, sessionFor } from "./diagnosticsguides.js";

const ORIGIN = "https://onocra.com";
const ROUTE = "/admin/diagnosticsguides-quality";
export const POLICY = "DG-OR03E-03-v1";
export const GATES = Object.freeze({
  accuracy: "Technical accuracy and completeness",
  english: "English content and language suitability",
  german: "German content and language suitability",
  sources: "Source evidence and currency",
  safety: "Safety, privacy and safeguarding",
  rights: "Copyright, permissions and permitted use",
  accessibility: "Accessibility, readability and captions",
  regions: "US, UK and Germany applicability",
});
const HEADERS = {
  "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, private, max-age=0",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "X-Robots-Tag": "noindex, nofollow, noarchive", "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin",
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const respond = (body, status=200, extra={}) => new Response(body,{status,headers:{...HEADERS,...extra}});
const q = (db, sql, ...args) => db.prepare(sql).bind(...args);
const link = (key, before) => ROUTE + "?" + new URLSearchParams(before ? {key,before:String(before)} : {key});
const hidden = (name,value) => `<input type="hidden" name="${esc(name)}" value="${esc(value)}">`;
const label = g => g === "acceptance" ? "Internal quality acceptance" : GATES[g];
const current = (event,revision) => event?.source_revision === revision && event.policy_version === POLICY;

export function qualityState(events, review, revision) {
  const latest = new Map();
  for (const e of events) if (!latest.has(e.gate) || latest.get(e.gate).event_id < e.event_id) latest.set(e.gate,e);
  const head = Math.max(0,...Array.from(latest.values(),e=>e.event_id));
  const statuses = Object.fromEntries(Object.keys(GATES).map(g=>{
    const e=latest.get(g);
    return [g, !e ? "Pending" : !current(e,revision) ? "Re-review required" : e.decision === "pass" ? "Pass recorded" : "Changes required"];
  }));
  const passed=Object.values(statuses).filter(x=>x==="Pass recorded").length;
  const eligible=passed===Object.keys(GATES).length && review?.source_revision===revision && review.decision==="review-completed";
  const acceptance=latest.get("acceptance");
  const accepted=Boolean(eligible && current(acceptance,revision) && acceptance.decision==="pass" && acceptance.event_id===head && acceptance.review_event_id===review.event_id);
  return {latest,head,statuses,passed,eligible,accepted};
}

export async function snapshot(db,key,revision) {
  const review=await q(db,"SELECT event_id,source_revision,decision FROM dg_editorial_events WHERE record_key=? ORDER BY event_id DESC LIMIT 1",key).first();
  const result=await q(db,`SELECT e.* FROM dg_editorial_quality_events e WHERE e.record_key=? AND e.event_id=(
    SELECT MAX(x.event_id) FROM dg_editorial_quality_events x WHERE x.record_key=e.record_key AND x.gate=e.gate)`,key).all();
  return {review,...qualityState(result.results??[],review,revision)};
}
function equal(a,b) {
  if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;
  let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;
}
async function readForm(request) {
  if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get("Content-Type")||""))throw Error("type");
  const reader=request.body?.getReader();if(!reader)throw Error("body");
  const decoder=new TextDecoder("utf-8",{fatal:true});let size=0,body="";
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>8192){await reader.cancel();throw Error("size");}body+=decoder.decode(value,{stream:true});}
  const f=new URLSearchParams(body+decoder.decode());
  const fields=["key","revision","policy","expected","review","gate","decision","note","csrf"];
  if([...f.keys()].length!==fields.length||fields.some(k=>f.getAll(k).length!==1))throw Error("fields");
  return f;
}
function page(body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>D&amp;G Quality Review | ONOCRA</title><style>
*{box-sizing:border-box}body{margin:0;background:#f2f5f1;color:#20362c;font:15px/1.6 system-ui,sans-serif}header{background:#123529;color:white;border-bottom:3px solid #b38c43;padding:20px 5%;font:700 23px Georgia,serif}main{max-width:1100px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif}section{background:white;border:1px solid #d9e4dc;border-radius:12px;padding:20px;margin:16px 0}a{color:#194c3a}label{display:grid;gap:5px;margin:12px 0}textarea,select,button{font:inherit;padding:9px;border:1px solid #899b90;border-radius:6px;max-width:100%}button{background:#194c3a;color:white;cursor:pointer}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f6f2;padding:14px}code,li,p{overflow-wrap:anywhere}li{margin:12px 0}small{color:#53685d}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:9px;border-bottom:1px solid #d9e4dc;vertical-align:top}
</style></head><body><header>ONOCRA.TECH · Private Editorial Quality Review</header><main><nav><a href="/admin/diagnosticsguides">Central inventory</a> · <a href="/admin/reviews">Reviews administration</a></nav>${body}</main></body></html>`;
}
const msg=(title,detail,status)=>respond(page(`<h1>${esc(title)}</h1><p>${esc(detail)}</p>`),status);
async function show(db,row,url,session,revision,enabled,state) {
  const beforeRaw=url.searchParams.get("before");
  const before=beforeRaw===null?Number.MAX_SAFE_INTEGER:Number(beforeRaw);
  if(!Number.isSafeInteger(before)||before<1)return msg("Invalid page","Return to the current record.",400);
  const result=await q(db,"SELECT * FROM dg_editorial_quality_events WHERE record_key=? AND event_id<? ORDER BY event_id DESC LIMIT 51",row.key,before).all();
  const history=result.results??[];
  const base=hidden("key",row.key)+hidden("revision",revision)+hidden("policy",POLICY)+hidden("expected",state.head)+hidden("review",state.review?.event_id??0)+hidden("csrf",session.csrf);
  const note='<label>Evidence and review note (required, 500 characters maximum)<textarea name="note" maxlength="500" required rows="3"></textarea></label>';
  const options=Object.entries(GATES).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join("");
  const form=enabled?`<form method="post" action="${ROUTE}">${base}<label>Review criterion<select name="gate" required>${options}</select></label><label>Decision<select name="decision" required><option value="changes-required">Changes required</option><option value="pass">Pass — evidence checked</option></select></label>${note}<button>Record check</button></form>`:"<p>Editorial writes disabled.</p>";
  const acceptance=enabled?`<form method="post" action="${ROUTE}">${base}${hidden("gate","acceptance")}<label>Internal decision<select name="decision">${state.eligible?'<option value="pass">Accept internally — no publication</option>':""}<option value="changes-required">Withdraw internal acceptance</option></select></label>${note}<button>Record internal decision</button></form>`:"";
  const rows=Object.entries(state.statuses).map(([g,s])=>`<tr><th scope="row">${esc(GATES[g])}</th><td>${esc(s)}</td><td>${esc(state.latest.get(g)?.note??"")}</td></tr>`).join("");
  const items=history.slice(0,50).map(e=>`<li><strong>${esc(label(e.gate))} · ${esc(e.decision)}</strong> · ${esc(new Date(e.created_at*1000).toISOString())}<br>${esc(e.note)}<br><small>Event ${e.event_id} · ${esc(e.actor)} · Review event ${e.review_event_id} · ${esc(e.policy_version)} · Revision ${esc(e.source_revision)}</small></li>`).join("");
  const reviewLink="/admin/diagnosticsguides-review?"+new URLSearchParams({key:row.key});
  return respond(page(`<h1>${esc(row.en)}</h1><p>${esc(row.de)}</p><p><code>${esc(row.key)}</code></p><p><a href="${esc(reviewLink)}">Editorial review and history</a></p>
<section><h2>Quality checklist — ${state.passed}/8 passed</h2><p><strong>${state.accepted?"Internally accepted — publication held":state.eligible?"Eligible for internal acceptance — publication held":"Quality clearance pending — publication held"}</strong></p><p>Each check is a shared administrator attestation, not automated validation or independent certification. Verify applicability and document any justified language, market or media limitation; do not pass if a required condition remains unmet. External materials must be opened and reviewed separately. Do not include personal information or secrets.</p><table><thead><tr><th>Criterion</th><th>Status</th><th>Latest note</th></tr></thead><tbody>${rows}</tbody></table></section>
<section><h2>Record a quality check</h2>${form}</section><section><h2>Internal acceptance</h2><p>Requires eight current passes and a current completed editorial review. Any later quality check, editorial event, registry revision or policy change invalidates acceptance. No public content changes.</p>${acceptance}</section>
<section><h2>Controlled release</h2><p><a href="${esc("/admin/diagnosticsguides-release?"+new URLSearchParams({key:row.key}))}">Release eligibility and suspension register</a></p></section><section><h2>Private registry source record</h2><p>Registry evidence only; this may not contain the full underlying material. Do not treat assessment keys as public content.</p><details><summary>Inspect source JSON</summary><pre>${esc(JSON.stringify(row.record,null,2))}</pre></details></section>
<section><h2>Audit history</h2><ol>${items||"<li>No quality events on this page.</li>"}</ol>${history.length>50?`<a href="${esc(link(row.key,history[49].event_id))}">Older events</a>`:""} ${beforeRaw!==null?`<a href="${esc(link(row.key))}">Latest events</a>`:""}</section>`));
}
export async function onRequest({request,env}) {
  const url=new URL(request.url);
  if(url.origin!==ORIGIN||url.pathname!==ROUTE)return respond("Not found",404);
  if(!["GET","POST"].includes(request.method))return respond("Method not allowed",405,{Allow:"GET, POST"});
  try {
    const session=await sessionFor(request,env);
    if(!session||typeof session.csrf!=="string"||!/^[a-f0-9]{64}$/.test(session.csrf))return msg("Private administration","Sign in through Reviews administration.",401);
    const enabled=env.DG_EDITORIAL_WRITES_ENABLED==="true";
    let form;
    if(request.method==="POST"){
      if(!enabled||request.headers.get("Origin")!==ORIGIN)return respond("Forbidden",403);
      try{form=await readForm(request);}catch{return respond("Invalid form",400);}
      if(!equal(form.get("csrf"),session.csrf))return respond("Forbidden",403);
    }
    const key=form?form.get("key"):url.searchParams.get("key");
    const row=buildEditorialInventory(true).find(r=>r.key===key);
    if(!row)return msg("Unknown record","Select a registered record.",404);
    const db=env.REVIEW_DB,revision=await editorialRevision();
    if(form&&(form.get("revision")!==revision||form.get("policy")!==POLICY))return msg("Revision changed","Reload the record.",409);
    const state=await snapshot(db,key,revision);
    if(!form)return await show(db,row,url,session,revision,enabled,state);
    const gate=form.get("gate"),decision=form.get("decision"),note=form.get("note").trim();
    if((gate!=="acceptance"&&!Object.hasOwn(GATES,gate))||!["pass","changes-required"].includes(decision)||!note||note.length>500||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(note))return respond("Invalid decision",400);
    if(form.get("expected")!==String(state.head)||form.get("review")!==String(state.review?.event_id??0))return msg("Review changed","Reload the record. No decision saved.",409);
    if(gate==="acceptance"&&decision==="pass"&&(!state.eligible||state.accepted))return msg("Acceptance held","Eight current passes and a completed editorial review are required; duplicate acceptance is not allowed.",409);
    const result=await q(db,`INSERT INTO dg_editorial_quality_events(record_key,source_revision,policy_version,gate,decision,note,review_event_id,actor,created_at)
      SELECT ?,?,?,?,?,?,?,'shared-onocra-admin',? WHERE COALESCE((SELECT MAX(event_id) FROM dg_editorial_quality_events WHERE record_key=?),0)=?
      AND COALESCE((SELECT MAX(event_id) FROM dg_editorial_events WHERE record_key=?),0)=?`,
      key,revision,POLICY,gate,decision,note,state.review?.event_id??0,Math.floor(Date.now()/1000),key,state.head,key,state.review?.event_id??0).run();
    if(result.meta?.changes!==1)return msg("Review changed","Reload the record. No decision saved.",409);
    return respond(null,303,{Location:link(key)});
  }catch{return msg("Quality register unavailable","Check the D1 migrations and binding. No automatic migration or publication is attempted.",503);}
}
