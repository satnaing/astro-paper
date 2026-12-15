import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { buildEditorialInventory, editorialRevision } from "../functions/admin/diagnosticsguides.js";
import { POLICY, GATES } from "../functions/admin/diagnosticsguides-quality.js";
import { RELEASE_POLICY, sourceEligible, releaseState, onRequest } from "../functions/admin/diagnosticsguides-release.js";

const revision=await editorialRevision();
const records=buildEditorialInventory(true);
assert.equal(records.length,412);
assert.ok(records.every(row=>!sourceEligible(row)));
const row={kind:"Diagnostic pack",record:{status:"approved-for-publication",publicationAllowed:true,releaseAccess:"free",releaseAudience:"general-guidance",releaseMarkets:["US","UK","DE"],releaseLanguages:["en","de"]}};
const quality={accepted:true,review:{event_id:12},head:34};
const event={decision:"authorize",source_revision:revision,policy_version:RELEASE_POLICY,review_event_id:12,quality_event_id:34};
const enabled={DG_PUBLICATION_ENABLED:"true",DG_PUBLICATION_SUSPENDED:"false"};
assert.equal(sourceEligible(row),true);
assert.equal(sourceEligible({...row,kind:"Programme handoff"}),false);
assert.equal(sourceEligible({...row,kind:"Institutional reservation"}),false);
assert.equal(sourceEligible({...row,kind:"Course"}),false);
for(const change of [{publicationAllowed:false},{releaseAccess:"paid"},{releaseAudience:"personalised-counselling"},{releaseLanguages:["en"]},{releaseMarkets:{length:3}},{status:"draft"}])assert.equal(sourceEligible({...row,record:{...row.record,...change}}),false);
assert.equal(releaseState(row,quality,event,revision).mayDeliver,false);
assert.equal(releaseState(row,quality,event,revision,enabled).mayDeliver,true);
assert.equal(releaseState(row,quality,event,revision,{...enabled,DG_PUBLICATION_SUSPENDED:"true"}).mayDeliver,false);
assert.equal(releaseState(row,quality,{...event,decision:"withdraw"},revision,enabled).mayDeliver,false);
assert.equal(releaseState(row,quality,{...event,decision:"suspend"},revision,enabled).mayDeliver,false);
assert.equal(releaseState(row,quality,event,"0".repeat(64),enabled).mayDeliver,false);
assert.equal(releaseState(row,{...quality,head:35},event,revision,enabled).mayDeliver,false);
assert.equal(releaseState(row,{...quality,review:{event_id:13}},event,revision,enabled).mayDeliver,false);
assert.equal(releaseState(row,{...quality,accepted:false},event,revision,enabled).mayDeliver,false);
assert.equal(releaseState(row,quality,{...event,policy_version:"old"},revision,enabled).mayDeliver,false);

const db=new DatabaseSync(":memory:");
db.exec("CREATE TABLE review_admin_sessions(token_hash TEXT PRIMARY KEY,csrf TEXT,expires_at INTEGER)");
for(const file of ["dg-editorial-audit-v1.sql","dg-editorial-quality-v1.sql","dg-editorial-release-v1.sql"]){
  const sql=readFileSync(new URL("./sql/"+file,import.meta.url),"utf8");db.exec(sql);db.exec(sql);
}
const token="a".repeat(64),csrf="b".repeat(64),secret="test-only-admin-password-not-for-production";
const enc=new TextEncoder(),cryptoKey=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
const hash=Array.from(new Uint8Array(await crypto.subtle.sign("HMAC",cryptoKey,enc.encode("session:"+token))),b=>b.toString(16).padStart(2,"0")).join("");
const now=Math.floor(Date.now()/1000);
db.prepare("INSERT INTO review_admin_sessions VALUES(?,?,?)").run(hash,csrf,now+3600);
const binding={prepare(sql){return {bind(...args){const q=db.prepare(sql);return {first:async()=>q.get(...args)??null,all:async()=>({results:q.all(...args)}),run:async()=>({meta:{changes:Number(q.run(...args).changes)}})};}};}};
const env={REVIEW_DB:binding,REVIEW_ADMIN_PASSWORD:secret,DG_RELEASE_WRITES_ENABLED:"true",DG_RELEASE_AUTHORIZATION_ENABLED:"true",...enabled};
const key=records.find(r=>r.kind==="Diagnostic pack").key;
const route="https://onocra.com/admin/diagnosticsguides-release",cookie="__Host-onocra-review-admin="+token;
const url=route+"?"+new URLSearchParams({key});
const get=(u=url,e=env,h={Cookie:cookie})=>onRequest({request:new Request(u,{headers:h}),env:e});
const events=()=>db.prepare("SELECT * FROM dg_editorial_release_events WHERE record_key=? ORDER BY event_id").all(key);
const review=()=>db.prepare("SELECT MAX(event_id) AS id FROM dg_editorial_events WHERE record_key=?").get(key).id??0;
const qualityHead=()=>db.prepare("SELECT MAX(event_id) AS id FROM dg_editorial_quality_events WHERE record_key=?").get(key).id??0;
const post=(overrides={},options={})=>onRequest({request:new Request(route,{method:"POST",headers:{Cookie:cookie,Origin:"https://onocra.com",...options.headers},
body:new URLSearchParams({key,revision,policy:RELEASE_POLICY,qualityPolicy:POLICY,expected:String(events().at(-1)?.event_id??0),review:String(review()),quality:String(qualityHead()),decision:"suspend",note:"Test release note",csrf,...overrides})}),env:options.env??env});
assert.equal((await get(url,env,{})).status,401);
assert.equal((await get(url.replace("onocra.com","preview.pages.dev"))).status,404);
const initial=await get();
assert.equal(initial.status,200);
assert.match(initial.headers.get("Cache-Control"),/no-store/);
assert.match(await initial.text(),/Public delivery not connected/);
assert.equal((await post({}, {env:{...env,DG_RELEASE_WRITES_ENABLED:"false"}})).status,403);
assert.equal((await post({}, {headers:{Origin:"https://other.example"}})).status,403);
assert.equal((await post({csrf:"wrong"})).status,403);
assert.equal((await post({revision:"0".repeat(64)})).status,409);
assert.equal((await post({decision:"publish"})).status,400);
assert.equal((await post({note:" "})).status,400);
assert.equal((await post({decision:"authorize"})).status,409);
assert.equal(events().length,0);
// Even fully accepted internal quality cannot bypass an unapproved source.
db.prepare("INSERT INTO dg_editorial_events(record_key,source_revision,decision,note,actor,created_at) VALUES(?,?,?,?,?,?)").run(key,revision,"review-completed","test","shared-onocra-admin",now);
const insert=db.prepare("INSERT INTO dg_editorial_quality_events(record_key,source_revision,policy_version,gate,decision,note,review_event_id,actor,created_at) VALUES(?,?,?,?,?,?,?,?,?)");
for(const gate of [...Object.keys(GATES),"acceptance"])insert.run(key,revision,POLICY,gate,"pass","test",review(),"shared-onocra-admin",now);
assert.equal((await post({decision:"authorize"})).status,409);
assert.equal((await post()).status,303);
assert.equal((await post({expected:"0"})).status,409);
assert.equal(events().length,1);
assert.match(await (await get()).text(),/Suspended/);
assert.equal((await post({decision:"withdraw",note:"<script>test</script>"})).status,303);
assert.equal(events().length,2);
const html=await (await get()).text();
assert.match(html,/Withdrawn/);
assert.match(html,/&lt;script&gt;test/);
assert.doesNotMatch(html,/<script>/);
assert.throws(()=>db.exec("UPDATE dg_editorial_release_events SET note='changed'"),/append-only/);
assert.throws(()=>db.exec("DELETE FROM dg_editorial_release_events"),/append-only/);
const disabled=await (await get(url,{...env,DG_RELEASE_WRITES_ENABLED:"false"})).text();
assert.match(disabled,/writes disabled/);
assert.doesNotMatch(disabled,/name="csrf"/);
db.exec("UPDATE review_admin_sessions SET expires_at=1");
assert.equal((await get()).status,401);
assert.equal((await post()).status,401);
db.close();

for(const kind of ["External training reference","Digital product reference"]){
  const refs=records.filter(r=>r.kind===kind);
  assert.equal(refs.length,6);
  assert.ok(refs.every(r=>!sourceEligible(r)));
  assert.equal(sourceEligible({...row,kind}),false);
}

for(const kind of ["Priority training pathway","Prospective institution"]){
  assert.ok(records.filter(r=>r.kind===kind).every(r=>!sourceEligible(r)));
  assert.equal(sourceEligible({...row,kind}),false);
}

assert.equal(sourceEligible({...row,record:{...row.record,purpose:"provider-progression-only"}}),false);
