// ONOCRA.Tech private Review Administration V11 (phones V1.2 preserved)
// CREATE functions/admin/reviews.js (repository root, NOT public or src).
// Production only: https://onocra.com/admin/reviews
// Requires REVIEW_DB, additive Admin D1 V1 migration, and encrypted
// REVIEW_ADMIN_PASSWORD (random password, at least 24 characters).
// V1.1: same-origin form submissions preserve Origin; cross-origin checks remain strict.
// V1.2: subscription configuration and aggregate delivery monitoring. No email sending from admin; no automatic award declaration.

const ROUTE = '/admin/reviews';
const HOST = 'onocra.com';
const ROUND = 'opening-2026-12-a1-s1';
const COOKIE = '__Host-onocra-review-admin';
const SESSION_SECONDS = 7200;
const LIMIT = 50;
const PRIVACY_MIN = 5;
const MODELS = { a1: 'Apple iPhone 18 Pro Max', s1: 'Samsung Galaxy S26 Ultra', unsure: 'Not sure' };
const REGIONS = { usa: 'United States', uk: 'United Kingdom', germany: 'Germany', others: 'Other countries' };
const GENDERS = { male: 'Male', female: 'Female', 'prefer-not-to-say': 'Prefer not to say' };
const CRITERIA = [
  ['Everyday households',9], ['Older adults',8], ['Children (via caregivers)',8],
  ['Technological advancement',15], ['Affordability and economic value',15],
  ['Ease of use and accessibility',15], ['Brand ecosystem and community',10],
  ['Safety, privacy and protection',10], ['Reliability and ownership',10]
];
const HEADERS = {
  'Cache-Control':'no-store, private, max-age=0',
  'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'X-Frame-Options':'DENY', 'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'same-origin', 'X-Robots-Tag':'noindex, nofollow, noarchive',
  'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
  'X-ONOCRA-Admin':'11.0'
};
const enc = new TextEncoder();
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const epoch = () => Math.floor(Date.now()/1000);
const hex = a => Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,'0')).join('');
const rand = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const digest = async s => hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
async function keyed(password, value) {
  const key=await crypto.subtle.importKey('raw',enc.encode(password),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  return hex(await crypto.subtle.sign('HMAC',key,enc.encode(value)));
}
function equal(a,b) {
  if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length) return false;
  let d=0; for(let i=0;i<a.length;i++) d|=a.charCodeAt(i)^b.charCodeAt(i);
  return d===0;
}
function cookie(value, ttl=SESSION_SECONDS) {
  return COOKIE+'='+value+'; Path=/; Max-Age='+ttl+'; HttpOnly; Secure; SameSite=Strict';
}
function tokenFrom(req) {
  const value=(req.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
  return /^[a-f0-9]{64}$/.test(value||'')?value:'';
}
function response(body,status=200, extra={}) {
  return new Response(body,{status,headers:{...HEADERS,'Content-Type':'text/html; charset=utf-8',...extra}});
}
function redirect(path=ROUTE, setCookie) {
  return response(null,303,{Location:path,...(setCookie?{'Set-Cookie':setCookie}:{})});
}
const q=(db,sql,...params)=>db.prepare(sql).bind(...params);
const all=async(db,sql,...params)=>(await q(db,sql,...params).all()).results||[];
const one=(db,sql,...params)=>q(db,sql,...params).first();
const run=(db,sql,...params)=>q(db,sql,...params).run();
function hidden(name,value){return '<input type="hidden" name="'+esc(name)+'" value="'+esc(value)+'">';}
const css = `
:root{color-scheme:light;--green:#194c3a;--deep:#123529;--gold:#b38c43;--ink:#20362c;--border:#d9e4dc;--muted:#53685d}
*{box-sizing:border-box}body{margin:0;background:#f3f6f2;color:var(--ink);font:15px/1.55 system-ui,sans-serif}
header{background:var(--deep);color:#fff;border-bottom:3px solid var(--gold);padding:18px 5%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.brand{font:700 25px Georgia,serif;letter-spacing:.08em}header small{display:block;color:#d8e6db}
main{max-width:1280px;margin:auto;padding:26px 22px 52px}h1,h2,h3{font-family:Georgia,serif;line-height:1.2}h1{font-size:32px;margin:0 0 10px}h2{margin:0 0 14px;font-size:24px}h3{font-size:19px}p{margin:8px 0}.muted,small{color:var(--muted)}a{color:var(--green)}
nav{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0}nav a{padding:6px 12px;border:1px solid var(--border);border-radius:8px;background:#fff;text-decoration:none}
section,.card{margin:18px 0;background:#fff;border:1px solid var(--border);border-radius:12px;padding:20px;box-shadow:0 2px 9px #18372207}section{scroll-margin-top:12px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.tile{padding:14px;border:1px solid var(--border);border-radius:9px;background:#f8faf7}.number{font-size:29px;font-weight:700;color:var(--green)}
.badge{display:inline-block;padding:3px 8px;border-radius:5px;background:#e8f0e9;font-size:12px;font-weight:700}.notice{border-left:4px solid var(--gold);padding:12px;background:#fff9ec}.ok{border-left:4px solid var(--green);background:#edf8ef;padding:12px}
button,.button{font:inherit;font-weight:600;border:1px solid var(--green);padding:8px 12px;border-radius:7px;background:var(--green);color:#fff;cursor:pointer;text-decoration:none;display:inline-block}button.secondary,.button.secondary{background:#fff;color:var(--green)}button.warn{background:#fff;color:#8b3827;border-color:#b99b8f}button:focus-visible,a:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #c29842;outline-offset:3px}form.inline{display:inline-flex;gap:6px;flex-wrap:wrap;margin:3px 3px 3px 0}label{display:block;font-weight:600;margin:8px 0}input,select{font:inherit;max-width:100%;background:white;color:var(--ink);border:1px solid #aebfb3;border-radius:7px;padding:9px}input[type=password]{width:100%;margin:5px 0 14px}
.scroll{overflow:auto}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:11px 9px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}th{background:#edf4ee;color:var(--deep)}.comment{white-space:pre-wrap;overflow-wrap:anywhere;min-width:170px;max-width:420px}.actions{min-width:210px}.login{max-width:490px;margin:8vh auto}.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}footer{font-size:13px;padding:12px 0;color:var(--muted)}header button{border-color:#e0d4b9}.pages{display:flex;gap:14px;margin-top:15px}.filter{display:flex;align-items:end;gap:12px;flex-wrap:wrap}.filter label{margin:0}
@media(max-width:600px){main{padding:16px 10px}section{padding:14px}h1{font-size:26px}.split{grid-template-columns:1fr}.grid{grid-template-columns:1fr 1fr}}
`;
function page(title,body,session) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+' | ONOCRA.Tech</title><style>'+css+'</style></head><body><header><div><div class="brand">ONOCRA.TECH</div><small>Private editorial administration · Beyond innovation. Towards inclusion.</small></div>'+(session?'<form method="post" action="'+ROUTE+'">'+hidden('action','logout')+hidden('csrf',session.csrf)+'<button>Sign out</button></form>':'')+'</header><main>'+body+'<footer>ONOCRA.Tech · Confidential operational workspace · Version 1.1</footer></main></body></html>';
}
function login(message='',status=200) {
  return response(page('Administrator sign-in','<section class="login"><span class="badge">RESTRICTED ACCESS</span><h1>Reviews administration</h1><p>Sign in using the private ONOCRA administrator password.</p>'+(message?'<p class="notice">'+esc(message)+'</p>':'')+'<form method="post" action="'+ROUTE+'">'+hidden('action','login')+'<label for="password">Administrator password</label><input id="password" name="password" type="password" autocomplete="current-password" maxlength="256" required><button>Sign in</button></form><p class="muted">Authorised editorial personnel only.</p></section>'),status);
}
async function readForm(req) {
  if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers.get('Content-Type')||'')) throw Error('type');
  const reader=req.body?.getReader(); if(!reader) throw Error('body');
  const decoder=new TextDecoder('utf-8',{fatal:true}); let size=0, body='';
  for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>8192){await reader.cancel();throw Error('size');}body+=decoder.decode(value,{stream:true});}
  body+=decoder.decode(); return new URLSearchParams(body);
}
async function loginPost(req,db,password,form) {
  const now=epoch(), window=Math.floor(now/900)*900;
  const ip=req.headers.get('CF-Connecting-IP')||'unknown';
  const bucket=await keyed(password,'login:'+ip);
  // Global and per-source quotas. No raw IP address is stored.
  const rateSQL='INSERT INTO review_admin_login_limits(bucket,window_start,attempts) VALUES(?,?,1) ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=attempts+1 WHERE attempts<? RETURNING attempts';
  const global=await one(db,rateSQL,'global',window,100);
  if(!global)return login('Too many sign-in attempts. Please wait 15 minutes.',429);
  const source=await one(db,rateSQL,bucket,window,10);
  if(!source)return login('Too many sign-in attempts. Please wait 15 minutes.',429);
  const supplied=form.get('password')||'';
  if(supplied.length>256||!equal(await digest(supplied),await digest(password)))return login('Sign-in failed.',401);
  const token=rand(), csrf=rand(), key=await keyed(password,'session:'+token);
  await db.batch([
    q(db,'DELETE FROM review_admin_sessions WHERE expires_at<=?',now),
    q(db,'DELETE FROM review_admin_login_limits WHERE window_start<?',window-1800),
    q(db,'INSERT INTO review_admin_sessions(token_hash,csrf,expires_at) VALUES(?,?,?)',key,csrf,now+SESSION_SECONDS)
  ]);
  return redirect(ROUTE,cookie(token));
}
async function sessionFor(req,db,password) {
  const token=tokenFrom(req); if(!token)return null;
  const key=await keyed(password,'session:'+token);
  const session=await one(db,'SELECT csrf,expires_at FROM review_admin_sessions WHERE token_hash=? AND expires_at>?',key,epoch());
  return session?{...session,key}:null;
}
const active='NOT EXISTS (SELECT 1 FROM review_admin_exclusions x WHERE x.feedback_id=f.id)';
const subActive='NOT EXISTS (SELECT 1 FROM review_admin_subscriber_exclusions x WHERE x.email=s.email)';
async function aggregate(db,round) {
  const summary=await all(db,'SELECT f.kind,f.status,COUNT(*) AS n FROM review_feedback f WHERE f.round_id=? AND '+active+' GROUP BY f.kind,f.status',round);
  const excluded=await one(db,'SELECT COUNT(*) AS n FROM review_feedback f WHERE f.round_id=? AND NOT ('+active+')',round);
  const choices=await all(db,'SELECT f.choice,COUNT(*) AS n FROM review_feedback f WHERE f.round_id=? AND f.kind=\'poll\' AND f.status=\'approved\' AND '+active+' GROUP BY f.choice',round);
  const demographics=await Promise.all(['residency','gender'].map(field=>all(db,'SELECT f.'+field+' AS group_key,COUNT(*) AS n FROM review_feedback f WHERE f.round_id=? AND f.kind=\'poll\' AND f.status=\'approved\' AND '+active+' GROUP BY f.'+field,round)));
  return {summary,excluded:Number(excluded?.n||0),choices,regions:demographics[0],genders:demographics[1]};
}
const count=(rows,key,value)=>Number(rows.find(r=>r[key]===value)?.n||0);
const stat=(a,kind,status)=>Number(a.summary.find(r=>r.kind===kind&&r.status===status)?.n||0);
function privateGroups(rows,labels) {
  // Withhold the whole split when any group has 1–4 votes, avoiding easy
  // reconstruction from totals. This is a conservative internal reporting rule.
  const held=rows.some(r=>Number(r.n)>0&&Number(r.n)<PRIVACY_MIN);
  return Object.entries(labels).map(([k,label])=>[label,held?'Withheld':count(rows,'group_key',k)]);
}
function csvCell(v) {
  let s=String(v??'');if(/^[\s]*[=+\-@]|^[\t\r\n]/.test(s))s="'"+s;
  return '"'+s.replace(/"/g,'""')+'"';
}
function csv(a,round) {
  const lines=[['Round',round],['Scope','Approved non-test ballots only; status totals include non-test submissions'],['Section','Measure','Count']];
  for(const kind of ['comment','poll'])for(const status of ['pending','approved','rejected'])lines.push(['Moderation',kind+' '+status,stat(a,kind,status)]);
  lines.push(['QA','Excluded feedback rows',a.excluded]);
  for(const [k,label] of Object.entries(MODELS))lines.push(['Votes',label,count(a.choices,'choice',k)]);
  for(const [label,n] of privateGroups(a.regions,REGIONS))lines.push(['Residency',label,n]);
  for(const [label,n] of privateGroups(a.genders,GENDERS))lines.push(['Gender',label,n]);
  return response('\uFEFF'+lines.map(r=>r.map(csvCell).join(',')).join('\r\n')+'\r\n',200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="onocra-review-round-aggregate.csv"'});
}
const btn=(session,action,id,status,round,label,cls='',excluded=false)=>{
  return '<form class="inline" method="post" action="'+ROUTE+'">'+hidden('action',action)+hidden('id',id)+hidden('status',status)+hidden('excluded',excluded?'1':'0')+hidden('round',round)+hidden('csrf',session.csrf)+'<button class="'+esc(cls)+'">'+esc(label)+'</button></form>';
};
function table(headers,rows) {
  return '<div class="scroll"><table><thead><tr>'+headers.map(s=>'<th scope="col">'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
}
const row=(...cells)=>'<tr>'+cells.map(s=>'<td>'+s+'</td>').join('')+'</tr>';
const simpleTable=(headers,rows)=>table(headers,rows.map(r=>row(...r.map(esc))));
const tile=(label,n)=>'<div class="tile"><span class="muted">'+esc(label)+'</span><div class="number">'+esc(n)+'</div></div>';
function maskEmail(s){const [local,domain]=String(s).split('@');return local.slice(0,1)+'•••@'+(domain||'').slice(0,1)+'•••';}
const roundLink=(round,extra='')=>ROUTE+'?round='+encodeURIComponent(round)+extra;
const messages={saved:'Change saved and audited.',stale:'No change was made. The record may have changed; refresh and try again.'};
async function dashboard(db,url,session,env) {
  const rounds=await all(db,'SELECT DISTINCT round_id FROM review_feedback ORDER BY round_id DESC LIMIT 100');
  const available=new Set([ROUND,...rounds.map(r=>r.round_id)]);
  const round=available.has(url.searchParams.get('round'))?url.searchParams.get('round'):ROUND;
  const a=await aggregate(db,round);
  if(url.searchParams.get('export')==='csv')return round===ROUND?csv(a,round):response(page('Export held','<p>Model mapping for this round is not configured.</p>',session),409);
  const filter=['pending','approved','rejected','test','all'].includes(url.searchParams.get('filter'))?url.searchParams.get('filter'):'pending';
  const pageNo=Math.min(100000,Math.max(0,Math.floor(Number(url.searchParams.get('page'))||0)));
  const subPage=Math.min(100000,Math.max(0,Math.floor(Number(url.searchParams.get('subpage'))||0)));
  const predicate=filter==='test'?'NOT ('+active+')':filter==='all'?'1=1':active+' AND f.status=?';
  const args=[round,...(['pending','approved','rejected'].includes(filter)?[filter]:[])];
  const feedback=await all(db,'SELECT f.id,f.kind,f.choice,f.comment,f.locale,f.status,f.created_at,CASE WHEN '+active+' THEN 0 ELSE 1 END AS excluded FROM review_feedback f WHERE f.round_id=? AND '+predicate+' ORDER BY f.created_at DESC,f.id DESC LIMIT ? OFFSET ?',...args,LIMIT+1,pageNo*LIMIT);
  const subs=await all(db,'SELECT s.rowid AS ref,s.email,s.locale,s.status,s.created_at,CASE WHEN '+subActive+' THEN 0 ELSE 1 END AS excluded FROM review_subscribers s ORDER BY s.created_at DESC,s.rowid DESC LIMIT ? OFFSET ?',LIMIT+1,subPage*LIMIT);
  const subCounts=await all(db,'SELECT s.status,COUNT(*) AS n FROM review_subscribers s WHERE '+subActive+' GROUP BY s.status');
  const subExcluded=await one(db,'SELECT COUNT(*) AS n FROM review_subscribers s WHERE NOT ('+subActive+')');
  let mailCounts=[],mailTables=false;
  try {
    mailCounts=await all(db,'SELECT d.delivery_state,COUNT(*) AS n FROM review_subscription_delivery d JOIN review_subscribers s ON d.email=s.email WHERE '+subActive+' GROUP BY d.delivery_state');
    await all(db,'SELECT bucket FROM review_subscription_rate LIMIT 1');
    mailTables=true;
  }catch{}
  const mailEnabled=mailTables&&env.REVIEW_EMAIL_ENABLED==='true'&&typeof env.REVIEW_EMAIL_API_KEY==='string'&&env.REVIEW_EMAIL_API_KEY.length>15&&typeof env.REVIEW_EMAIL_TOKEN_SECRET==='string'&&env.REVIEW_EMAIL_TOKEN_SECRET.length>=32;
  const mailNotice=mailEnabled?'Email confirmation is configured. Provider acceptance is not proof of inbox delivery. Only a deliberate confirmation click activates a subscription.':mailTables?'Email delivery is not enabled or the required secrets are missing. Requests remain pending.':'Email delivery migration is not connected. Requests remain pending.';
  const audit=await all(db,'SELECT target_type,action,previous_status,new_status,created_at FROM review_admin_audit ORDER BY created_at DESC,id DESC LIMIT 20');
  const choiceName=k=>round===ROUND?(MODELS[k]||k):k;
  const pending=stat(a,'comment','pending')+stat(a,'poll','pending');
  const approved=stat(a,'poll','approved');
  const undecided=count(a.choices,'choice','unsure');
  
  const items=feedback.slice(0,LIMIT).map(f=>{
    const isQA=!!f.excluded;
    let actions=isQA?btn(session,'restore_feedback',f.id,f.status,round,'Restore to pending','secondary',true):[
      f.status!=='approved'?btn(session,'approve',f.id,f.status,round,'Approve'):'',
      f.status!=='rejected'?btn(session,'reject',f.id,f.status,round,'Reject','warn'):'',
      f.status!=='pending'?btn(session,'pending',f.id,f.status,round,'Return to pending','secondary'):'',
      btn(session,'exclude_feedback',f.id,f.status,round,'Exclude as test','warn')
    ].join('');
    // No respondent identifier, gender or country is displayed per record.
    return '<tr><td>'+esc(f.kind)+'<br><small>'+esc(f.created_at)+'</small></td><td>'+esc(choiceName(f.choice))+'<br><small>'+esc(f.locale)+'</small></td><td class="comment">'+esc(f.comment||'—')+'</td><td><span class="badge">'+esc(isQA?'Test excluded':f.status)+'</span></td><td class="actions">'+actions+'</td></tr>';
  });
  const subRows=subs.slice(0,LIMIT).map(s=>row(esc(maskEmail(s.email)),esc(s.created_at),esc(s.locale),esc(s.status)+(s.excluded?'<br><span class="badge">Test excluded</span>':''),btn(session,s.excluded?'restore_subscriber':'exclude_subscriber',s.ref,s.status,round,s.excluded?'Restore request':'Exclude as test',s.excluded?'secondary':'warn',!!s.excluded)));
  const pageLinks=(key,n,hasNext,anchor)=>'<div class="pages">'+(n>0?'<a href="'+esc(roundLink(round,'&filter='+filter+'&'+key+'='+(n-1))+'#'+anchor)+'">Previous</a>':'')+(hasNext?'<a href="'+esc(roundLink(round,'&filter='+filter+'&'+key+'='+(n+1))+'#'+anchor)+'">Next</a>':'')+'</div>';
  const notice=Object.hasOwn(messages,url.searchParams.get('notice'))?messages[url.searchParams.get('notice')]:'';
  const voteRows=Object.entries(MODELS).map(([k,label])=>[label,count(a.choices,'choice',k)]);
  const body=sectionNav('phones')+'<h1>Review administration · Phones</h1><p class="muted">Moderate participation, protect editorial independence and track the evidence behind future awards.</p>'+
    (notice?'<p class="ok">'+esc(notice)+'</p>':'')+
    '<nav><a href="#moderation">Moderation</a><a href="#statistics">Regional statistics</a><a href="#award">Award readiness</a><a href="#subscriptions">Subscriptions</a><a href="#audit">Audit history</a></nav>'+
    '<form class="filter" method="get" action="'+ROUTE+'"><label for="round">Review round<select id="round" name="round">'+[...available].map(r=>'<option value="'+esc(r)+'"'+(round===r?' selected':'')+'>'+esc(r)+'</option>').join('')+'</select></label><button>View round</button>'+(round===ROUND?'<a class="button secondary" href="'+esc(roundLink(round,'&export=csv'))+'">Download aggregate CSV</a>':'')+'</form>'+
    '<section><h2>Activity overview</h2><div class="grid">'+tile('Pending moderation',pending)+tile('Approved comments',stat(a,'comment','approved'))+tile('Approved ballots',approved)+tile('Test records excluded',a.excluded)+'</div></section>'+
    '<section id="moderation"><h2>Moderation queue</h2><p>Read the submission before approving. Reject spam or inappropriate content. Mark your own trial submissions as test records; they will never enter award statistics. Approval is internal only; it does not publish comments on the public page.</p>'+
    '<form method="get" action="'+ROUTE+'" class="filter">'+hidden('round',round)+'<label for="filter">Status<select id="filter" name="filter">'+['pending','approved','rejected','test','all'].map(k=>'<option'+(filter===k?' selected':'')+'>'+k+'</option>').join('')+'</select></label><button>Filter</button></form>'+
    (items.length?table(['Type / time (UTC)','Model selection','Comment','Status','Moderation actions'],items):'<p class="muted">No records for this filter.</p>')+pageLinks('page',pageNo,feedback.length>LIMIT,'moderation')+'</section>'+
    '<section id="statistics"><h2>Approved community results</h2><p>Selected round only. Counts exclude rejected, pending and test records. Votes are browser-limited, self-selected responses, not representative market research or verified unique people.</p>'+
    (round===ROUND?simpleTable(['Choice','Approved ballots'],voteRows):'<p class="notice">Model mapping is not configured for this round.</p>')+
    '<div class="split"><div><h3>Country of residence</h3>'+simpleTable(['Region','Approved ballots'],privateGroups(a.regions,REGIONS))+'</div><div><h3>Gender</h3>'+simpleTable(['Gender','Approved ballots'],privateGroups(a.genders,GENDERS))+'</div></div><p class="muted">If any nonempty subgroup has fewer than five approved votes, the entire demographic split is withheld. No individual demographics or participant identifiers are exported.</p></section>'+
    '<section id="award"><span class="badge">NOT READY FOR AN OFFICIAL AWARD</span><h2>Model Phone of the Month — readiness</h2><p>Round-level monitoring only. No monthly winner or official weighted score until qualifying regions, equal exposure windows, sample gates, eligible nominees, telemetry and tie rules are finalised and independently reviewed.</p>'+
    '<h3>Community award weighting</h3>'+simpleTable(['Evidence stream','Weight','Status'],[['Community poll',40+'%','Round counts available; qualification pending'],['Gallery interest',30+'%','Not connected'],['Comparison intent',20+'%','Not connected'],['Review engagement',10+'%','Not connected']])+
    '<p class="notice">Selected review round: '+esc(approved)+' approved ballots, '+esc(undecided)+' unsure. These are descriptive figures, not monthly award ballots. No weighted score is calculated here.</p>'+
    '<h3>Proposed pilot qualification gates (awaiting final approval)</h3>'+simpleTable(['Gate','Required','Readiness'],[['Common award window','Equal observation period for all eligible nominees','Not connected'],['Adult qualifying ballots','100 across USA, UK and Germany; at least 30 per region','Not measured in award window'],['Eligible unique exposure','At least 50 per nominee per region','Not connected'],['Eligible cohort','At least two nominees','Monthly cohort not locked'],['Integrity and completeness','All inputs validated; no unresolved material irregularity','Pending']])+
    '<h3>Separate ONOCRA editorial assessment · 100 points</h3>'+simpleTable(['Criterion','Weight'],CRITERIA.map(([k,n])=>[k,n+'%']))+'<p>Households, older adults and children jointly carry 25%. Evidence-backed ratings remain on hold; editorial scores are separate from the community award.</p></section>'+
    '<section id="subscriptions"><h2>Subscription requests</h2><div class="grid">'+tile('Pending email confirmation',count(subCounts,'status','pending_confirmation'))+tile('Confirmed',count(subCounts,'status','confirmed'))+tile('Unsubscribed',count(subCounts,'status','unsubscribed'))+tile('Test requests excluded',Number(subExcluded?.n||0))+'</div><p class="notice">'+esc(mailNotice)+' No newsletter sending, email export or manual confirmation is permitted here. QA-marked addresses remain excluded.</p>'+(mailTables?'<div class="grid">'+tile('Pending provider acceptance',count(mailCounts,'delivery_state','queued'))+tile('Provider accepted (pending)',count(mailCounts,'delivery_state','accepted'))+tile('Failed / uncertain',count(mailCounts,'delivery_state','failed'))+'</div>':'')+'<p>Addresses are masked; use creation time to identify your known trial request. The status is unchanged when excluding a test.</p>'+
    (subRows.length?table(['Masked email','Created (UTC)','Language','Status','Action'],subRows):'<p class="muted">No subscription requests found.</p>')+pageLinks('subpage',subPage,subs.length>LIMIT,'subscriptions')+'</section>'+
    '<section id="audit"><h2>Recent administrative changes</h2>'+simpleTable(['UTC time','Record type','Action','Previous','New'],audit.map(r=>[r.created_at,r.target_type,r.action,r.previous_status,r.new_status]))+'<p class="muted">The private audit trail records state transitions, not respondent content.</p></section>';
  return response(page('Reviews administration',body,session));
}
async function mutate(db,form,password) {
  const action=form.get('action'), id=form.get('id')||'', old=form.get('status'), round=form.get('round')||ROUND, expectedQA=form.get('excluded')==='1';
  const auditId=crypto.randomUUID();
  if(['approve','reject','pending','exclude_feedback','restore_feedback'].includes(action)) {
    if(!/^[a-f0-9-]{36}$/i.test(id)||!['pending','approved','rejected'].includes(old))return false;
    const isRestore=action==='restore_feedback', isExclude=action==='exclude_feedback';
    if(expectedQA!==isRestore)return false;
    const next=action==='approve'?'approved':action==='pending'||isRestore?'pending':'rejected';
    const condition='f.id=? AND f.round_id=? AND f.status=? AND '+(isRestore?'NOT ('+active+')':active);
    const params=[id,round,old];
    // Batch is atomic. Audit INSERT first and only if expected state matches.
    const stmts=[q(db,'INSERT INTO review_admin_audit(id,target_type,target_id,action,previous_status,new_status) SELECT ?,\'feedback\',f.id,?,?,? FROM review_feedback f WHERE '+condition,auditId,action,isRestore?'test_excluded':old,isExclude?'test_excluded':next,...params)];
    stmts.push(q(db,'UPDATE review_feedback SET status=? WHERE id=? AND EXISTS (SELECT 1 FROM review_admin_audit WHERE id=?)',next,id,auditId));
    if(isExclude)stmts.push(q(db,'INSERT INTO review_admin_exclusions(feedback_id) SELECT ? WHERE EXISTS (SELECT 1 FROM review_admin_audit WHERE id=?)',id,auditId));
    if(isRestore)stmts.push(q(db,'DELETE FROM review_admin_exclusions WHERE feedback_id=? AND EXISTS (SELECT 1 FROM review_admin_audit WHERE id=?)',id,auditId));
    const results=await db.batch(stmts);return results[0].meta?.changes===1;
  }
  if(['exclude_subscriber','restore_subscriber'].includes(action)) {
    if(!/^\d{1,16}$/.test(id)||!['pending_confirmation','confirmed','unsubscribed'].includes(old))return false;
    const restore=action==='restore_subscriber';if(expectedQA!==restore)return false;
    const cond='s.rowid=? AND s.status=? AND '+(restore?'NOT ('+subActive+')':subActive);
    // Audit contains a keyed non-email reference, not the address.
    const ref=await keyed(password,'subscriber-row:'+id);
    const stmts=[q(db,'INSERT INTO review_admin_audit(id,target_type,target_id,action,previous_status,new_status) SELECT ?,\'subscriber\',?,?,?,? FROM review_subscribers s WHERE '+cond,auditId,ref,action,restore?'test_excluded':old,restore?old:'test_excluded',Number(id),old)];
    if(restore)stmts.push(q(db,'DELETE FROM review_admin_subscriber_exclusions WHERE email=(SELECT email FROM review_subscribers WHERE rowid=?) AND EXISTS (SELECT 1 FROM review_admin_audit WHERE id=?)',Number(id),auditId));
    else stmts.push(q(db,'INSERT INTO review_admin_subscriber_exclusions(email) SELECT email FROM review_subscribers WHERE rowid=? AND EXISTS (SELECT 1 FROM review_admin_audit WHERE id=?)',Number(id),auditId));
    const results=await db.batch(stmts);return results[0].meta?.changes===1;
  }
  return false;
}
// V11: computer moderation stays isolated from phones and subscriptions.
const computerActive="NOT EXISTS (SELECT 1 FROM computer_review_admin_exclusions x WHERE x.feedback_id=f.id)";
const computerLink=(round='',extra='')=>ROUTE+'?section=computers'+(round?'&round='+encodeURIComponent(round):'')+extra;
const sectionNav=selected=>'<nav aria-label="Review programmes"><a href="'+ROUTE+'"'+(selected==='phones'?' aria-current="page"':'')+'>Phones reviews</a><a href="'+computerLink()+'"'+(selected==='computers'?' aria-current="page"':'')+'>Computers &amp; laptops reviews</a><a href="/admin/notifications" class="button">Subscriber Notifications</a><a href="/admin/diagnosticsguides" class="button">D&amp;G Administration</a></nav>';
function computerNames(env,round){
  const names=new Map([['unsure','Not sure']]);
  if(round===env.COMPUTER_REVIEW_ROUND){try{const entries=JSON.parse(env.COMPUTER_REVIEW_NOMINEES||'[]');if(Array.isArray(entries))for(const n of entries)if(n&&typeof n.id==='string'&&typeof n.name==='string'&&n.id!=='unsure')names.set(n.id,n.name);}catch{}}
  return k=>names.get(k)||k;
}
function computerAnswerText(raw){try{const a=JSON.parse(raw);if(!a||typeof a!=='object'||Array.isArray(a))return 'Invalid stored answers';return Object.entries(a).filter(([k,v])=>/^q(?:0[1-9]|10)$/.test(k)&&['Yes','No','Not sure'].includes(v)).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>k.toUpperCase()+': '+(v==='Not sure'?'Say nothing / not sure':v)).join('\n')||'—';}catch{return 'Invalid stored answers';}}
function computerButton(session,action,r,label,cls=''){
 return '<form class="inline" method="post" action="'+ROUTE+'">'+hidden('section','computers')+hidden('action',action)+hidden('id',r.id)+hidden('status',r.status)+hidden('excluded',r.excluded?'1':'0')+hidden('round',r.round_id)+hidden('csrf',session.csrf)+'<button class="'+esc(cls)+'">'+esc(label)+'</button></form>';
}
async function computerDashboard(db,url,session,env){
 const rounds=await all(db,'SELECT DISTINCT round_id FROM computer_review_feedback ORDER BY round_id DESC LIMIT 100');
 const configured=typeof env.COMPUTER_REVIEW_ROUND==='string'&&/^[a-z0-9][a-z0-9-]{0,100}$/.test(env.COMPUTER_REVIEW_ROUND)?env.COMPUTER_REVIEW_ROUND:'';
 const available=[...new Set([configured,...rounds.map(r=>r.round_id)].filter(Boolean))];
 const requested=url.searchParams.get('round');const round=available.includes(requested)?requested:(available[0]||'');
 const name=computerNames(env,round),filter=['pending','approved','rejected','test','all'].includes(url.searchParams.get('filter'))?url.searchParams.get('filter'):'pending';
 const pn=Math.min(100000,Math.max(0,Math.floor(Number(url.searchParams.get('page'))||0)));
 const where=filter==='test'?'NOT ('+computerActive+')':filter==='all'?'1=1':computerActive+' AND f.status=?';
 const args=[round,...(['pending','approved','rejected'].includes(filter)?[filter]:[])];
 const summary=await all(db,'SELECT f.kind,f.status,COUNT(*) AS n FROM computer_review_feedback f WHERE f.round_id=? AND '+computerActive+' GROUP BY f.kind,f.status',round);
 const excluded=await one(db,'SELECT COUNT(*) AS n FROM computer_review_feedback f WHERE f.round_id=? AND NOT ('+computerActive+')',round);
 const choices=await all(db,"SELECT f.choice,COUNT(*) AS n FROM computer_review_feedback f WHERE f.round_id=? AND f.kind='poll' AND f.status='approved' AND "+computerActive+' GROUP BY f.choice',round);
 const answerCounts=await all(db,"SELECT f.choice,f.statement_version,j.key AS question,j.value AS answer,COUNT(*) AS n FROM computer_review_feedback f JOIN json_each(CASE WHEN json_valid(f.answers_json) THEN f.answers_json ELSE '{}' END) j WHERE f.round_id=? AND f.kind='comment' AND f.status='approved' AND "+computerActive+" AND j.key IN ('q01','q02','q03','q04','q05','q06','q07','q08','q09','q10') AND j.value IN ('Yes','No','Not sure') GROUP BY f.choice,f.statement_version,j.key,j.value ORDER BY f.choice,f.statement_version,j.key,j.value",round);
 const demographics=await Promise.all(['residency','gender'].map(field=>all(db,'SELECT f.'+field+" AS group_key,COUNT(*) AS n FROM computer_review_feedback f WHERE f.round_id=? AND f.kind='poll' AND f.status='approved' AND "+computerActive+' GROUP BY f.'+field,round)));
 const audit=await all(db,'SELECT action,previous_status,new_status,created_at FROM computer_review_admin_audit WHERE round_id=? ORDER BY created_at DESC,rowid DESC LIMIT 20',round);
 const statC=(kind,status)=>stat({summary},kind,status);
 const grouped=new Map();for(const a of answerCounts){const key=JSON.stringify([a.choice,a.statement_version,a.question]);if(!grouped.has(key))grouped.set(key,{choice:a.choice,version:a.statement_version,question:a.question,Yes:0,No:0,'Not sure':0});grouped.get(key)[a.answer]=Number(a.n);}
 const opinionRows=[...grouped.values()].map(a=>[name(a.choice),a.version,a.question.toUpperCase(),a.Yes,a.No,a['Not sure']]);
 if(url.searchParams.get('export')==='csv'){
   const lines=[['Programme','Computers & laptops'],['Round',round],['Scope','Approved non-test counts; not a representative sample'],['Model','Approved ballots'],...choices.map(a=>[name(a.choice),a.n]),['Model','Statement version','Question','Yes','No','Say nothing / not sure'],...opinionRows,['Residency','Approved ballots'],...privateGroups(demographics[0],REGIONS),['Gender','Approved ballots'],...privateGroups(demographics[1],GENDERS)];
   return response('\uFEFF'+lines.map(r=>r.map(csvCell).join(',')).join('\r\n')+'\r\n',200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="onocra-computer-review-aggregate.csv"'});
 }
 const rows=await all(db,'SELECT f.id,f.round_id,f.kind,f.choice,f.answers_json,f.statement_version,f.comment,f.locale,f.status,f.created_at,CASE WHEN '+computerActive+' THEN 0 ELSE 1 END AS excluded FROM computer_review_feedback f WHERE f.round_id=? AND '+where+' ORDER BY f.created_at DESC,f.id DESC LIMIT ? OFFSET ?',...args,LIMIT+1,pn*LIMIT);
 const items=rows.slice(0,LIMIT).map(r=>row(esc(r.kind)+'<br><small>'+esc(r.created_at)+' · '+esc(r.locale)+'</small>',esc(name(r.choice)), '<div class="comment">'+esc(computerAnswerText(r.answers_json))+'</div><small>'+esc(r.statement_version)+'</small>','<div class="comment">'+esc(r.comment)+'</div>',esc(r.status)+(r.excluded?' · TEST':''),'<div class="actions">'+(r.excluded?computerButton(session,'computer_restore',r,'Restore to pending','secondary'):computerButton(session,'computer_approve',r,'Approve')+computerButton(session,'computer_reject',r,'Reject','warn')+computerButton(session,'computer_pending',r,'Pending','secondary')+computerButton(session,'computer_exclude',r,'Exclude test','warn'))+'</div>'));
 const notice=Object.hasOwn(messages,url.searchParams.get('notice'))?messages[url.searchParams.get('notice')]:'';
 const body='<h1>Computers &amp; laptops · Review administration</h1>'+sectionNav('computers')+(notice?'<p class="ok">'+esc(notice)+'</p>':'')+'<p class="muted">Separate moderation, approved opinion counts and audit history. Phone votes and subscriptions are unchanged.</p><p class="notice">Feedback switch: '+(env.COMPUTER_REVIEW_FEEDBACK_ENABLED==='true'?'On (API readiness must still be verified)':'Off')+'. No official award score or winner is calculated.</p>'+
 (!round?'<p class="notice">No round configured or recorded yet. The console is ready for the opening round.</p>':'')+
 '<form class="filter" method="get" action="'+ROUTE+'">'+hidden('section','computers')+'<label>Review round<select name="round">'+(available.length?available.map(r=>'<option value="'+esc(r)+'"'+(r===round?' selected':'')+'>'+esc(r)+'</option>').join(''):'<option value="">Awaiting opening round</option>')+'</select></label><label>Status<select name="filter">'+['pending','approved','rejected','test','all'].map(k=>'<option'+(k===filter?' selected':'')+'>'+k+'</option>').join('')+'</select></label><button>View</button><a class="button secondary" href="'+esc(computerLink(round,'&export=csv'))+'">Aggregate CSV</a></form>'+
 '<section><h2>Activity overview</h2><div class="grid">'+tile('Pending',statC('comment','pending')+statC('poll','pending'))+tile('Approved opinions',statC('comment','approved'))+tile('Approved ballots',statC('poll','approved'))+tile('Excluded test records',Number(excluded?.n||0))+'</div></section>'+
 '<section><h2>Moderation queue</h2><p>Approval is internal only. Exclude trial records to keep them out of all statistics.</p>'+(items.length?table(['Type / time','Nominee','Statement answers','Comment','Status','Actions'],items):'<p>No records for this filter.</p>')+'<div class="pages">'+(pn?'<a href="'+esc(computerLink(round,'&filter='+filter+'&page='+(pn-1)))+'">Previous</a>':'')+(rows.length>LIMIT?'<a href="'+esc(computerLink(round,'&filter='+filter+'&page='+(pn+1)))+'">Next</a>':'')+'</div></section>'+
 '<section><h2>Approved community results</h2><p>Self-selected browser-limited feedback, not verified unique individuals. Pending, rejected and excluded test records are omitted.</p>'+simpleTable(['Nominee','Approved ballots'],choices.map(a=>[name(a.choice),a.n]))+'<h3>Ten-statement opinion results</h3>'+simpleTable(['Nominee','Statement version','Question','Yes','No','Say nothing / not sure'],opinionRows)+'<div class="split"><div><h3>Residency</h3>'+simpleTable(['Region','Approved ballots'],privateGroups(demographics[0],REGIONS))+'</div><div><h3>Gender</h3>'+simpleTable(['Gender','Approved ballots'],privateGroups(demographics[1],GENDERS))+'</div></div><p class="muted">Demographic splits withheld if any nonempty subgroup has fewer than five votes.</p></section>'+
 '<section><h2>Computer moderation audit</h2>'+simpleTable(['UTC time','Action','Previous','New'],audit.map(a=>[a.created_at,a.action,a.previous_status,a.new_status]))+'</section>';
 return response(page('Computers review administration',body,session));
}
async function computerMutate(db,form){
 const action=form.get('action'),id=form.get('id')||'',round=form.get('round')||'',old=form.get('status');
 if(!['computer_approve','computer_reject','computer_pending','computer_exclude','computer_restore'].includes(action)||! /^[a-f0-9-]{36}$/i.test(id)||! /^[a-z0-9][a-z0-9-]{0,100}$/.test(round)||!['pending','approved','rejected'].includes(old))return false;
 const restore=action==='computer_restore',exclude=action==='computer_exclude';if((form.get('excluded')==='1')!==restore)return false;
 const next=action==='computer_approve'?'approved':action==='computer_reject'||exclude?'rejected':'pending';
 const aid=crypto.randomUUID(),condition='f.id=? AND f.round_id=? AND f.status=? AND '+(restore?'NOT ('+computerActive+')':computerActive);
 const stmts=[q(db,'INSERT INTO computer_review_admin_audit(id,feedback_id,round_id,action,previous_status,new_status) SELECT ?,f.id,f.round_id,?,?,? FROM computer_review_feedback f WHERE '+condition,aid,action,restore?'test_excluded':old,exclude?'test_excluded':next,id,round,old),q(db,'UPDATE computer_review_feedback SET status=? WHERE id=? AND EXISTS (SELECT 1 FROM computer_review_admin_audit WHERE id=?)',next,id,aid)];
 if(exclude)stmts.push(q(db,'INSERT INTO computer_review_admin_exclusions(feedback_id) SELECT ? WHERE EXISTS (SELECT 1 FROM computer_review_admin_audit WHERE id=?)',id,aid));
 if(restore)stmts.push(q(db,'DELETE FROM computer_review_admin_exclusions WHERE feedback_id=? AND EXISTS (SELECT 1 FROM computer_review_admin_audit WHERE id=?)',id,aid));
 const results=await db.batch(stmts);return results[0].meta?.changes===1;
}

export async function onRequest({request,env}) {
  const url=new URL(request.url);
  if(url.protocol!=='https:'||url.hostname!==HOST||url.port||![ROUTE,ROUTE+'/'].includes(url.pathname))return response('Not found',404);
  const db=env.REVIEW_DB,password=env.REVIEW_ADMIN_PASSWORD;
  if(!db||typeof password!=='string'||password.length<24||password.length>256)return response(page('Unavailable','<section><h1>Administration unavailable</h1><p>Private setup is not complete.</p></section>'),503);
  try {
    if(request.method==='GET'||request.method==='HEAD'){
      const session=await sessionFor(request,db,password);
      const result=session?await (url.searchParams.get('section')==='computers'?computerDashboard(db,url,session,env):dashboard(db,url,session,env)):(url.searchParams.has('export')?response('Authentication required',401):login());
      return request.method==='HEAD'?new Response(null,{status:result.status,headers:result.headers}):result;
    }
    if(request.method!=='POST')return response('Method not allowed',405,{Allow:'GET, HEAD, POST'});
    if(request.headers.get('Origin')!==url.origin)return response('Forbidden',403);
    let form;try{form=await readForm(request);}catch{return response('Invalid request',400);}
    if(form.get('action')==='login')return await loginPost(request,db,password,form);
    const session=await sessionFor(request,db,password);
    if(!session||!equal(form.get('csrf'),session.csrf))return response('Authentication required or invalid request',403);
    if(form.get('action')==='logout'){
      await run(db,'DELETE FROM review_admin_sessions WHERE token_hash=?',session.key);
      return redirect(ROUTE,cookie('',0));
    }
    if(form.get('section')==='computers'){const ok=await computerMutate(db,form);return redirect(computerLink(form.get('round')||'','&notice='+(ok?'saved':'stale')));}
    const ok=await mutate(db,form,password);
    return redirect(roundLink(form.get('round')||ROUND,'&notice='+(ok?'saved':'stale')));
  }catch{
    // Never expose SQL errors, address data, credentials or stack traces.
    return response(page('Unavailable','<section><h1>Administration temporarily unavailable</h1><p>Check the D1 migration, binding and deployment in Cloudflare. No success is assumed.</p></section>'),503);
  }
}
