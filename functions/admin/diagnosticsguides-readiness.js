import { buildEditorialInventory, editorialRevision, sessionFor } from "./diagnosticsguides.js";
import { sourceEligible } from "./diagnosticsguides-release.js";

const ROUTE="/admin/diagnosticsguides-readiness";
const ORIGIN="https://onocra.com";
const HEADERS={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, private, max-age=0","X-Robots-Tag":"noindex, nofollow, noarchive","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"same-origin","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"};
const response=(body,status=200,extra={})=>new Response(body,{status,headers:{...HEADERS,...extra}});
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const common=["event_id","record_key","source_revision","decision","note","actor","created_at"];
export const SCHEMA=[
 {name:"dg_editorial_events",columns:common,indexes:["dg_editorial_events_record"],triggers:["dg_editorial_no_update","dg_editorial_no_delete"]},
 {name:"dg_editorial_quality_events",columns:[...common,"policy_version","gate","review_event_id"],indexes:["dg_quality_record_gate","dg_quality_record_head"],triggers:["dg_quality_no_update","dg_quality_no_delete"]},
 {name:"dg_editorial_release_events",columns:[...common,"policy_version","review_event_id","quality_event_id"],indexes:["dg_release_record_head"],triggers:["dg_release_no_update","dg_release_no_delete"]},
];
const writeFlags=["DG_EDITORIAL_WRITES_ENABLED","DG_RELEASE_WRITES_ENABLED","DG_RELEASE_AUTHORIZATION_ENABLED","DG_PUBLICATION_ENABLED"];

export async function inspectReadiness(env) {
  const db=env.REVIEW_DB;
  const tables=[];
  for(const spec of SCHEMA){
    const item={name:spec.name,columnsPresent:false,indexesPresent:false,triggersPresent:false,eventCount:null,ready:false};
    try{
      // Identifiers are compile-time constants, never user input. No writes, raw schema or row contents returned.
      const objects=await db.prepare("SELECT name,type FROM sqlite_master WHERE tbl_name=?").bind(spec.name).all();
      const rows=objects.results??[];
      if(rows.some(o=>o.type==="table"&&o.name===spec.name)){
        const columns=await db.prepare('PRAGMA table_info("'+spec.name+'")').all();
        const names=new Set((columns.results??[]).map(c=>c.name));
        item.columnsPresent=spec.columns.every(c=>names.has(c));
        item.indexesPresent=spec.indexes.every(n=>rows.some(o=>o.type==="index"&&o.name===n));
        item.triggersPresent=spec.triggers.every(n=>rows.some(o=>o.type==="trigger"&&o.name===n));
        if(item.columnsPresent){
          const count=await db.prepare("SELECT COUNT(*) AS n FROM "+spec.name).first();
          if(Number.isSafeInteger(count?.n)&&count.n>=0)item.eventCount=count.n;
        }
        item.ready=item.columnsPresent&&item.indexesPresent&&item.triggersPresent&&item.eventCount!==null;
      }
    }catch{/* fail closed; do not expose database exceptions */}
    tables.push(item);
  }
  const flags=writeFlags.map(name=>({name,held:env[name]===undefined||env[name]==="false"}));
  const suspension={name:"DG_PUBLICATION_SUSPENDED",held:env.DG_PUBLICATION_SUSPENDED===undefined||env.DG_PUBLICATION_SUSPENDED==="true"};
  const inventory=buildEditorialInventory(true);
  const revision=await editorialRevision();
  return {tables,flags:[...flags,suspension],registryCount:inventory.length,sourceEligibleCount:inventory.filter(sourceEligible).length,revision,
    schemaReady:tables.every(t=>t.ready),flagsHeld:flags.every(f=>f.held)&&suspension.held};
}

export async function onRequest({request,env}){
  const url=new URL(request.url);
  if(url.origin!==ORIGIN||url.pathname!==ROUTE)return response("Not found",404);
  if(request.method!=="GET")return response("Method not allowed",405,{Allow:"GET"});
  try{
    const session=await sessionFor(request,env);
    if(!session||typeof session.csrf!=="string"||!/^[a-f0-9]{64}$/.test(session.csrf))return response("Private administration. Sign in through Reviews administration.",401);
    const r=await inspectReadiness(env);
    const yes=b=>b?"Present":"Missing / unverified";
    const rows=r.tables.map(t=>`<tr><th scope="row">${esc(t.name)}</th><td>${yes(t.columnsPresent)}</td><td>${yes(t.indexesPresent)}</td><td>${yes(t.triggersPresent)}</td><td>${t.eventCount===null?"Unverified":t.eventCount}</td><td>${t.ready?"Schema checks passed":"Held"}</td></tr>`).join("");
    const flags=r.flags.map(f=>`<li><code>${esc(f.name)}</code> — ${f.held?"Held":"Review configuration"}</li>`).join("");
    return response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>D&amp;G database readiness</title><style>body{font:16px/1.5 system-ui,sans-serif;margin:0;background:#f4f6f2;color:#20362c}header{background:#123529;color:white;padding:20px}main{max-width:1100px;margin:auto;padding:20px}section{background:white;border:1px solid #d9e4dc;border-radius:10px;padding:16px;margin:16px 0}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;min-width:740px}td,th{text-align:left;border-bottom:1px solid #d9e4dc;padding:10px}code{overflow-wrap:anywhere}a{color:#194c3a}</style></head><body><header>ONOCRA · D&amp;G private database readiness</header><main><nav><a href="/admin/diagnosticsguides">Central inventory</a> · <a href="/admin/reviews">Reviews administration</a></nav><h1>Operational preflight</h1><p>Read-only diagnostic. No migrations, writes, authorizations or publication are performed.</p><section><h2>Database schema</h2><p><strong>${r.schemaReady?"Required schema objects present":"Migration or schema verification required"}</strong></p><div class="scroll"><table><thead><tr><th>Register</th><th>Columns</th><th>Indexes</th><th>Triggers</th><th>Events</th><th>Result</th></tr></thead><tbody>${rows}</tbody></table></div><p>Object presence is not proof of constraint semantics or trigger behaviour. Verify backup, correct database binding, staging tests and authenticated record views separately.</p></section><section><h2>Hold controls</h2><p><strong>${r.flagsHeld?"All expected hold settings are in place":"Configuration review required"}</strong></p><ul>${flags}</ul><p>Public delivery is not connected. No setting values or secrets are displayed.</p></section><section><h2>Registry reconciliation</h2><p>Inventory records: ${r.registryCount}. Source-eligible records: ${r.sourceEligibleCount}. Source eligibility alone does not authorize release.</p><p>Revision: <code>${esc(r.revision)}</code></p></section><section><h2>Remaining checks</h2><p>Confirm a secure recovery point and export, verify migrations on staging, then verify the three private record views. Do not open any write or release flags for this preflight.</p></section></main></body></html>`,r.schemaReady&&r.flagsHeld?200:503);
  }catch{return response("Readiness diagnostic unavailable. Verify the administrator session and database binding.",503);}
}
