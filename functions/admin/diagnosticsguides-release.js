import { buildEditorialInventory, editorialRevision, sessionFor } from "./diagnosticsguides.js";
import { snapshot, POLICY as QUALITY_POLICY } from "./diagnosticsguides-quality.js";

const ORIGIN = "https://onocra.com";
const ROUTE = "/admin/diagnosticsguides-release";
export const RELEASE_POLICY = "DG-OR03E-05-v1";
const ALLOWED_KINDS = new Set(["Resource","Diagnostic pack","Lesson","Video"]);
const DECISIONS = new Set(["authorize","withdraw","suspend"]);
const HEADERS = {
  "Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, private, max-age=0",
  "Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "X-Robots-Tag":"noindex, nofollow, noarchive","X-Content-Type-Options":"nosniff",
  "X-Frame-Options":"DENY","Referrer-Policy":"same-origin",
};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const response=(body,status=200,extra={})=>new Response(body,{status,headers:{...HEADERS,...extra}});
const q=(db,sql,...args)=>db.prepare(sql).bind(...args);
const hidden=(name,value)=>`<input type="hidden" name="${esc(name)}" value="${esc(value)}">`;
const link=(key,before)=>ROUTE+"?"+new URLSearchParams(before?{key,before:String(before)}:{key});
const latest=(db,key)=>q(db,"SELECT * FROM dg_editorial_release_events WHERE record_key=? ORDER BY event_id DESC LIMIT 1",key).first();

export function sourceEligible(row) {
  // A new reviewed source revision must explicitly opt in. Never infer free access or approval.
  return Boolean(row && ALLOWED_KINDS.has(row.kind) &&
    row.record?.publicationAllowed===true && row.record.status==="approved-for-publication" &&
    row.record.purpose!=="provider-progression-only" &&
    row.record.releaseAccess==="free" && row.record.releaseAudience==="general-guidance" &&
    Array.isArray(row.record.releaseMarkets) && row.record.releaseMarkets.length===3 && ["US","UK","DE"].every(m=>row.record.releaseMarkets.includes(m)) &&
    Array.isArray(row.record.releaseLanguages) && row.record.releaseLanguages.length===2 &&
    ["en","de"].every(l=>row.record.releaseLanguages.includes(l)) &&
    (row.kind!=="Lesson" || (row.record.requiresAccount===false && row.record.credit==="none" && row.record.practice?.submission==="none")) &&
    (row.kind!=="Video" || (row.record.rights?.mode==="external-link-only" && row.record.review?.fullViewingCompleted===true &&
      row.record.review?.regionalPlaybackChecked===true && row.record.review?.captionCheckCompleted===true && row.record.review?.contentApproved===true)) &&
    row.record.activation!=="enabled");
}

export function releaseState(row,quality,event,revision,env={}) {
  const eligible=sourceEligible(row)&&quality?.accepted===true;
  const authorized=Boolean(eligible&&event?.decision==="authorize"&&event.source_revision===revision&&
    event.policy_version===RELEASE_POLICY&&event.review_event_id===quality.review?.event_id&&event.quality_event_id===quality.head);
  const globalHold=env.DG_PUBLICATION_SUSPENDED!=="false"||env.DG_PUBLICATION_ENABLED!=="true";
  return {
    eligible,authorized,globalHold,
    // No public route consumes this result in this phase. Future delivery must check it on each request.
    mayDeliver:authorized&&!globalHold,
    label:event?.decision==="suspend"?"Suspended":event?.decision==="withdraw"?"Withdrawn":
      authorized?"Authorized — delivery separately gated":event?.decision==="authorize"?"Authorization stale — held":
      eligible?"Eligible for separate release authorization":"Held — prerequisites incomplete",
  };
}

function equal(a,b){if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
async function readForm(request){
  if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get("Content-Type")||""))throw Error("type");
  const reader=request.body?.getReader();if(!reader)throw Error("body");
  const decoder=new TextDecoder("utf-8",{fatal:true});let n=0,s="";
  for(;;){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>8192){await reader.cancel();throw Error("size");}s+=decoder.decode(value,{stream:true});}
  const f=new URLSearchParams(s+decoder.decode());
  const fields=["key","revision","policy","qualityPolicy","expected","review","quality","decision","note","csrf"];
  if([...f.keys()].length!==fields.length||fields.some(k=>f.getAll(k).length!==1))throw Error("fields");
  return f;
}
function page(body){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>D&amp;G Release Control | ONOCRA</title><style>
*{box-sizing:border-box}body{margin:0;background:#f2f5f1;color:#20362c;font:15px/1.6 system-ui,sans-serif}header{background:#123529;color:white;border-bottom:3px solid #b38c43;padding:20px 5%;font:700 23px Georgia,serif}main{max-width:1100px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif}section{background:white;border:1px solid #d9e4dc;border-radius:12px;padding:20px;margin:16px 0}a{color:#194c3a}label{display:grid;gap:5px;margin:12px 0}textarea,select,button{font:inherit;padding:9px;border:1px solid #899b90;border-radius:6px;max-width:100%}button{background:#194c3a;color:white;cursor:pointer}code,li,p{overflow-wrap:anywhere}li{margin:12px 0}small{color:#53685d}
</style></head><body><header>ONOCRA.TECH · Private Release Control</header><main><nav><a href="/admin/diagnosticsguides">Central inventory</a> · <a href="/admin/reviews">Reviews administration</a></nav>${body}</main></body></html>`;}
const msg=(title,detail,status)=>response(page(`<h1>${esc(title)}</h1><p>${esc(detail)}</p>`),status);

async function show(db,row,url,session,revision,quality,event,state,env){
  const raw=url.searchParams.get("before"),before=raw===null?Number.MAX_SAFE_INTEGER:Number(raw);
  if(!Number.isSafeInteger(before)||before<1)return msg("Invalid page","Return to the current record.",400);
  const result=await q(db,"SELECT * FROM dg_editorial_release_events WHERE record_key=? AND event_id<? ORDER BY event_id DESC LIMIT 51",row.key,before).all();
  const history=result.results??[];
  const base=hidden("key",row.key)+hidden("revision",revision)+hidden("policy",RELEASE_POLICY)+hidden("qualityPolicy",QUALITY_POLICY)+
    hidden("expected",event?.event_id??0)+hidden("review",quality.review?.event_id??0)+hidden("quality",quality.head)+hidden("csrf",session.csrf);
  const enabled=env.DG_RELEASE_WRITES_ENABLED==="true";
  const canAuthorize=enabled&&env.DG_RELEASE_AUTHORIZATION_ENABLED==="true"&&state.eligible&&!state.authorized;
  const form=enabled?`<form method="post" action="${ROUTE}">${base}<label>Release decision<select name="decision" required><option value="">Select decision</option>${canAuthorize?'<option value="authorize">Authorize reviewed free content</option>':""}<option value="withdraw">Withdraw authorization</option><option value="suspend">Suspend record</option></select></label><label>Decision evidence or reason (required, maximum 500 characters)<textarea name="note" maxlength="500" required rows="4"></textarea></label><p>No secrets or personal information.</p><button>Record release decision</button></form>`:"<p>Release register writes disabled.</p>";
  const items=history.slice(0,50).map(e=>`<li><strong>${esc(e.decision)}</strong> · ${esc(new Date(e.created_at*1000).toISOString())}<br>${esc(e.note)}<br><small>Event ${e.event_id} · ${esc(e.actor)} · Review ${e.review_event_id} · Quality ${e.quality_event_id} · ${esc(e.policy_version)} · Revision ${esc(e.source_revision)}</small></li>`).join("");
  const qualityLink="/admin/diagnosticsguides-quality?"+new URLSearchParams({key:row.key});
  return response(page(`<h1>${esc(row.en)}</h1><p>${esc(row.de)}</p><p><code>${esc(row.key)}</code></p><p><a href="${esc(qualityLink)}">Quality and bilingual review</a></p>
<section><h2>Release eligibility</h2><p><strong>${esc(state.label)}</strong></p><p>Source release evidence: ${sourceEligible(row)?"Explicit free-content evidence present":"Held"}. Quality: ${quality.passed}/8; internal acceptance: ${quality.accepted?"current":"held"}.</p><p>Global delivery gate: ${state.globalHold?"held":"configured open"}; per-record delivery eligibility: ${state.mayDeliver?"eligible":"held"}.</p><p><strong>Public delivery not connected.</strong> This console cannot publish or remove live content. Commercial services, institutional ads, paid courses, counselling, product delivery and programme handoffs are outside this authorization. No bulk release.</p></section>
<section><h2>Authorization, withdrawal and suspension</h2><p>Separate authorization is required after current quality acceptance and explicit source release evidence. A registry revision or later editorial/quality event invalidates prior authorization. A withdrawal or suspension stays held until a new explicit authorization. The global delivery gate is default-off and cannot be changed here.</p>${form}</section>
<section><h2>Append-only release history</h2><ol>${items||"<li>No release events on this page.</li>"}</ol>${history.length>50?`<a href="${esc(link(row.key,history[49].event_id))}">Older events</a>`:""} ${raw!==null?`<a href="${esc(link(row.key))}">Latest events</a>`:""}</section>`));
}

export async function onRequest({request,env}){
  const url=new URL(request.url);
  if(url.origin!==ORIGIN||url.pathname!==ROUTE)return response("Not found",404);
  if(!["GET","POST"].includes(request.method))return response("Method not allowed",405,{Allow:"GET, POST"});
  try{
    const session=await sessionFor(request,env);
    if(!session||typeof session.csrf!=="string"||!/^[a-f0-9]{64}$/.test(session.csrf))return msg("Private administration","Sign in through Reviews administration.",401);
    let form;
    if(request.method==="POST"){
      if(env.DG_RELEASE_WRITES_ENABLED!=="true"||request.headers.get("Origin")!==ORIGIN)return response("Forbidden",403);
      try{form=await readForm(request);}catch{return response("Invalid form",400);}
      if(!equal(form.get("csrf"),session.csrf))return response("Forbidden",403);
    }
    const key=form?form.get("key"):url.searchParams.get("key");
    const row=buildEditorialInventory(true).find(r=>r.key===key);
    if(!row)return msg("Unknown record","Select a registered record.",404);
    const db=env.REVIEW_DB,revision=await editorialRevision();
    if(form&&(form.get("revision")!==revision||form.get("policy")!==RELEASE_POLICY||form.get("qualityPolicy")!==QUALITY_POLICY))return msg("Revision changed","Reload the record.",409);
    const quality=await snapshot(db,key,revision);
    const event=await latest(db,key);
    const state=releaseState(row,quality,event,revision,env);
    if(!form)return await show(db,row,url,session,revision,quality,event,state,env);
    const decision=form.get("decision"),note=form.get("note").trim();
    if(!DECISIONS.has(decision)||!note||note.length>500||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(note))return response("Invalid decision",400);
    if(form.get("expected")!==String(event?.event_id??0)||form.get("review")!==String(quality.review?.event_id??0)||form.get("quality")!==String(quality.head))return msg("Release state changed","Reload the record. No decision saved.",409);
    if(decision==="authorize"&&(env.DG_RELEASE_AUTHORIZATION_ENABLED!=="true"||!state.eligible||state.authorized))return msg("Authorization held","Explicit source release evidence, current internal acceptance and separate authorization must be available.",409);
    const result=await q(db,`INSERT INTO dg_editorial_release_events(record_key,source_revision,policy_version,decision,review_event_id,quality_event_id,note,actor,created_at)
      SELECT ?,?,?,?,?,?,?,'shared-onocra-admin',? WHERE COALESCE((SELECT MAX(event_id) FROM dg_editorial_release_events WHERE record_key=?),0)=?
      AND COALESCE((SELECT MAX(event_id) FROM dg_editorial_events WHERE record_key=?),0)=?
      AND COALESCE((SELECT MAX(event_id) FROM dg_editorial_quality_events WHERE record_key=?),0)=?`,
      key,revision,RELEASE_POLICY,decision,quality.review?.event_id??0,quality.head,note,Math.floor(Date.now()/1000),key,event?.event_id??0,key,quality.review?.event_id??0,key,quality.head).run();
    if(result.meta?.changes!==1)return msg("Release state changed","Reload the record. No decision saved.",409);
    return response(null,303,{Location:link(key)});
  }catch{return msg("Release register unavailable","Check D1 migrations and binding. No public delivery or automatic migration is attempted.",503);}
}
