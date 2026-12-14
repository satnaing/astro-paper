// CREATE: functions/api/review-feedback.js
// Cloudflare Pages Function V1.2 — verified email confirmation + unsubscribe.
// Replace the existing API file; requires the additive email D1 migration before enabling email delivery.
// Bind D1 as REVIEW_DB. Set REVIEW_FEEDBACK_ENABLED=true only after the
// database migration, privacy notice and moderation workflow are ready.
const ROUND = "opening-2026-12-a1-s1";
const MODELS = new Set(["a1", "s1"]);
const COOKIE = "__Secure-onocra-review-participant";
const MAX_BYTES = 8192;
const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-ONOCRA-Review-API": "1.2",
};
function json(body, status = 200, cookie) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, ...(cookie ? { "Set-Cookie": cookie } : {}) },
  });
}
const enabled = env => env.REVIEW_FEEDBACK_ENABLED === "true" && !!env.REVIEW_DB;
const localeOk = locale => locale === "en" || locale === "de";
const fail = (code, status = 400) => json({ok:false,code},status);
function userCookie(request) {
  const match = (request.headers.get("Cookie") || "").split(";").map(v=>v.trim()).find(v=>v.startsWith(COOKIE+"="));
  const value = match?.slice(COOKIE.length+1);
  return value && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value) ? value : undefined;
}
async function hash(value) {
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value)))].map(n=>n.toString(16).padStart(2,"0")).join("");
}
async function safeRead(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("empty");
  const chunks = [];
  let count = 0;
  for (;;) {
    const {done,value} = await reader.read();
    if (done) break;
    count += value.byteLength;
    if (count > MAX_BYTES) { await reader.cancel(); throw new Error("large"); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(count);
  let offset = 0;
  for (const chunk of chunks) {bytes.set(chunk,offset);offset+=chunk.byteLength;}
  return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
}
// V12: explicit, strict versioned assessment parser. Never count free text.
const PREFIX='[ONOCRA statements v1] ';
function assessment(text){
 const [line,...rest]=text.split('\n');
 if(!line.startsWith(PREFIX))return null;
 const answers=line.slice(PREFIX.length).split('; '), seen=new Set();
 for(const entry of answers){const m=/^(Q0[1-9]|Q10)=(Yes|No|Not sure)$/.exec(entry);if(!m||seen.has(m[1]))return null;seen.add(m[1]);}
 return {count:seen.size,freeText:rest.join('\n').trim().length>0};
}
// V12-B: security can be verified independently of moderation. Fail closed if requested but unconfigured.
const challengeRequired=env=>env.REVIEW_TURNSTILE_ENABLED==='true'||env.REVIEW_AUTO_APPROVE_ENABLED==='true';
const challengeConfigured=env=>typeof env.REVIEW_TURNSTILE_SITE_KEY==='string'&&!!env.REVIEW_TURNSTILE_SITE_KEY.trim()&&typeof env.REVIEW_TURNSTILE_SECRET==='string'&&!!env.REVIEW_TURNSTILE_SECRET.trim();
// V12-C1: manual mode remains locked until live ballot and abuse tests pass.
const automatic=env=>false;
async function verifyChallenge(request,env,token){
 if(typeof token!=='string'||!token||token.length>2048)return false;
 try{
 const body=new URLSearchParams({secret:env.REVIEW_TURNSTILE_SECRET,response:token});
 const r=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body,signal:AbortSignal.timeout(8000)});
 const d=await r.json();return r.ok&&d.success===true&&d.hostname===new URL(request.url).hostname&&d.action==='onocra-review';
 }catch{return false;}
}
// V12-C1: fixed-window abuse controls, separate from newsletter quotas.
// HMAC with a domain-separated, daily bucket; never persist raw IP addresses.
const feedbackWindow = 600;
const feedbackLimit = 30;
const feedbackDailyLimit = 150;
async function feedbackQuota(request,env,prior){
 const db=env.REVIEW_DB, now=Math.floor(Date.now()/1000), day=Math.floor(now/86400)*86400;
 const ip=request.headers.get('CF-Connecting-IP');
 if(!ip||ip.length>64||!challengeConfigured(env))return null;
 const network=await signMail(env.REVIEW_TURNSTILE_SECRET,`onocra-feedback-rate:v1:${day}:${ip}`);
 const reserve=async(bucket,start,limit)=>!!(await db.prepare(`INSERT INTO review_feedback_rate_v12(bucket,window_start,attempts) VALUES(?,?,1)
   ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=attempts+1 WHERE attempts<? RETURNING attempts`).bind(bucket,start,limit).first());
 // Expired buckets are removed on subsequent valid requests; no scheduled cleanup claim.
 await db.prepare('DELETE FROM review_feedback_rate_v12 WHERE window_start<?').bind(now-172800).run();
 if(!await reserve('network-day:'+network,day,feedbackDailyLimit))return false;
 if(!await reserve('network-short:'+network,Math.floor(now/feedbackWindow)*feedbackWindow,feedbackLimit))return false;
 if(prior){
   const browser=await signMail(env.REVIEW_TURNSTILE_SECRET,`onocra-feedback-browser:v1:${day}:${prior}`);
   if(!await reserve('browser-short:'+browser,Math.floor(now/feedbackWindow)*feedbackWindow,12))return false;
 }
 return true;
}
async function getReadiness({env}) {
  if (!enabled(env)) return json({ready:false,version:"1.2"},503);
  try {
    await env.REVIEW_DB.prepare("SELECT id, legacy_ballot_exempt FROM review_feedback LIMIT 1").all();
    const voteIndex=await env.REVIEW_DB.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='review_one_browser_vote_per_generation'").first();
    if(!voteIndex) return json({ready:false,version:"1.2",diagnosticVersion:"V12-C4"},503);
    await env.REVIEW_DB.prepare("SELECT email FROM review_subscribers LIMIT 1").all();
    await env.REVIEW_DB.prepare("SELECT feedback_id FROM review_feedback_v12 LIMIT 1").all();
    await env.REVIEW_DB.prepare("SELECT bucket FROM review_feedback_rate_v12 LIMIT 1").all();
    const required=challengeRequired(env),configured=challengeConfigured(env);
    return json({ready:true,version:"1.2",moderationVersion:"V12-A",ballotCompatibilityVersion:"V12-C4",securityVersion:"V12-C1",rateLimitReady:true,challengeRequired:required,challengeConfigured:configured,autoApprove:automatic(env),turnstileSiteKey:required&&configured?env.REVIEW_TURNSTILE_SITE_KEY:null,emailReady:await mailSchemaReady(env)});
  } catch { return json({ready:false,version:"1.2"},503); }
}
// V12-C4: read-only, current-browser diagnostic. No cookie creation or raw identifiers.
async function participantCheck({request,env}) {
  if (!enabled(env)) return fail("unavailable",503);
  const prior=userCookie(request);
  if(!prior)return json({ready:true,diagnosticVersion:"V12-C4",cookiePresent:false,assessmentCount:0,legacyBallotPresent:false,legacyBallotExempt:false,ballotSlotOccupied:false,qualifiedBallotPresent:false,modelAssessments:{a1:false,s1:false}});
  try {
    const participant=await hash(prior);
    const r=await env.REVIEW_DB.prepare(`SELECT
      COUNT(CASE WHEN f.kind='comment' THEN 1 END) AS assessment_count,
      COUNT(CASE WHEN f.kind='poll' AND v.feedback_id IS NULL THEN 1 END) AS legacy_ballots,
      COUNT(CASE WHEN f.kind='poll' AND f.legacy_ballot_exempt=1 THEN 1 END) AS exempt_legacy_ballots,
      COUNT(CASE WHEN f.kind='poll' AND f.legacy_ballot_exempt=0 THEN 1 END) AS occupied_slots,
      COUNT(CASE WHEN f.kind='poll' AND v.assessment_id IS NOT NULL THEN 1 END) AS qualified_ballots,
      COUNT(CASE WHEN f.kind='comment' AND f.choice='a1' AND v.feedback_id IS NOT NULL THEN 1 END) AS a1,
      COUNT(CASE WHEN f.kind='comment' AND f.choice='s1' AND v.feedback_id IS NOT NULL THEN 1 END) AS s1
      FROM review_feedback f LEFT JOIN review_feedback_v12 v ON v.feedback_id=f.id
      WHERE f.round_id=? AND f.participant_hash=?`).bind(ROUND,participant).first();
    return json({ready:true,diagnosticVersion:"V12-C4",cookiePresent:true,assessmentCount:Number(r.assessment_count),legacyBallotPresent:Number(r.legacy_ballots)>0,legacyBallotExempt:Number(r.exempt_legacy_ballots)>0,ballotSlotOccupied:Number(r.occupied_slots)>0,qualifiedBallotPresent:Number(r.qualified_ballots)>0,modelAssessments:{a1:Number(r.a1)>0,s1:Number(r.s1)>0}});
  } catch { return fail("storage-unavailable",503); }
}
async function submitFeedback({request,env}) {
  if (!enabled(env)) return fail("unavailable",503);
  // Require same-origin browser submissions. No cross-origin data collection.
  if (request.headers.get("Origin") !== new URL(request.url).origin) return fail("origin",403);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("Content-Type") || "")) return fail("content-type",415);
  if (Number(request.headers.get("Content-Length")) > MAX_BYTES) return fail("too-large",413);
  let data;
  try { data=await safeRead(request); } catch {return fail("invalid-body");}
  if (!data || typeof data !== "object" || Array.isArray(data) || data.consent !== true || !localeOk(data.locale)) return fail("invalid-consent");
  const db=env.REVIEW_DB;
  try {
    if (data.kind === "subscribe") {
      const email=typeof data.email==="string" ? data.email.trim().toLowerCase() : "";
      if (!email || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("invalid-email");
      return await requestEmail({request,env},email,data.locale);
    }
    if (!["poll","comment"].includes(data.kind) || data.round!==ROUND ||
        !["male","female","prefer-not-to-say"].includes(data.gender) ||
        !["uk","usa","germany","others"].includes(data.residency)) return fail("invalid-fields");
    if (!MODELS.has(data.choice) && !(data.kind==="poll"&&data.choice==="unsure")) return fail("invalid-choice");
    const comment=typeof data.comment==="string"?data.comment.trim():"";
    if(comment.length>700)return fail("invalid-comment");
    const opinion=data.kind==='comment'?assessment(comment):null;
    if(data.kind==='comment'&&(!opinion||opinion.count<5))return fail('minimum-five',422);
    const auto=automatic(env);
    const prior=userCookie(request);
    // Fail closed for contribution submissions; subscriptions are unchanged.
    if(!challengeRequired(env)||!challengeConfigured(env))return fail('challenge-unconfigured',503);
    const quota=await feedbackQuota(request,env,prior);
    if(quota===null)return fail('security-unavailable',503);
    if(!quota)return fail('rate-limited',429);
    if(!await verifyChallenge(request,env,data.challenge))return fail('challenge-required',422);
    const token=prior||crypto.randomUUID(), participant=await hash(token);
    const cookie=prior?undefined:COOKIE+"="+token+"; Path=/api/review-feedback; Max-Age=2592000; HttpOnly; Secure; SameSite=Strict";
    const id=crypto.randomUUID();
    const q=(sql,...args)=>db.prepare(sql).bind(...args);
    let proof=null;
    if(data.kind==='poll'){
      if(!prior)return fail('assessment-required',422);
      if(await q("SELECT 1 FROM review_feedback WHERE round_id=? AND participant_hash=? AND kind='poll' AND legacy_ballot_exempt=0 LIMIT 1",ROUND,participant).first())return fail('already-voted',409);
      proof=await q(`SELECT a.id,a.status FROM review_feedback a JOIN review_feedback_v12 v ON v.feedback_id=a.id
        WHERE a.round_id=? AND a.participant_hash=? AND a.kind='comment' AND a.status IN ('approved','pending')
        AND v.assessment_id IS NULL AND v.answer_count BETWEEN 5 AND 10 AND (a.choice=? OR ?='unsure')
        AND NOT EXISTS(SELECT 1 FROM review_admin_exclusions x WHERE x.feedback_id=a.id)
        ORDER BY (a.status='approved') DESC,a.created_at DESC,a.id DESC LIMIT 1`,ROUND,participant,data.choice,data.choice).first();
      if(!proof)return fail('assessment-required',422);
    }
    const hasText=data.kind==='comment'?opinion.freeText:!!comment;
    const status=auto&&!hasText&&(!proof||proof.status==='approved')?'approved':'pending';
    const reason=status==='approved'?'verified-structured':hasText?'free-text':proof&&proof.status!=='approved'?'assessment-pending':'manual-mode';
    const vals=[id,ROUND,participant,data.kind,data.choice,data.gender,data.residency,comment,data.locale,status];
    // Conditional INSERT + metadata are atomic in D1 batch. Recheck linked opinion inside transaction.
    const fields='id,round_id,participant_hash,kind,choice,gender,residency,comment,locale,status,consent_version';
    let insert;
    if(data.kind==='comment'){
      // V12-C3: one V12 assessment per model; historical comments do not consume this allowance.
      insert=q(`INSERT INTO review_feedback(${fields}) SELECT ?,?,?,?,?,?,?,?,?,?,'v1'
        WHERE NOT EXISTS(SELECT 1 FROM review_feedback f JOIN review_feedback_v12 v ON v.feedback_id=f.id WHERE f.round_id=? AND f.participant_hash=? AND f.kind='comment' AND f.choice=?)`,...vals,ROUND,participant,data.choice);
    }else{
      insert=q(`INSERT OR IGNORE INTO review_feedback(${fields}) SELECT ?,?,?,?,?,?,?,?,?,?,'v1'
        WHERE EXISTS(SELECT 1 FROM review_feedback a JOIN review_feedback_v12 v ON v.feedback_id=a.id WHERE a.id=? AND a.round_id=? AND a.participant_hash=? AND a.kind='comment' AND a.status=? AND (a.choice=? OR ?='unsure') AND v.assessment_id IS NULL AND v.answer_count BETWEEN 5 AND 10 AND NOT EXISTS(SELECT 1 FROM review_admin_exclusions x WHERE x.feedback_id=a.id))
        AND NOT EXISTS(SELECT 1 FROM review_feedback f WHERE f.round_id=? AND f.participant_hash=? AND f.kind='poll' AND f.legacy_ballot_exempt=0)`,...vals,proof.id,ROUND,participant,proof.status,data.choice,data.choice,ROUND,participant);
    }
    const metadata=q(`INSERT INTO review_feedback_v12(feedback_id,answer_count,assessment_id,initial_decision,reason) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM review_feedback WHERE id=?)`,id,opinion?.count||0,proof?.id||null,status,reason,id);
    const result=await db.batch([insert,metadata]);
    if(result.some(r=>r.success!==true))throw Error('batch');
    if(result[0].meta?.changes!==1||result[1].meta?.changes!==1)return json({ok:false,code:data.kind==='comment'?'assessment-already-saved':'ballot-not-saved'},409,cookie);
    return json({ok:true,status,id},201,cookie);
  } catch {
    // Do not leak raw database errors or submitted data.
    return fail("storage-unavailable",503);
  }
}


// A single method-agnostic Pages Function export makes HTTP dispatch explicit.
// Do not export separate onRequestGet/onRequestPost handlers alongside this.
export async function onRequest(context) {
  const method=context.request.method.toUpperCase(), url=new URL(context.request.url);
  if((method==="GET"||method==="HEAD")&&url.searchParams.has("subscription"))return subscriptionAction(context);
  if(method==="POST"&&/^application\/x-www-form-urlencoded(?:;|$)/i.test(context.request.headers.get("Content-Type")||""))return subscriptionAction(context);
  switch (context.request.method.toUpperCase()) {
    case "GET": return url.searchParams.get("participant-check")==="1" ? participantCheck(context) : getReadiness(context);
    case "POST": return submitFeedback(context);
    case "HEAD": {
      const result = await getReadiness(context);
      return new Response(null, { status: result.status, headers: result.headers });
    }
    default:
      return new Response(JSON.stringify({ok:false,code:"method-not-allowed"}), {
        status: 405,
        headers: {...headers, "Allow":"GET, HEAD, POST"},
      });
  }
}

// Email confirmation V1.0. Outbound only on explicit new/resubmitted consent.
// No marketing sends, bulk jobs, subscriber exports, or inferred opt-ins.
const MAIL_ORIGIN = "https://onocra.com";
const MAIL_PATH = "/api/review-feedback";
const MAIL_FROM = "ONOCRA.TECH <reviews@updates.onocra.com>";
const EMAIL_ENABLED = env => env.REVIEW_EMAIL_ENABLED === "true";
const emailConfigured = env => EMAIL_ENABLED(env) &&
  typeof env.REVIEW_EMAIL_API_KEY === "string" && env.REVIEW_EMAIL_API_KEY.length > 15 &&
  typeof env.REVIEW_EMAIL_TOKEN_SECRET === "string" && env.REVIEW_EMAIL_TOKEN_SECRET.length >= 32;
const timeNow = () => Math.floor(Date.now()/1000);
const randomToken = () => Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
const mailQ = (db,sql,...params) => db.prepare(sql).bind(...params);
const excluded = "NOT EXISTS (SELECT 1 FROM review_admin_subscriber_exclusions x WHERE x.email=s.email)";
const hmacKey = secret => crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);
async function signMail(secret,value) {
  const key=await hmacKey(secret);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,"0")).join("");
}
async function verifyMail(secret,value,signature) {
  if(!/^[a-f0-9]{64}$/.test(signature))return false;
  const key=await hmacKey(secret);
  return crypto.subtle.verify("HMAC",key,Uint8Array.from(signature.match(/../g),v=>parseInt(v,16)),new TextEncoder().encode(value));
}
function mailLink(action,token,locale) {
  const url=new URL(MAIL_PATH,MAIL_ORIGIN);
  url.searchParams.set("subscription",action);url.searchParams.set("token",token);url.searchParams.set("lang",locale);
  return url.toString();
}
async function mailSchemaReady(env) {
  if(!emailConfigured(env))return false;
  try {
    await env.REVIEW_DB.prepare("SELECT email,confirm_hash,unsubscribe_id FROM review_subscription_delivery LIMIT 1").all();
    await env.REVIEW_DB.prepare("SELECT bucket FROM review_subscription_rate LIMIT 1").all();
    await env.REVIEW_DB.prepare("SELECT email FROM review_admin_subscriber_exclusions LIMIT 1").all();
    return true;
  }catch{return false;}
}
async function reserveQuota(db,bucket,window,limit) {
  return !!(await mailQ(db,"INSERT INTO review_subscription_rate(bucket,window_start,attempts) VALUES(?,?,1) ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=attempts+1 WHERE attempts<? RETURNING attempts",bucket,window,limit).first());
}
// V13-F1A: approved branded footer artwork; live bilingual links; no scripts.
// Links retain the existing GET landing page / deliberate POST confirmation flow.
function brandedConfirmationEmail(locale, confirmUrl, cancelUrl) {
  const de = locale === "de";
  const copy = de ? {
    kicker:"ABONNEMENT · E-MAIL-BESTÄTIGUNG", title:"Willkommen bei ONOCRA.TECH",
    lead:"Nützliche Technik, ohne Ablenkung.",
    body:"Sie haben Updates zu unabhängigen Reviews und praktischer Technikhilfe angefragt. Bestätigen Sie bitte Ihre E-Mail-Adresse, damit wir Ihnen diese Updates senden dürfen.",
    button:"E-Mail-Adresse bestätigen", instruction:"Öffnen Sie die Bestätigungsseite und klicken Sie dort auf die Bestätigungsschaltfläche. Der Link ist 24 Stunden gültig.",
    note:"Ohne Ihre ausdrückliche Bestätigung erhalten Sie keine Updates.",
    fallback:"Falls die Schaltfläche nicht funktioniert, kopieren Sie diesen Link in Ihren Browser:",
    ignore:"Falls Sie diese Anfrage nicht gestellt haben, können Sie diese Nachricht ignorieren oder die Anfrage stornieren.",
    cancel:"Anfrage stornieren / Abonnement beenden", privacy:"Datenschutz", home:"ONOCRA.TECH besuchen",
    audience:"Praktische Technikhilfe für jedes Zuhause."
  } : {
    kicker:"SUBSCRIPTION · EMAIL CONFIRMATION", title:"Welcome to ONOCRA.TECH",
    lead:"Useful technology, without the noise.",
    body:"You requested updates on independent reviews and practical technology guidance. Please confirm your email address so we can send you these updates.",
    button:"Confirm my email address", instruction:"Open the confirmation page and click its confirmation button. This link expires in 24 hours.",
    note:"You will not receive updates unless you deliberately confirm your subscription.",
    fallback:"If the button does not work, copy this link into your browser:",
    ignore:"If you did not request this, you can ignore this message or cancel the request.",
    cancel:"Cancel request / unsubscribe", privacy:"Privacy information", home:"Visit ONOCRA.TECH",
    audience:"Practical technology help for every home."
  };
  const esc = mailEsc;
  const home = MAIL_ORIGIN + "/?lang=" + (de ? "de" : "en");
  const privacy = MAIL_ORIGIN + (de ? "/de" : "") + "/policies/#privacy";
  return `<!doctype html><html lang="${de ? "de" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(copy.kicker)}</title></head>
<body style="margin:0;padding:0;background:#f0eee5;color:#203a30;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f0eee5" style="background:#f0eee5;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#fffdf5" style="max-width:600px;background:#fffdf5;border:1px solid #d5ccb5;border-collapse:separate;">
<tr><td bgcolor="#173b2e" style="padding:27px 26px 24px;background:#173b2e;border-bottom:3px solid #b89a57;color:#fff8e8;">
<p style="margin:0;font-family:Georgia,serif;font-size:34px;line-height:1.1;font-weight:bold;letter-spacing:1px;color:#f5e5b9;">ONOCRA.<sup style="font-size:14px;letter-spacing:0;vertical-align:super;">TECH</sup></p>
<p style="margin:10px 0 0;color:#fff8e8;font-size:14px;line-height:1.5;">TechnoNavigation Made Easy</p></td></tr>
<tr><td style="padding:28px 26px 12px;color:#203a30;">
<p style="margin:0 0 11px;font-size:11px;font-weight:bold;letter-spacing:1px;line-height:1.5;color:#805d1d;">${esc(copy.kicker)}</p>
<h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;line-height:1.25;color:#173b2e;">${esc(copy.title)}</h1>
<p style="font-size:17px;font-weight:bold;margin:0 0 13px;line-height:1.5;color:#173b2e;">${esc(copy.lead)}</p>
<p style="margin:0 0 20px;font-size:16px;line-height:1.6;color:#203a30;">${esc(copy.body)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#174f3c" style="background:#174f3c;border:1px solid #174f3c;border-radius:7px;"><a href="${esc(confirmUrl)}" style="display:inline-block;padding:14px 20px;color:#ffffff;font-size:16px;font-weight:bold;line-height:1.4;text-decoration:none;">${esc(copy.button)}</a></td></tr></table>
<p style="margin:15px 0 14px;font-size:14px;line-height:1.6;color:#344e42;">${esc(copy.instruction)}</p>
<p style="margin:0 0 18px;border-left:3px solid #b89a57;padding:12px;background:#f1ecdf;font-size:14px;line-height:1.6;color:#203a30;">${esc(copy.note)}</p>
<p style="margin:0 0 6px;font-size:13px;line-height:1.5;color:#344e42;">${esc(copy.fallback)}</p>
<p style="margin:0 0 16px;font-size:12px;line-height:1.5;overflow-wrap:anywhere;word-break:break-all;"><a href="${esc(confirmUrl)}" style="color:#174f3c;text-decoration:underline;word-break:break-all;">${esc(confirmUrl)}</a></p>
<p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#344e42;">${esc(copy.ignore)} <a href="${esc(cancelUrl)}" style="color:#174f3c;text-decoration:underline;">${esc(copy.cancel)}</a></p>
</td></tr><tr><td align="center" bgcolor="#032818" style="padding:0;background:#032818;border-top:3px solid #cba657;border-bottom:3px solid #cba657;color:#fff8e8;text-align:center;">
<img src="${MAIL_ORIGIN}/email/onocra-email-footer-brand.png" width="598" height="110" alt="O. — ONOCRA.TECH" style="display:block;width:100%;max-width:598px;height:auto;border:0;background:#032818;color:#f5e5b9;font-family:Georgia,serif;font-size:26px;line-height:110px;text-align:center;" />
<p style="margin:0;padding:10px 18px 15px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:16px;letter-spacing:.5px;line-height:1.5;color:#fff8e8;">${esc(copy.audience)}</p>
<p style="margin:0;padding:0 18px 22px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.8;color:#fff8e8;"><a href="${esc(home)}" style="color:#fff8e8;text-decoration:underline;text-decoration-color:#cba657;">${esc(copy.home)}</a> &nbsp;<span style="color:#cba657;">|</span>&nbsp; <a href="${esc(privacy)}" style="color:#fff8e8;text-decoration:underline;text-decoration-color:#cba657;">${esc(copy.privacy)}</a></p></td></tr>
</table></td></tr></table></body></html>`;
}

// V13-F3: one welcome-email attempt per successful, deliberate confirmation.
// No bulk sends, no retries, no historical backfill. Failure never reverses consent.
function welcomeEmail(locale, cancelUrl) {
  const de=locale==='de';
  const c=de?{
    subject:'Willkommen bei ONOCRA.TECH – Ihr Abonnement ist bestätigt',
    kicker:'ABONNEMENT · WILLKOMMEN',title:'Herzlich willkommen!',
    lead:'Nützliche Technik, ohne Ablenkung.',
    body:'Vielen Dank! Ihre E-Mail-Adresse ist bestätigt. Sie sind jetzt für ONOCRA.TECH-Updates angemeldet.',
    intro:'Was Sie von uns erwarten können:',
    items:['Unabhängige Smartphone- und Tablet-Reviews und Vergleiche.','Praktische Hilfe bei Technikfragen, digitaler Sicherheit und Medienerziehung.','Ausgewählte Neuigkeiten und Hinweise auf unsere Ratgeber.'],
    visit:'ONOCRA.TECH entdecken',home:'ONOCRA.TECH besuchen',privacy:'Datenschutzinformationen',
    note:'Sie erhalten Updates entsprechend Ihrer Einwilligung. Sie können sich jederzeit abmelden.',cancel:'Abonnement beenden',
    audience:'Praktische Technikhilfe für jedes Zuhause.'
  }:{
    subject:'Welcome to ONOCRA.TECH – your subscription is confirmed',
    kicker:'SUBSCRIPTION · WELCOME',title:'Welcome to ONOCRA.TECH',
    lead:'Useful technology, without the noise.',
    body:'Thank you! Your email address is confirmed. You are now subscribed to ONOCRA.TECH updates.',
    intro:'What you can expect from us:',
    items:['Independent smartphone and tablet reviews and comparisons.','Practical technology help, digital security and digital parenting guidance.','Selected news and updates from our guides.'],
    visit:'Explore ONOCRA.TECH',home:'Visit ONOCRA.TECH',privacy:'Privacy information',
    note:'You receive updates in accordance with your consent. You can unsubscribe at any time.',cancel:'Unsubscribe',
    audience:'Practical technology help for every home.'
  };
  const home=MAIL_ORIGIN+'/?lang='+(de?'de':'en');
  const privacy=MAIL_ORIGIN+(de?'/de':'')+'/policies/#privacy';
  const e=mailEsc;
  const text=[c.title,c.lead,c.body,c.intro,...c.items.map(x=>'- '+x),c.visit+': '+home,c.note,c.cancel+': '+cancelUrl,c.privacy+': '+privacy,'ONOCRA.TECH',c.audience].join('\n\n');
  const html=`<!doctype html><html lang="${de?'de':'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${e(c.subject)}</title></head><body style="margin:0;padding:0;background:#f0eee5;color:#203a30;font-family:Arial,Helvetica,sans-serif;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f0eee5"><tr><td align="center" style="padding:24px 12px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#fffdf5" style="max-width:600px;background:#fffdf5;border:1px solid #d5ccb5;border-collapse:separate;">
<tr><td bgcolor="#173b2e" style="padding:27px 26px 24px;background:#173b2e;border-bottom:3px solid #b89a57;color:#fff8e8;"><p style="margin:0;font-family:Georgia,serif;font-size:34px;line-height:1.1;font-weight:bold;letter-spacing:1px;color:#f5e5b9;">ONOCRA<span style="color:#dcb75e;">.</span><sup style="font-size:14px;letter-spacing:0;vertical-align:super;">TECH</sup></p><p style="margin:10px 0 0;color:#fff8e8;font-size:14px;line-height:1.5;">TechnoNavigation Made Easy</p></td></tr>
<tr><td style="padding:28px 26px 20px;color:#203a30;"><p style="margin:0 0 11px;font-size:11px;font-weight:bold;letter-spacing:1px;line-height:1.5;color:#805d1d;">${e(c.kicker)}</p><h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;line-height:1.25;color:#173b2e;">${e(c.title)}</h1><p style="font-size:17px;font-weight:bold;margin:0 0 13px;line-height:1.5;color:#173b2e;">${e(c.lead)}</p><p style="margin:0 0 20px;font-size:16px;line-height:1.6;">${e(c.body)}</p><p style="font-weight:bold;margin:0 0 8px;">${e(c.intro)}</p><ul style="margin:0 0 22px;padding-left:22px;font-size:16px;line-height:1.6;">${c.items.map(x=>`<li style="margin-bottom:8px;">${e(x)}</li>`).join('')}</ul>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#174f3c" style="background:#174f3c;border-radius:7px;"><a href="${e(home)}" style="display:inline-block;padding:14px 20px;color:#ffffff;font-size:16px;font-weight:bold;line-height:1.4;text-decoration:none;">${e(c.visit)}</a></td></tr></table><p style="margin:20px 0 0;border-left:3px solid #b89a57;padding:12px;background:#f1ecdf;font-size:14px;line-height:1.6;">${e(c.note)} <a href="${e(cancelUrl)}" style="color:#174f3c;text-decoration:underline;">${e(c.cancel)}</a></p></td></tr>
<tr><td align="center" bgcolor="#032818" style="padding:0;background:#032818;border-top:3px solid #cba657;border-bottom:3px solid #cba657;color:#fff8e8;text-align:center;"><img src="${MAIL_ORIGIN}/email/onocra-email-footer-brand.png" width="598" height="110" alt="O. — ONOCRA.TECH" style="display:block;width:100%;max-width:598px;height:auto;border:0;background:#032818;color:#f5e5b9;font-family:Georgia,serif;font-size:26px;line-height:110px;text-align:center;"><p style="margin:0;padding:10px 18px 15px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:16px;letter-spacing:.5px;line-height:1.5;color:#fff8e8;">${e(c.audience)}</p><p style="margin:0;padding:0 18px 22px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.8;color:#fff8e8;"><a href="${e(home)}" style="color:#fff8e8;text-decoration:underline;">${e(c.home)}</a> &nbsp;<span style="color:#cba657;">|</span>&nbsp; <a href="${e(privacy)}" style="color:#fff8e8;text-decoration:underline;">${e(c.privacy)}</a></p></td></tr></table></td></tr></table></body></html>`;
  return {subject:c.subject,text,html};
}
async function sendWelcomeAfterConfirmation(env, candidate, confirmedAt, confirmHash) {
  if(!candidate || !emailConfigured(env))return;
  try {
    // Use the locale selected during signup, not a user-edited confirmation URL.
    const row=await mailQ(env.REVIEW_DB,`SELECT s.email,s.locale,d.unsubscribe_id FROM review_subscribers s JOIN review_subscription_delivery d ON s.email=d.email WHERE s.email=? AND d.unsubscribe_id=? AND d.confirmed_at=? AND s.status='confirmed' AND d.delivery_state='confirmed' AND s.consent_version='v2-email-double-opt-in' AND ${excluded}`,candidate.email,candidate.unsubscribe_id,confirmedAt).first();
    if(!row || !localeOk(row.locale))return;
    const cancelUrl=mailLink('unsubscribe',row.unsubscribe_id+'.'+await signMail(env.REVIEW_EMAIL_TOKEN_SECRET,'unsubscribe:'+row.unsubscribe_id),row.locale);
    const content=welcomeEmail(row.locale,cancelUrl);
    const sent=await fetch('https://api.resend.com/emails',{
      method:'POST',headers:{'Authorization':'Bearer '+env.REVIEW_EMAIL_API_KEY,'Content-Type':'application/json','Idempotency-Key':'onocra-welcome-'+confirmHash},
      body:JSON.stringify({from:MAIL_FROM,to:[row.email],...content}),signal:AbortSignal.timeout(10000)
    });
    // eslint-disable-next-line no-console -- Preserve non-sensitive welcome-email operational diagnostics.
    if(!sent.ok)console.warn('V13-F3 welcome provider rejected request');
    await sent.body?.cancel().catch(()=>{});
  // eslint-disable-next-line no-console -- Preserve non-sensitive welcome-email operational diagnostics.
  } catch {console.warn('V13-F3 welcome delivery uncertain');}
}

async function requestEmail({request,env},email,locale) {
  const db=env.REVIEW_DB;
  if(!EMAIL_ENABLED(env)){
    await mailQ(db,"INSERT OR IGNORE INTO review_subscribers(email,locale,status,consent_version) VALUES(?,?,'pending_confirmation','v1')",email,locale).run();
    return json({ok:true,status:"pending_confirmation",emailDelivery:"disabled"},201);
  }
  if(!emailConfigured(env))return fail("subscription-unavailable",503);
  // No corresponding message is sent and no old pending request is processed in bulk.
  // Same response for duplicates, rate-limited requests, excluded QA and accepted requests.
  const neutral=()=>json({ok:true,status:"pending_confirmation",emailDelivery:"available"},201);
  if(new URL(request.url).origin!==MAIL_ORIGIN)return fail("subscription-unavailable",503);
  const now=timeNow();
  if(await mailQ(db,"SELECT 1 AS excluded FROM review_admin_subscriber_exclusions WHERE email=?",email).first())return neutral();
  const existing=await mailQ(db,"SELECT s.status,d.last_attempt_at FROM review_subscribers s LEFT JOIN review_subscription_delivery d ON s.email=d.email WHERE s.email=? AND "+excluded,email).first();
  if(existing?.status==="confirmed"||(existing?.last_attempt_at!=null&&existing.last_attempt_at>now-900))return neutral();
  // Do not store raw IPs. Rate counters are limited and expire logically per window.
  const rawIp=request.headers.get("CF-Connecting-IP")||"unknown";
  const source=await signMail(env.REVIEW_EMAIL_TOKEN_SECRET,"rate:"+rawIp);
  if(!await reserveQuota(db,"ip:"+source,Math.floor(now/3600)*3600,5))return neutral();
  if(!await reserveQuota(db,"global",Math.floor(now/86400)*86400,80))return neutral();
  await mailQ(db,"DELETE FROM review_subscription_rate WHERE window_start<?",now-172800).run();
  const token=randomToken(),confirmHash=await hash(token),unsubId=crypto.randomUUID();
  // Claim a request atomically. 15-minute address cooldown; pending only,
  // including a fresh explicit request after an earlier unsubscribe.
  const claim=await db.batch([
    mailQ(db,"INSERT OR IGNORE INTO review_subscribers(email,locale,status,consent_version) VALUES(?,?,'pending_confirmation','v1')",email,locale),
    mailQ(db,`INSERT INTO review_subscription_delivery(email,confirm_hash,confirm_expires,unsubscribe_id,requested_at,last_attempt_at,accepted_at,delivery_state)
      SELECT s.email,?,?,?,?,?,NULL,'queued' FROM review_subscribers s WHERE s.email=? AND s.status!='confirmed' AND ${excluded}
      ON CONFLICT(email) DO UPDATE SET confirm_hash=excluded.confirm_hash,confirm_expires=excluded.confirm_expires,
      unsubscribe_id=CASE WHEN (SELECT status FROM review_subscribers WHERE email=excluded.email)='unsubscribed' THEN excluded.unsubscribe_id ELSE review_subscription_delivery.unsubscribe_id END,
      requested_at=excluded.requested_at,last_attempt_at=excluded.last_attempt_at,accepted_at=NULL,confirmed_at=NULL,unsubscribed_at=NULL,delivery_state='queued'
      WHERE review_subscription_delivery.last_attempt_at<=?`,confirmHash,now+86400,unsubId,now,now,email,now-900),
    mailQ(db,"UPDATE review_subscribers SET status='pending_confirmation',locale=?,consent_version='v2-email-double-opt-in' WHERE email=? AND EXISTS (SELECT 1 FROM review_subscription_delivery d WHERE d.email=review_subscribers.email AND d.confirm_hash=?)",locale,email,confirmHash)
  ]);
  if(claim[1].meta?.changes!==1)return neutral();
  // Recheck current status and exclusions immediately before starting delivery.
  const link=await mailQ(db,"SELECT d.unsubscribe_id FROM review_subscription_delivery d JOIN review_subscribers s ON s.email=d.email WHERE d.email=? AND d.confirm_hash=? AND s.status='pending_confirmation' AND "+excluded,email,confirmHash).first();
  if(!link)return neutral();
  const unsubToken=link.unsubscribe_id+"."+await signMail(env.REVIEW_EMAIL_TOKEN_SECRET,"unsubscribe:"+link.unsubscribe_id);
  const confirmUrl=mailLink("confirm",token,locale), cancelUrl=mailLink("unsubscribe",unsubToken,locale);
  const subject=locale==="de"?"Bitte bestätigen Sie Ihre ONOCRA.TECH-Updates":"Please confirm your ONOCRA.TECH updates";
  const message=locale==="de"?
    "Sie haben ONOCRA.TECH-Updates angefragt. Bitte bestätigen Sie Ihre E-Mail-Adresse über den folgenden Link und die Schaltfläche auf der Seite. Der Link ist 24 Stunden gültig.\n\n"+confirmUrl+"\n\nOhne Bestätigung erhalten Sie keine Updates. Wenn Sie diese Anfrage nicht gestellt haben, können Sie sie ignorieren oder hier stornieren:\n"+cancelUrl+"\n\nONOCRA.TECH":
    "You requested ONOCRA.TECH review and practical technology updates. Please open the link below and click Confirm subscription on the page. This link expires in 24 hours.\n\n"+confirmUrl+"\n\nYou will not receive updates unless you confirm. If you did not request this, ignore this email or cancel the request here:\n"+cancelUrl+"\n\nONOCRA.TECH";
  let accepted=false;
  try {
    const sent=await fetch("https://api.resend.com/emails",{
      method:"POST",headers:{"Authorization":"Bearer "+env.REVIEW_EMAIL_API_KEY,"Content-Type":"application/json","Idempotency-Key":"onocra-confirm-"+confirmHash},
      body:JSON.stringify({from:MAIL_FROM,to:[email],subject,text:message,html:brandedConfirmationEmail(locale,confirmUrl,cancelUrl)}),
      signal:AbortSignal.timeout(10000)
    });
    accepted=sent.ok;
    await sent.body?.cancel().catch(()=>{});
  }catch{}
  // "Accepted" means provider accepted the request, not inbox delivery.
  // A failed/uncertain delivery never activates the subscriber.
  await mailQ(db,"UPDATE review_subscription_delivery SET delivery_state=?,accepted_at=? WHERE email=? AND confirm_hash=? AND delivery_state='queued'",accepted?"accepted":"failed",accepted?timeNow():null,email,confirmHash).run();
  return neutral();
}

const mailEsc = v=>String(v??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const mailHeaders={
  "Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, private, max-age=0",
  "Content-Security-Policy":"default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "Referrer-Policy":"same-origin","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","X-Robots-Tag":"noindex, nofollow, noarchive"
};
// V13-F2 — branded subscription landing pages; presentation only.
function mailPage(locale,title,message,action="",token="",status=200){
  const de=locale==="de", button=action==="confirm"?(de?"Abonnement bestätigen":"Confirm subscription"):(de?"Abonnement beenden":"Cancel / unsubscribe");
  const home=MAIL_ORIGIN+"/?lang="+(de?"de":"en");
  const privacy=MAIL_ORIGIN+(de?"/de":"")+"/policies/#privacy";
  const form=action?`<form method="post" action="${MAIL_PATH}"><input type="hidden" name="subscription" value="${mailEsc(action)}"><input type="hidden" name="token" value="${mailEsc(token)}"><input type="hidden" name="lang" value="${locale}"><button type="submit" class="primary">${button}</button></form><p class="note">${action==="confirm"?(de?"Erst durch Ihre Bestätigung wird das Abonnement aktiviert.":"Your subscription is activated only when you deliberately confirm."):(de?"Klicken Sie auf die Schaltfläche, um Ihre Anfrage oder Ihr Abonnement zu beenden.":"Select the button to cancel your request or subscription.")}</p>`:'';
  return new Response(`<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${mailEsc(title)} | ONOCRA.TECH</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f0e6;color:#20362c;font:16px/1.6 Arial,Helvetica,sans-serif}main{width:min(640px,calc(100% - 28px));margin:clamp(18px,6vh,60px) auto;border:1px solid #d5c9ab;border-radius:14px;overflow:hidden;background:#fffdf5;box-shadow:0 8px 30px #18392b15}header{padding:24px 30px;background:#173b2e;color:#f9f3e3;border-bottom:3px solid #b89a57}.wordmark{font:700 clamp(25px,6vw,38px)/1.15 Georgia,serif;white-space:nowrap;letter-spacing:.01em}.dot{color:#e3bd65}.wordmark sup{font-size:.44em;vertical-align:super;letter-spacing:.02em}header p{margin:7px 0 0;font-size:13px}.content{padding:30px}.kicker{color:#80601d;font-size:11px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;margin:0 0 10px}h1{font:700 clamp(26px,5vw,34px)/1.2 Georgia,serif;color:#173b2e;margin:0 0 15px;overflow-wrap:anywhere}.content p{margin:0 0 18px}.primary{display:inline-block;max-width:100%;border:1px solid #194c3a;border-radius:8px;padding:12px 18px;background:#194c3a;color:#fff;font:700 16px/1.4 Arial,sans-serif;text-decoration:none;cursor:pointer}.note{font-size:14px;border-left:3px solid #b89a57;padding:10px 12px;background:#f0ebdc;margin-top:18px!important}.return{display:inline-block;color:#194c3a;font-weight:700;margin-top:6px}footer{background:#032818;color:#f8f2e2;text-align:center;border-top:2px solid #c5a35c;border-bottom:3px solid #c5a35c;padding:18px 20px 24px}footer img{display:block;width:100%;max-width:490px;height:auto;margin:0 auto 8px;color:#f8f2e2;font:700 24px Georgia,serif}footer p{font:italic 16px/1.5 Georgia,serif;margin:8px 0 16px}footer nav{display:flex;justify-content:center;gap:12px 18px;flex-wrap:wrap}footer a{color:#f8f2e2;text-decoration-color:#dbb969;text-underline-offset:4px;font:15px/1.5 Georgia,serif}footer .sep{color:#dbb969}a:focus-visible,button:focus-visible{outline:3px solid #b38c43;outline-offset:4px}@media(max-width:440px){header,.content{padding:20px}footer{padding:15px 12px}.primary{width:100%;text-align:center}}
</style></head><body><main>
<header><div class="wordmark">ONOCRA<span class="dot">.</span><sup>TECH</sup></div><p>TechnoNavigation Made Easy</p></header>
<section class="content" aria-labelledby="mail-title"><p class="kicker">${de?"Abonnement · E-Mail-Updates":"Subscription · Email updates"}</p><h1 id="mail-title">${mailEsc(title)}</h1><p>${mailEsc(message)}</p>${form}
<a class="${action?'return':'primary'}" rel="noreferrer" href="${home}">${de?"Zurück zur ONOCRA-Startseite":"Return to ONOCRA homepage"} &rarr;</a></section>
<footer><img src="/email/onocra-email-footer-brand.png" width="1200" height="220" alt="O. — ONOCRA.TECH" referrerpolicy="no-referrer"><p>${de?"Praktische Technikhilfe für jedes Zuhause.":"Practical technology help for every home."}</p><nav aria-label="${de?"Weitere Informationen":"More information"}"><a rel="noreferrer" href="${home}">${de?"ONOCRA.TECH besuchen":"Visit ONOCRA.TECH"}</a><span class="sep" aria-hidden="true">|</span><a rel="noreferrer" href="${privacy}">${de?"Datenschutzinformationen":"Privacy information"}</a></nav></footer>
</main></body></html>`,{status,headers:mailHeaders});
}
const validMailToken=(action,token)=>action==="confirm"?/^[a-f0-9]{64}$/.test(token):action==="unsubscribe"?/^[a-f0-9-]{36}\.[a-f0-9]{64}$/.test(token):false;
async function mailForm(request) {
  const reader=request.body?.getReader();if(!reader)throw Error("body");
  const decoder=new TextDecoder("utf-8",{fatal:true});let data="",count=0;
  for(;;){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>4096){await reader.cancel();throw Error("size");}data+=decoder.decode(value,{stream:true});}data+=decoder.decode();
  return new URLSearchParams(data);
}
async function subscriptionAction({request,env}) {
  const url=new URL(request.url);
  if(url.origin!==MAIL_ORIGIN||!env.REVIEW_DB)return new Response("Not available",{status:404,headers:mailHeaders});
  const db=env.REVIEW_DB;
  let params;
  if(request.method==="GET"||request.method==="HEAD")params=url.searchParams;
  else{
    if(request.headers.get("Origin")!==MAIL_ORIGIN)return new Response("Forbidden",{status:403,headers:mailHeaders});
    try{params=await mailForm(request);}catch{return new Response("Invalid request",{status:400,headers:mailHeaders});}
  }
  const action=params.get("subscription")||"",token=params.get("token")||"",locale=params.get("lang")==="de"?"de":"en",de=locale==="de";
  const invalid=()=>mailPage(locale,de?"Link nicht gültig":"Link unavailable",de?"Der Link ist abgelaufen, bereits verwendet oder ungültig. Bitte senden Sie bei Bedarf eine neue Anfrage.":"This link is expired, already used or invalid. Submit a fresh request if needed.","","",400);
  if(!validMailToken(action,token))return invalid();
  // GET/HEAD never changes subscription state. This avoids scanner activation.
  if(request.method==="GET"||request.method==="HEAD"){
    const res=mailPage(locale,action==="confirm"?(de?"E-Mail bestätigen":"Confirm your email"):(de?"Updates abbestellen":"Cancel ONOCRA updates"),action==="confirm"?(de?"Bestätigen Sie Ihre Anfrage für ONOCRA.TECH-Updates.":"Confirm that you requested ONOCRA.TECH email updates."):(de?"Beenden Sie Ihre Anfrage oder Ihr Abonnement.":"Cancel your pending request or unsubscribe from ONOCRA.TECH updates."),action,token);
    return request.method==="HEAD"?new Response(null,{status:res.status,headers:res.headers}):res;
  }
  const now=timeNow();
  try{
    if(action==="confirm"){
      const h=await hash(token);
      // Candidate lookup is optional; failure must not prevent confirmation.
      let welcomeCandidate=null;
      if(emailConfigured(env))try{
        welcomeCandidate=await mailQ(db,`SELECT s.email,d.unsubscribe_id FROM review_subscribers s JOIN review_subscription_delivery d ON s.email=d.email WHERE d.confirm_hash=? AND d.confirm_expires>? AND s.status='pending_confirmation' AND s.consent_version='v2-email-double-opt-in' AND ${excluded}`,h,now).first();
      // eslint-disable-next-line no-console -- Preserve non-sensitive welcome-email operational diagnostics.
      }catch{console.warn('V13-F3 welcome lookup unavailable');}
      const result=await db.batch([
        mailQ(db,"UPDATE review_subscribers AS s SET status='confirmed' WHERE status='pending_confirmation' AND "+excluded+" AND EXISTS(SELECT 1 FROM review_subscription_delivery d WHERE d.email=s.email AND d.confirm_hash=? AND d.confirm_expires>?)",h,now),
        mailQ(db,"UPDATE review_subscription_delivery SET confirmed_at=?,confirm_hash=NULL,confirm_expires=0,delivery_state='confirmed' WHERE confirm_hash=? AND confirm_expires>? AND EXISTS(SELECT 1 FROM review_subscribers s WHERE s.email=review_subscription_delivery.email AND s.status='confirmed' AND "+excluded+")",now,h,now)
      ]);
      if(result[0].meta?.changes!==1)return invalid();
      // The atomic state transition is the one-time gate. Replays cannot send.
      if(result[1].meta?.changes===1)await sendWelcomeAfterConfirmation(env,welcomeCandidate,now,h);
      return mailPage(locale,de?"Abonnement bestätigt":"Subscription confirmed",de?"Danke. Sie haben Ihre E-Mail-Adresse bestätigt.":"Thank you. Your email address has been confirmed.");
    }
    const [id,sig]=token.split(".");
    if(typeof env.REVIEW_EMAIL_TOKEN_SECRET!=="string"||env.REVIEW_EMAIL_TOKEN_SECRET.length<32||!await verifyMail(env.REVIEW_EMAIL_TOKEN_SECRET,"unsubscribe:"+id,sig))return invalid();
    // Unsubscribe remains available even if email sending is turned off.
    const row=await mailQ(db,"SELECT email FROM review_subscription_delivery WHERE unsubscribe_id=?",id).first();
    if(!row)return invalid();
    const cancelled=await db.batch([
      mailQ(db,"UPDATE review_subscribers SET status='unsubscribed' WHERE email=? AND EXISTS(SELECT 1 FROM review_subscription_delivery WHERE email=? AND unsubscribe_id=?)",row.email,row.email,id),
      mailQ(db,"UPDATE review_subscription_delivery SET unsubscribed_at=COALESCE(unsubscribed_at,?),confirm_hash=NULL,confirm_expires=0,delivery_state='unsubscribed' WHERE email=? AND unsubscribe_id=?",now,row.email,id)
    ]);
    if(cancelled[0].meta?.changes!==1)return invalid();
    return mailPage(locale,de?"Abonnement beendet":"Unsubscribed",de?"Ihre Anfrage oder Ihr Abonnement wurde beendet.":"Your request or subscription has been cancelled.");
  }catch{return mailPage(locale,de?"Vorübergehend nicht verfügbar":"Temporarily unavailable",de?"Bitte versuchen Sie es später erneut.":"Please try again later.","","",503);}
}
