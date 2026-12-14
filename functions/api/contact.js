// V13-F4: bilingual branded contact mail and bounded transactional acknowledgements.
// Main messages retain fixed staff recipients. Acknowledgements contain no visitor-supplied content.
const ORIGIN='https://onocra.com';
const ROUTES={general:'enquiries@onocra.com',editorial:'editorial@onocra.com',partnerships:'partnerships@onocra.com',privacy:'privacy@onocra.com'};
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const fail=(code,status)=>reply({ok:false,code},status);
const configured=e=>e.CONTACT_EMAIL_ENABLED==='true'&&e.REVIEW_DB&&typeof e.REVIEW_EMAIL_API_KEY==='string'&&e.REVIEW_EMAIL_API_KEY.length>15&&typeof e.REVIEW_TURNSTILE_SITE_KEY==='string'&&!!e.REVIEW_TURNSTILE_SITE_KEY&&typeof e.REVIEW_TURNSTILE_SECRET==='string'&&!!e.REVIEW_TURNSTILE_SECRET;
async function body(request){const reader=request.body?.getReader();if(!reader)throw Error();const decoder=new TextDecoder('utf-8',{fatal:true});let n=0,out='';for(;;){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>16384){await reader.cancel();throw Error();}out+=decoder.decode(value,{stream:true});}return JSON.parse(out+decoder.decode());}
async function digest(secret,value){const enc=new TextEncoder();const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(value))),x=>x.toString(16).padStart(2,'0')).join('');}
async function reserve(db,bucket,start,limit){return !!(await db.prepare('INSERT INTO contact_rate_v13(bucket,window_start,attempts) VALUES(?,?,1) ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=attempts+1 WHERE attempts<? RETURNING attempts').bind(bucket,start,limit).first());}

// Presentation only: never insert unescaped visitor content in HTML.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={general:['General enquiries','Allgemeine Anfragen'],editorial:['Editorial & feedback','Redaktion & Feedback'],partnerships:['Partnerships & advertising','Partnerschaften & Werbung'],privacy:['Privacy & data protection','Datenschutz']};
const category=(route,de)=>labels[route][de?1:0];
const homeUrl=de=>ORIGIN+'/?lang='+(de?'de':'en');
const privacyUrl=de=>ORIGIN+(de?'/de':'')+'/policies/#privacy';
function emailFrame(locale,kicker,title,bodyHtml){
 const de=locale==='de';
 return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(title)}</title></head><body style="margin:0;padding:0;background:#f0eee5;color:#203a30;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f0eee5"><tr><td align="center" style="padding:24px 12px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#fffdf5" style="max-width:600px;background:#fffdf5;border:1px solid #d5ccb5;">
<tr><td bgcolor="#173b2e" style="padding:27px 26px 24px;background:#173b2e;border-bottom:3px solid #b89a57;"><p style="margin:0;font-family:Georgia,serif;font-size:34px;line-height:1.1;font-weight:bold;letter-spacing:1px;color:#f5e5b9;">ONOCRA.<sup style="font-size:14px;letter-spacing:0;vertical-align:super;">TECH</sup></p><p style="margin:10px 0 0;color:#fff8e8;font-size:14px;line-height:1.5;">TechnoNavigation Made Easy</p></td></tr>
<tr><td style="padding:28px 26px;color:#203a30;font-size:16px;line-height:1.6;"><p style="margin:0 0 11px;font-size:11px;font-weight:bold;letter-spacing:1px;color:#805d1d;">${esc(kicker)}</p><h1 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;line-height:1.25;color:#173b2e;">${esc(title)}</h1>${bodyHtml}</td></tr>
<tr><td align="center" bgcolor="#032818" style="padding:0;background:#032818;border-top:3px solid #cba657;border-bottom:3px solid #cba657;color:#fff8e8;text-align:center;"><img src="${ORIGIN}/email/onocra-email-footer-brand.png" width="598" height="110" alt="O. — ONOCRA.TECH" style="display:block;width:100%;max-width:598px;height:auto;border:0;background:#032818;color:#f5e5b9;font-family:Georgia,serif;font-size:26px;text-align:center;"/><p style="margin:0;padding:10px 18px 15px;font-family:Georgia,serif;font-style:italic;font-size:16px;line-height:1.5;color:#fff8e8;">${de?'Praktische Technikhilfe für jedes Zuhause.':'Practical technology help for every home.'}</p><p style="margin:0;padding:0 18px 22px;font-family:Georgia,serif;font-size:15px;line-height:1.8;color:#fff8e8;"><a href="${homeUrl(de)}" style="color:#fff8e8;text-decoration:underline;">${de?'ONOCRA.TECH besuchen':'Visit ONOCRA.TECH'}</a> &nbsp;<span style="color:#cba657;">|</span>&nbsp; <a href="${privacyUrl(de)}" style="color:#fff8e8;text-decoration:underline;">${de?'Datenschutz':'Privacy information'}</a></p></td></tr></table></td></tr></table></body></html>`;
}
function staffEmail(d,email,name,message){
 const de=d.locale==='de';
 const title=category(d.route,de);
 const rows=[[de?'Name':'Name',name||(de?'Nicht angegeben':'Not supplied')],[de?'Antwortadresse':'Reply email',email],[de?'Sprache':'Language',d.locale],[de?'Empfänger':'Destination',ROUTES[d.route]]];
 const details=rows.map(([k,v])=>`<p style="margin:0 0 6px;overflow-wrap:anywhere;"><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join('');
 return emailFrame(d.locale,de?'KONTAKT · INTERNE NACHRICHT':'CONTACT · INTERNAL MESSAGE',title,`<p style="margin:0 0 15px;">${de?'Neue Nachricht über das ONOCRA-Kontaktformular.':'New message from the ONOCRA contact form.'}</p><div style="background:#f1ecdf;border-left:3px solid #b89a57;padding:12px;margin:0 0 18px;">${details}</div><p style="margin:0 0 7px;font-weight:bold;">${de?'Nachricht':'Message'}</p><div style="white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;">${esc(message).replace(/\r\n|\r|\n/g,'<br>')}</div>`);
}
function acknowledgement(route,locale){
 const de=locale==='de', cat=category(route,de);
 const title=de?'Vielen Dank für Ihre Nachricht':'Thank you for contacting ONOCRA.TECH';
 const subject=(de?'ONOCRA.TECH – Nachricht entgegengenommen: ':'ONOCRA.TECH – Contact acknowledgement: ')+cat;
 const content=de?{
 body:'Ihre Nachricht wurde zur Weiterleitung an unser zuständiges Team angenommen. Wir prüfen Ihre Anfrage und melden uns, falls eine Antwort erforderlich ist.',
 note:'Dies ist eine automatische Eingangsbestätigung, keine abschließende Antwort. Eine Antwortzeit wird nicht zugesichert.',
 consent:'Diese Nachricht bezieht sich ausschließlich auf Ihre Kontaktanfrage. Sie werden dadurch nicht für einen Newsletter angemeldet.',
 ignore:'Falls Sie keine Anfrage gestellt haben, können Sie diese Nachricht ignorieren.', channel:'Kontaktbereich',cta:'ONOCRA.TECH besuchen'
 }:{body:'Your message has been accepted for delivery to the relevant ONOCRA team. We will review your enquiry and respond where appropriate.',note:'This is an automated acknowledgement, not a substantive reply. No response time is guaranteed.',consent:'This message relates only to your contact request. It does not subscribe you to a newsletter.',ignore:'If you did not submit an enquiry, you can ignore this message.',channel:'Contact category',cta:'Visit ONOCRA.TECH'};
 // No name, submitted message, visitor-controlled link, or sensitive details in the acknowledgement.
 const text=[title,content.channel+': '+cat,content.body,content.note,content.consent,content.ignore,homeUrl(de),privacyUrl(de),'ONOCRA.TECH'].join('\n\n');
 const html=emailFrame(locale,de?'KONTAKT · EINGANGSBESTÄTIGUNG':'CONTACT · ACKNOWLEDGEMENT',title,`<p style="font-weight:bold;margin:0 0 15px;">${esc(content.channel)}: ${esc(cat)}</p><p>${esc(content.body)}</p><p>${esc(content.note)}</p><p style="background:#f1ecdf;border-left:3px solid #b89a57;padding:12px;">${esc(content.consent)}</p><p>${esc(content.ignore)}</p><table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#174f3c" style="border-radius:7px;"><a href="${homeUrl(de)}" style="display:inline-block;padding:14px 20px;color:#fff;font-weight:bold;text-decoration:none;">${esc(content.cta)}</a></td></tr></table>`);
 return {subject,text,html};
}
// Acknowledgements are best-effort and use the existing quota table. No subscriber changes.
// Restrict recipients conservatively, and cap all categories together at two per address/day.
async function sendAcknowledgement(env,d,email,day){
 try{
  if(env.CONTACT_ACK_ENABLED==='false')return;
  if(!/^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(email))return;
  // Do not auto-reply to our own staff addresses (prevents internal loops).
  if(Object.values(ROUTES).includes(email.toLowerCase())||/@(?:updates\.)?onocra\.com$/i.test(email))return;
  const normalized=email.toLowerCase();
  const addr=await digest(env.REVIEW_TURNSTILE_SECRET,'onocra-contact-ack-address:'+day+':'+normalized);
  const once=await digest(env.REVIEW_TURNSTILE_SECRET,'onocra-contact-ack-id:'+d.id);
  const prior=await env.REVIEW_DB.prepare('SELECT bucket FROM contact_rate_v13 WHERE bucket=? LIMIT 1').bind('ack-id:'+once).first();
  if(prior||!await reserve(env.REVIEW_DB,'ack-id:'+once,day,1))return;
  if(!await reserve(env.REVIEW_DB,'ack-address:'+addr,day,2))return;
  const mail=acknowledgement(d.route,d.locale);
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.REVIEW_EMAIL_API_KEY,'Content-Type':'application/json','Idempotency-Key':'onocra-contact-ack/'+d.id},body:JSON.stringify({from:'ONOCRA Contact <reviews@updates.onocra.com>',to:[email],reply_to:ROUTES[d.route],...mail}),signal:AbortSignal.timeout(8000)});
  // No retry, no change to main enquiry result; inspect delivery in Resend.
  await r.body?.cancel().catch(()=>{});
 }catch{};
}

export async function onRequest(context){
 const {request,env}=context;
 if(new URL(request.url).origin!==ORIGIN)return fail('origin',403);
 if(request.method==='GET') {let ready=false;try{if(configured(env)){await env.REVIEW_DB.prepare('SELECT bucket FROM contact_rate_v13 LIMIT 1').all();ready=true;}}catch{}return reply({ready,version:'V13-F4',siteKey:ready?env.REVIEW_TURNSTILE_SITE_KEY:null});}
 if(request.method!=='POST')return fail('method',405);
 if(request.headers.get('Origin')!==ORIGIN)return fail('origin',403);
 if(!configured(env))return fail('unavailable',503);
 if(!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type')||''))return fail('content-type',415);
 let d;try{d=await body(request);}catch{return fail('invalid-body',400);}
 if(!d||typeof d!=='object'||!Object.hasOwn(ROUTES,d.route)||d.consent!==true||!['en','de'].includes(d.locale)||typeof d.email!=='string'||typeof d.message!=='string'||typeof d.name!=='string'||typeof d.challenge!=='string'||typeof d.id!=='string')return fail('invalid-fields',400);
 const email=d.email.trim(),name=d.name.trim(),message=d.message.trim();
 if(email.length>254||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)||/[\r\n]/.test(email)||name.length>100||/[\r\n]/.test(name)||message.length<10||message.length>3000||d.challenge.length<1||d.challenge.length>2048||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(d.id))return fail('invalid-fields',400);
 try{
 const ip=request.headers.get('CF-Connecting-IP')||'unknown';
 const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.REVIEW_TURNSTILE_SECRET,response:d.challenge,remoteip:ip}),signal:AbortSignal.timeout(10000)});
 const result=await verify.json();if(!verify.ok||result.success!==true||result.hostname!=='onocra.com'||result.action!=='onocra_contact')return fail('challenge',422);
 const db=env.REVIEW_DB,now=Math.floor(Date.now()/1000),day=Math.floor(now/86400)*86400;
 const bucket=await digest(env.REVIEW_TURNSTILE_SECRET,'onocra-contact:'+day+':'+ip);
 if(!await reserve(db,'ip:'+bucket,Math.floor(now/3600)*3600,4)||!await reserve(db,'global',day,60))return fail('rate-limit',429);
 await db.prepare('DELETE FROM contact_rate_v13 WHERE window_start<?').bind(now-172800).run();
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.REVIEW_EMAIL_API_KEY,'Content-Type':'application/json','Idempotency-Key':'onocra-contact/'+d.id},body:JSON.stringify({from:'ONOCRA Contact <reviews@updates.onocra.com>',to:[ROUTES[d.route]],reply_to:email,subject:'ONOCRA website contact | '+d.route,text:'Name: '+(name||'(not supplied)')+'\nReply email: '+email+'\nLanguage: '+d.locale+'\n\n'+message,html:staffEmail(d,email,name,message)}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)return fail(response.status>=500?'delivery-uncertain':'delivery-failed',502);
 const accepted=await response.json();if(typeof accepted.id!=='string'||!accepted.id)return fail('delivery-uncertain',502);
 // Only after the fixed-recipient enquiry has been accepted by Resend.
 const ack=sendAcknowledgement(env,d,email,day);
 if(typeof context.waitUntil==='function'){try{context.waitUntil(ack);}catch{await ack;}}else await ack;
 return reply({ok:true,status:'provider-accepted'},201);
 }catch{return fail('delivery-uncertain',503);}
}
