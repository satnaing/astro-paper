import { adminNavigation } from "../_lib/admin-navigation.js";
// ONOCRA B08 / V13-F6: campaign management; approval-controlled notifications.
// REPLACE functions/admin/notifications.js. Existing review/contact APIs unchanged.
const ORIGIN='https://onocra.com', ROUTE='/admin/notifications', COOKIE='__Host-onocra-review-admin';
const CATEGORIES={review:'New review',comparison:'Flagship comparison',award:'Model of the Month',guidance:'Technology guidance',news:'ONOCRA announcement'};
const HEADERS={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store, private, max-age=0','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; img-src 'self'",'Referrer-Policy':'same-origin','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow, noarchive'};
const enc=new TextEncoder(), now=()=>Math.floor(Date.now()/1000), day=()=>Math.floor(now()/86400)*86400;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=(db,sql,...v)=>db.prepare(sql).bind(...v), one=(db,sql,...v)=>q(db,sql,...v).first(), all=async(db,sql,...v)=>(await q(db,sql,...v).all()).results||[], run=(db,sql,...v)=>q(db,sql,...v).run();
const response=(s,status=200)=>new Response(s,{status,headers:HEADERS});
const redirect=()=>new Response(null,{status:303,headers:{...HEADERS,Location:ROUTE}});
async function keyed(secret,value){const k=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(value))),x=>x.toString(16).padStart(2,'0')).join('');}
function equal(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let n=0;for(let i=0;i<a.length;i++)n|=a.charCodeAt(i)^b.charCodeAt(i);return n===0;}
async function sessionFor(req,env){const token=(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1)||'';if(!/^[a-f0-9]{64}$/.test(token)||typeof env.REVIEW_ADMIN_PASSWORD!=='string'||env.REVIEW_ADMIN_PASSWORD.length<24||!env.REVIEW_DB)return null;return one(env.REVIEW_DB,'SELECT csrf,expires_at FROM review_admin_sessions WHERE token_hash=? AND expires_at>?',await keyed(env.REVIEW_ADMIN_PASSWORD,'session:'+token),now());}
async function readForm(req){if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers.get('Content-Type')||''))throw Error('type');const r=req.body?.getReader();if(!r)throw Error('body');const d=new TextDecoder('utf-8',{fatal:true});let n=0,s='';for(;;){const {done,value}=await r.read();if(done)break;n+=value.byteLength;if(n>24576){await r.cancel();throw Error('size');}s+=d.decode(value,{stream:true});}return new URLSearchParams(s+d.decode());}
const eligible="s.status='confirmed' AND s.consent_version='v2-email-double-opt-in' AND d.delivery_state='confirmed' AND d.confirmed_at>0 AND d.unsubscribe_id IS NOT NULL AND s.locale IN ('en','de') AND NOT EXISTS(SELECT 1 FROM review_admin_subscriber_exclusions x WHERE x.email=s.email)";
const join='review_subscribers s JOIN review_subscription_delivery d ON d.email=s.email';
const liveReady=e=>e.REVIEW_NOTIFICATIONS_ENABLED==='true'&&mailReady(e)&&typeof e.REVIEW_EMAIL_TOKEN_SECRET==='string'&&e.REVIEW_EMAIL_TOKEN_SECRET.length>=32;
const mailReady=e=>e.REVIEW_EMAIL_ENABLED==='true'&&typeof e.REVIEW_EMAIL_API_KEY==='string'&&e.REVIEW_EMAIL_API_KEY.length>15;
const testEmail=e=>{const v=String(e.REVIEW_NOTIFICATION_TEST_EMAIL||'').trim();return v.length<=254&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v)?v:'';};
function publicPath(raw){
  if(typeof raw!=='string')return null;
  const s=raw.trim();
  if(!s||s.length>500||/[\\\s\u0000-\u001f\u007f]/.test(s))return null;
  if(!(s.startsWith('/')&&!s.startsWith('//'))&&!/^https:\/\/onocra\.com(?:[/?#]|$)/i.test(s))return null;
  try{
    const u=new URL(s,ORIGIN);
    if(u.origin!==ORIGIN||u.username||u.password||/%(?:2f|5c|2e|25)/i.test(u.pathname))return null;
    const decoded=decodeURIComponent(u.pathname);
    if(/[\\\u0000-\u001f\u007f]/.test(decoded)||/^\/(?:api|admin|de\/(?:api|admin))(?:\/|$)/i.test(decoded))return null;
    return u.pathname+u.search+u.hash;
  }catch{return null;}
}
function draft(f){
  const values={}, errors=[];
  for(const key of ['category','title_en','body_en','path_en','title_de','body_de','path_de'])values[key]=(f.get(key)||'').trim();
  const data={...values};
  if(!Object.hasOwn(CATEGORIES,values.category))errors.push('Category: select a valid notification category.');
  for(const l of ['en','de']){
    const label=l==='en'?'English':'German';
    const title=values['title_'+l],body=values['body_'+l];
    if(!title||title.length>120||/[\r\n]/.test(title))errors.push(label+' title: enter 1–120 characters on one line.');
    if(body.length<10||body.length>1800)errors.push(label+' summary: enter 10–1800 characters.');
    data['path_'+l]=publicPath(values['path_'+l]);
    if(!data['path_'+l])errors.push(label+' published link: enter a public ONOCRA path or https://onocra.com URL (no admin, API or external links).');
  }
  return {values,errors,data};
}
function email(c,l,cancel,test=false){const de=l==='de', title=c['title_'+l], body=c['body_'+l], href=ORIGIN+c['path_'+l], home=ORIGIN+'/?lang='+l, privacy=ORIGIN+(de?'/de':'')+'/policies/#privacy', subject=(test?'[TEST] ':'')+title+' | ONOCRA.TECH';const warning=test?(de?'TEST – keine Nachricht an Abonnenten.':'TEST – not a subscriber distribution.'):'', consent=de?'Sie erhalten diese Nachricht aufgrund Ihres bestätigten Abonnements.':'You receive this message because you confirmed your subscription.', unsub=de?'Abonnement beenden':'Unsubscribe', cta=de?'Artikel auf ONOCRA.TECH lesen':'Read on ONOCRA.TECH', tag=de?'Praktische Technikhilfe für jedes Zuhause.':'Practical technology help for every home.';return {subject,text:[warning,title,body,href,test?'':consent,test?'':unsub+': '+cancel,home,privacy].filter(Boolean).join('\n\n'),html:`<!doctype html><html lang="${l}"><meta charset="utf-8"><body style="margin:0;background:#f0eee5;font:16px/1.6 Arial,sans-serif;color:#203a30"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center"><table role="presentation" width="100%" style="max-width:600px;background:#fffdf5" cellspacing="0" cellpadding="0"><tr><td style="background:#173b2e;color:#fff8e8;border-bottom:3px solid #b89a57;padding:22px"><strong style="font:30px Georgia,serif">ONOCRA<span style="color:#d7b45f">.</span><sup style="font-size:14px">TECH</sup></strong><div>TechnoNavigation Made Easy</div></td></tr><tr><td style="padding:24px"><small>${esc(de?'ONOCRA · AKTUELLES':'ONOCRA · UPDATES')}</small>${warning?'<p><strong>'+esc(warning)+'</strong></p>':''}<h1 style="font: bold 27px Georgia,serif">${esc(title)}</h1><p>${esc(body).replace(/\n/g,'<br>')}</p><p><a href="${esc(href)}" style="display:inline-block;padding:12px 20px;background:#194c3a;color:white;text-decoration:none;border-radius:6px">${esc(cta)}</a></p>${test?'':`<p style="font-size:13px">${esc(consent)} <a href="${esc(cancel)}">${esc(unsub)}</a></p>`}</td></tr><tr><td style="background:#032818;color:#fff8e8;text-align:center;border-top:3px solid #c5a35c"><img src="${ORIGIN}/email/onocra-email-footer-brand.png" alt="O. — ONOCRA.TECH" width="598" style="display:block;width:100%;max-width:598px;height:auto;border:0"><p style="font:italic 15px Georgia,serif">${esc(tag)}</p><p style="font-size:13px"><a style="color:#fff8e8" href="${esc(home)}">${de?'ONOCRA.TECH besuchen':'Visit ONOCRA.TECH'}</a> | <a style="color:#fff8e8" href="${esc(privacy)}">${de?'Datenschutz':'Privacy information'}</a></p></td></tr></table></td></tr></table></body></html>`};}
async function provider(env,to,payload,key){try{const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.REVIEW_EMAIL_API_KEY,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({from:'ONOCRA.TECH <reviews@updates.onocra.com>',to:[to],...payload}),signal:AbortSignal.timeout(7000)});if(!r.ok){await r.body?.cancel().catch(()=>{});return r.status>=500||r.status===408||r.status===409||r.status===429?'uncertain':'failed';}const data=await r.json();return typeof data.id==='string'&&data.id?'accepted':'uncertain';}catch{return 'uncertain';}}
const hidden=(k,v)=>`<input type="hidden" name="${esc(k)}" value="${esc(v)}">`;
function form(session,id,action,button,extra=''){return `<form method="post" action="${ROUTE}">${hidden('csrf',session.csrf)}${hidden('id',id)}${hidden('action',action)}${extra}<button>${esc(button)}</button></form>`;}
function page(body, authenticated=true){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ONOCRA · Subscriber notifications</title><style>*{box-sizing:border-box}body{margin:0;background:#f2f4ef;color:#20362c;font:16px/1.5 system-ui,sans-serif}header{background:#173b2e;color:#fff8e8;padding:20px;border-bottom:3px solid #c5a35c}main{max-width:1120px;margin:auto;padding:18px}section{background:#fffdf5;padding:20px;border:1px solid #d9e3da;border-radius:10px;margin:16px 0}label{display:block;font-weight:600;margin:12px 0}input,textarea,select{font:inherit;width:100%;padding:8px;border:1px solid #afc0b4;border-radius:5px}input[type=checkbox]{width:auto}button{font:inherit;padding:9px 14px;background:#194c3a;color:white;border:0;border-radius:5px;cursor:pointer}form{margin:10px 0}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}.metric{background:#fffdf5;border:1px solid #d9e3da;padding:12px;border-radius:8px}.metric strong{display:block;font-size:25px}.actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.actions form{margin:0}details{padding:8px 0}summary{cursor:pointer;font-weight:600}.wordmark{font:30px Georgia,serif}.wordmark sup{font-size:14px}.branddot{color:#d7b45f}a{color:#194c3a}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f4f1e8;padding:12px}small{color:#526458}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #b89a57;outline-offset:3px}</style></head><body><header><div class="wordmark">ONOCRA<span class="branddot">.</span><sup>TECH</sup></div><small style="color:#fff8e8">TechnoNavigation Made Easy · Private notifications · V13-F6</small></header><main>${authenticated?adminNavigation("notifications"):'<p><a href="/admin/reviews">Sign in to administration</a></p>'}${body}</main></body></html>`;}
function draftForm(session,values={},errors=[],id="",rev=""){
  const notice=errors.length?`<div role="alert" style="border-left:4px solid #b38c43;padding:12px;background:#fff3e0"><strong>Please correct the following fields:</strong><ul>${errors.map(e=>`<li>${esc(e)}</li>`).join('')}</ul><p>Your draft entries have been preserved.</p></div>`:'';
  const fields=`<label>Category<select name="category">${Object.entries(CATEGORIES).map(([k,v])=>`<option value="${k}"${values.category===k?' selected':''}>${esc(v)}</option>`).join('')}</select></label>${['en','de'].map(l=>`<h3>${l==='en'?'English':'German'}</h3><label>Title<input name="title_${l}" value="${esc(values['title_'+l]||'')}" maxlength="120" required></label><label>Summary <small>(10–1800 characters)</small><textarea name="body_${l}" minlength="10" maxlength="1800" rows="4" required>${esc(values['body_'+l]||'')}</textarea></label><label>Published ONOCRA link<input name="path_${l}" value="${esc(values['path_'+l]||'')}" placeholder="${l==='en'?'https://onocra.com/?lang=en':'https://onocra.com/?lang=de'}" maxlength="500" required></label><small>Accepts a full ONOCRA URL or a path such as /?lang=${l}. For announcements, the homepage is suitable.</small>`).join('')}`;
  return `<section><h2>${id?"Edit bilingual draft":"Create bilingual draft"}</h2>${notice}${form(session,id,id?"edit":"create",id?"Save changes":"Save draft",(id?hidden("revision",rev):"")+fields)}</section>`;
}
// Reuse existing schema. Draft content cannot change once any test has been claimed.
const fields=['category','title_en','body_en','title_de','body_de','path_en','path_de'];
const fieldMatch=fields.map(k=>k+'=?').join(' AND ');
const fieldValues=c=>fields.map(k=>c[k]);
const untouched="status='draft' AND NOT EXISTS(SELECT 1 FROM review_notification_tests t WHERE t.campaign_id=review_notification_campaigns.id) AND NOT EXISTS(SELECT 1 FROM review_notification_delivery d WHERE d.campaign_id=review_notification_campaigns.id)";
async function revision(c){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(JSON.stringify(fieldValues(c))))),x=>x.toString(16).padStart(2,'0')).join('');}
async function untouchedDraft(db,id){return one(db,`SELECT * FROM review_notification_campaigns WHERE id=? AND ${untouched}`,id);}
async function newDraft(db,d){return run(db,'INSERT INTO review_notification_campaigns(id,category,title_en,body_en,title_de,body_de,path_en,path_de,created_at) VALUES(?,?,?,?,?,?,?,?,?)',crypto.randomUUID(),...fieldValues(d),now());}
function conflict(){return response(page('<h1>Action unavailable</h1><p>The draft may have changed or a test has already been attempted. Return to the dashboard and refresh. Tested drafts can be duplicated, not modified.</p><p><a href="'+ROUTE+'">Return to notifications</a></p>'),409);}
function metric(label,n){return `<div class="metric"><small>${esc(label)}</small><strong>${esc(n)}</strong></div>`;}
function confirmation(label){return `<label><input type="checkbox" name="confirm" value="yes" required> ${esc(label)}</label>`;}
async function dashboard(db,env,s,u){
 const pageSize=8, pn=Math.min(100000,Math.max(0,Math.floor(Number(u.searchParams.get('page'))||0)));
 const campaigns=await all(db,'SELECT * FROM review_notification_campaigns ORDER BY created_at DESC,id DESC LIMIT ? OFFSET ?',pageSize+1,pn*pageSize);
 const counts=await all(db,`SELECT s.locale,COUNT(*) n FROM ${join} WHERE ${eligible} GROUP BY s.locale`);
 const en=Number(counts.find(r=>r.locale==='en')?.n||0),de=Number(counts.find(r=>r.locale==='de')?.n||0);
 const history=await all(db,'SELECT status,COUNT(*) n FROM review_notification_campaigns GROUP BY status');
 const totals=await all(db,'SELECT state,COUNT(*) n FROM review_notification_delivery GROUP BY state');
 const n=(rows,k)=>Number(rows.find(r=>(r.status||r.state)===k)?.n||0);
 const ready=mailReady(env)&&!!testEmail(env);
 let out=`<h1>Subscriber notifications</h1><p>Live sending: <strong>${liveReady(env)?'enabled':'disabled'}</strong> · Private tests: <strong>${ready?'ready':'not ready'}</strong></p>${!ready?'<p>Private tests require REVIEW_EMAIL_ENABLED=true, a valid existing REVIEW_EMAIL_API_KEY and REVIEW_NOTIFICATION_TEST_EMAIL.</p>':''}<div class="metrics">${metric('Confirmed eligible',en+de)}${metric('English',en)}${metric('German',de)}${metric('Draft campaigns',n(history,'draft'))}${metric('Approved campaigns',n(history,'approved'))}${metric('Paused campaigns',n(history,'paused'))}${metric('Live provider accepted',n(totals,'accepted'))}${metric('Live failed / uncertain',n(totals,'failed')+n(totals,'uncertain'))}</div><p>Approval requires both test emails and verified public links. Live batches remain separately authorised, maximum 3 recipients per click and 60 attempts per UTC day. Provider acceptance is not proof of delivery.</p>${draftForm(s)}<h2>Campaign history</h2>`;
 for(const c of campaigns.slice(0,pageSize)){
   const tests=await all(db,'SELECT locale,state,attempted_at FROM review_notification_tests WHERE campaign_id=?',c.id);
   const stats=await all(db,'SELECT state,COUNT(*) n FROM review_notification_delivery WHERE campaign_id=? GROUP BY state',c.id);
   const remaining=c.approved_at?await one(db,`SELECT COUNT(*) n FROM ${join} WHERE ${eligible} AND d.confirmed_at<=? AND NOT EXISTS(SELECT 1 FROM review_notification_delivery x WHERE x.campaign_id=? AND x.email=s.email)`,c.approved_at,c.id):null;
   const open=c.status==='draft'&&!tests.length&&!stats.length;
   const status=c.status==='approved'&&remaining?.n===0?(n(stats,'claimed')+n(stats,'uncertain')?'No remaining eligible · delivery review needed':n(stats,'failed')?'Completed attempts · failures recorded':stats.length?'Completed attempts':'Approved · no eligible recipients'):c.status;
   const rev=hidden('revision',await revision(c));
   out+=`<section><h2>${esc(c.title_en)}</h2><p><strong>${esc(status)}</strong> · ${esc(CATEGORIES[c.category])} · ${esc(new Date(c.created_at*1000).toISOString())}</p><small>${esc(c.id)}</small><div class="actions">${open?`<a href="${esc(ROUTE+'?edit='+c.id)}">Edit unsent draft</a>`+form(s,c.id,'delete','Delete unsent draft',rev+confirmation('Permanently delete this untested draft.')):''}${form(s,c.id,'duplicate','Duplicate as new draft')}</div>${['en','de'].map(l=>{const t=tests.find(x=>x.locale===l);return `<details><summary>${l.toUpperCase()} preview</summary><pre>${esc(email(c,l,'',true).text)}</pre></details><p><a href="${esc(ROUTE+'?preview='+c.id+'&lang='+l)}">Open branded ${l.toUpperCase()} HTML preview</a></p><p>Test: ${esc(t?.state||'not sent')}${t?' · '+esc(new Date(t.attempted_at*1000).toISOString()):''}</p>${c.status==='draft'&&ready&&!t?form(s,c.id,'test_'+l,'Send '+l.toUpperCase()+' test',rev):''}${c.status==='draft'&&ready&&t?.state==='failed'?form(s,c.id,'retry_'+l,'Retry failed '+l.toUpperCase()+' test',rev+confirmation('Retry a rejected private test only.')):''}${t&&['claimed','uncertain'].includes(t.state)?'<p><small>Delivery is unresolved. Check Resend; no retry is allowed for this record.</small></p>':''}`;}).join('')}<p>Delivery: ${esc(stats.map(x=>x.state+': '+x.n).join(' · ')||'none')}. ${remaining?'Remaining eligible: '+esc(remaining.n):''}</p>${c.status==='draft'&&tests.filter(t=>t.state==='accepted').length===2?form(s,c.id,'approve','Approve exact bilingual content',rev+confirmation('I reviewed both test emails and verified the published links.')):''}${c.status==='approved'&&liveReady(env)&&remaining?.n>0?form(s,c.id,'send','Send next batch (up to 3)',confirmation('I authorise this live batch.')):''}${c.status==='approved'?form(s,c.id,'pause','Stop further batches'):''}</section>`;
 }
 out+=`<p>${pn?`<a href="${ROUTE}?page=${pn-1}">Previous</a> · `:''}Page ${pn+1}${campaigns.length>pageSize?` · <a href="${ROUTE}?page=${pn+1}">Next</a>`:''}</p>`;
 return response(page(out));
}
// Separate private-test quota namespace. No changes to subscription quotas.
async function reserveTest(db){return one(db,'INSERT INTO review_subscription_rate(bucket,window_start,attempts) VALUES(?,?,1) ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=attempts+1 WHERE attempts<? RETURNING attempts','notification-private-test-v13-f6',day(),10);}
async function sendBatch(db,env,c){if(!liveReady(env)||c.status!=='approved')return;const recipients=await all(db,`SELECT s.email,s.locale,d.unsubscribe_id FROM ${join} WHERE ${eligible} AND d.confirmed_at<=? AND NOT EXISTS(SELECT 1 FROM review_notification_delivery x WHERE x.campaign_id=? AND x.email=s.email) ORDER BY s.email LIMIT 3`,c.approved_at,c.id);for(const r of recipients){const claimed=await one(db,`INSERT OR IGNORE INTO review_notification_delivery(campaign_id,email,state,attempted_at) SELECT ?,s.email,'claimed',? FROM ${join} WHERE s.email=? AND ${eligible} AND d.confirmed_at<=? AND EXISTS(SELECT 1 FROM review_notification_campaigns WHERE id=? AND status='approved') AND (SELECT COUNT(*) FROM review_notification_delivery WHERE attempted_at>=?)<60 RETURNING email`,c.id,now(),r.email,c.approved_at,c.id,day());if(!claimed)continue;let state='skipped';try{const fresh=await one(db,`SELECT s.email,s.locale,d.unsubscribe_id FROM ${join} WHERE s.email=? AND ${eligible} AND d.confirmed_at<=? AND EXISTS(SELECT 1 FROM review_notification_campaigns WHERE id=? AND status='approved')`,r.email,c.approved_at,c.id);if(fresh&&/^[a-f0-9-]{36}$/.test(fresh.unsubscribe_id)){const token=fresh.unsubscribe_id+'.'+await keyed(env.REVIEW_EMAIL_TOKEN_SECRET,'unsubscribe:'+fresh.unsubscribe_id);const url=new URL('/api/review-feedback',ORIGIN);url.searchParams.set('subscription','unsubscribe');url.searchParams.set('token',token);url.searchParams.set('lang',fresh.locale);state=await provider(env,fresh.email,email(c,fresh.locale,url.toString()),'onocra-notify/'+c.id+'/'+await keyed(env.REVIEW_EMAIL_TOKEN_SECRET,'notification:'+fresh.email));}}catch{state='uncertain';}await run(db,"UPDATE review_notification_delivery SET state=? WHERE campaign_id=? AND email=? AND state='claimed'",state,c.id,r.email);}}
export async function onRequest({request,env}){
 try{
  const u=new URL(request.url);if(u.origin!==ORIGIN||![ROUTE,ROUTE+'/'].includes(u.pathname))return response('Forbidden',403);
  const session=await sessionFor(request,env);if(!session)return response(page('<h1>Sign in required</h1><p><a href="/admin/reviews">Sign in to reviews administration, then use Subscriber Notifications.</a></p>',false),401);
  const db=env.REVIEW_DB;
  if(request.method==='GET'){
   if(u.searchParams.has('preview')){const c=await one(db,'SELECT * FROM review_notification_campaigns WHERE id=?',u.searchParams.get('preview'));if(!c)return response('Not found',404);return response(email(c,u.searchParams.get('lang')==='de'?'de':'en','',true).html);}
   if(u.searchParams.has('edit')){const c=await untouchedDraft(db,u.searchParams.get('edit'));if(!c)return conflict();return response(page(draftForm(session,c,[],c.id,await revision(c))+'<p><a href="'+ROUTE+'">Cancel editing</a></p>'));}
   return await dashboard(db,env,session,u);
  }
  if(request.method!=='POST'||request.headers.get('Origin')!==ORIGIN)return response('Forbidden',403);
  let f;try{f=await readForm(request);}catch{return response('Invalid form',400);}
  if(!equal(f.get('csrf'),session.csrf))return response('Forbidden',403);
  const action=f.get('action');
  if(action==='create'){const p=draft(f);if(p.errors.length)return response(page(draftForm(session,p.values,p.errors)),400);await newDraft(db,p.data);return redirect();}
  const c=await one(db,'SELECT * FROM review_notification_campaigns WHERE id=?',f.get('id'));if(!c)return response('Not found',404);
  if(action==='duplicate'){const p=draft(new URLSearchParams(Object.fromEntries(fields.map(k=>[k,c[k]]))));if(p.errors.length)return response(page(draftForm(session,p.values,p.errors)),400);await newDraft(db,p.data);return redirect();}
  if(action==='edit'||action==='delete'){
   if(!equal(f.get('revision'),await revision(c))||!await untouchedDraft(db,c.id))return conflict();
   if(action==='delete'){if(f.get('confirm')!=='yes')return conflict();const r=await run(db,`DELETE FROM review_notification_campaigns WHERE id=? AND ${fieldMatch} AND ${untouched}`,c.id,...fieldValues(c));return r.meta?.changes===1?redirect():conflict();}
   const p=draft(f);if(p.errors.length)return response(page(draftForm(session,p.values,p.errors,c.id,f.get('revision'))),400);
   const r=await run(db,`UPDATE review_notification_campaigns SET ${fields.map(k=>k+'=?').join(',')} WHERE id=? AND ${fieldMatch} AND ${untouched}`,...fieldValues(p.data),c.id,...fieldValues(c));return r.meta?.changes===1?redirect():conflict();
  }
  if(['test_en','test_de','retry_en','retry_de'].includes(action)){
   const retry=action.startsWith('retry_'),l=action.slice(-2);
   if(c.status!=='draft'||!mailReady(env)||!testEmail(env)||!equal(f.get('revision'),await revision(c))||(retry&&f.get('confirm')!=='yes'))return conflict();
   const prior=await one(db,'SELECT state FROM review_notification_tests WHERE campaign_id=? AND locale=?',c.id,l);
   if(retry?prior?.state!=='failed':!!prior)return conflict();
   if(!await reserveTest(db))return response(page('<h1>Private test limit reached</h1><p>Maximum 10 private test attempts per UTC day.</p>'),429);
   const stamp=now();
   const guard=`EXISTS(SELECT 1 FROM review_notification_campaigns WHERE id=? AND status='draft' AND ${fieldMatch})`;
   const claim=retry?await one(db,`UPDATE review_notification_tests SET state='claimed',attempted_at=? WHERE campaign_id=? AND locale=? AND state='failed' AND ${guard} RETURNING locale`,stamp,c.id,l,c.id,...fieldValues(c)):await one(db,`INSERT OR IGNORE INTO review_notification_tests(campaign_id,locale,state,attempted_at) SELECT ?,?,'claimed',? WHERE ${guard} AND (SELECT COUNT(*) FROM review_notification_tests WHERE attempted_at>=?)<10 RETURNING locale`,c.id,l,stamp,c.id,...fieldValues(c),day());
   if(!claim)return conflict();
   const key='onocra-test/'+c.id+'/'+l+(retry?'/retry-'+crypto.randomUUID():'');
   const state=await provider(env,testEmail(env),email(c,l,'',true),key);
   await run(db,"UPDATE review_notification_tests SET state=? WHERE campaign_id=? AND locale=? AND state='claimed'",state,c.id,l);return redirect();
  }
  if(action==='approve'&&f.get('confirm')==='yes'&&equal(f.get('revision'),await revision(c))){await run(db,`UPDATE review_notification_campaigns SET status='approved',approved_at=? WHERE id=? AND status='draft' AND ${fieldMatch} AND (SELECT COUNT(*) FROM review_notification_tests WHERE campaign_id=? AND state='accepted')=2`,now(),c.id,...fieldValues(c),c.id);return redirect();}
  if(action==='pause'){await run(db,"UPDATE review_notification_campaigns SET status='paused' WHERE id=? AND status='approved'",c.id);return redirect();}
  if(action==='send'&&f.get('confirm')==='yes'&&liveReady(env)&&c.status==='approved'){await sendBatch(db,env,c);return redirect();}
  return response('Action unavailable',409);
 }catch{return response(page('<h1>Notifications unavailable</h1><p>Check the existing D1 migration, admin configuration and delivery logs. No automatic retry is performed.</p>',false),503);}
}
