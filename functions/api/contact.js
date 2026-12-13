// V13-D: independent contact delivery, disabled until configured. Never sends to visitor-supplied recipients.
const ORIGIN='https://onocra.com';
const ROUTES={general:'enquiries@onocra.com',editorial:'editorial@onocra.com',partnerships:'partnerships@onocra.com',privacy:'privacy@onocra.com'};
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const fail=(code,status)=>reply({ok:false,code},status);
const configured=e=>e.CONTACT_EMAIL_ENABLED==='true'&&e.REVIEW_DB&&typeof e.REVIEW_EMAIL_API_KEY==='string'&&e.REVIEW_EMAIL_API_KEY.length>15&&typeof e.REVIEW_TURNSTILE_SITE_KEY==='string'&&!!e.REVIEW_TURNSTILE_SITE_KEY&&typeof e.REVIEW_TURNSTILE_SECRET==='string'&&!!e.REVIEW_TURNSTILE_SECRET;
async function body(request){const reader=request.body?.getReader();if(!reader)throw Error();const decoder=new TextDecoder('utf-8',{fatal:true});let n=0,out='';for(;;){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>16384){await reader.cancel();throw Error();}out+=decoder.decode(value,{stream:true});}return JSON.parse(out+decoder.decode());}
async function digest(secret,value){const enc=new TextEncoder();const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(value))),x=>x.toString(16).padStart(2,'0')).join('');}
async function reserve(db,bucket,start,limit){return !!(await db.prepare('INSERT INTO contact_rate_v13(bucket,window_start,attempts) VALUES(?,?,1) ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=attempts+1 WHERE attempts<? RETURNING attempts').bind(bucket,start,limit).first());}
export async function onRequest({request,env}){
 if(new URL(request.url).origin!==ORIGIN)return fail('origin',403);
 if(request.method==='GET') {let ready=false;try{if(configured(env)){await env.REVIEW_DB.prepare('SELECT bucket FROM contact_rate_v13 LIMIT 1').all();ready=true;}}catch{}return reply({ready,version:'V13-D1',siteKey:ready?env.REVIEW_TURNSTILE_SITE_KEY:null});}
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
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.REVIEW_EMAIL_API_KEY,'Content-Type':'application/json','Idempotency-Key':'onocra-contact/'+d.id},body:JSON.stringify({from:'ONOCRA Contact <reviews@updates.onocra.com>',to:[ROUTES[d.route]],reply_to:email,subject:'ONOCRA website contact | '+d.route,text:'Name: '+(name||'(not supplied)')+'\nReply email: '+email+'\nLanguage: '+d.locale+'\n\n'+message}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)return fail(response.status>=500?'delivery-uncertain':'delivery-failed',502);
 const accepted=await response.json();if(typeof accepted.id!=='string'||!accepted.id)return fail('delivery-uncertain',502);
 return reply({ok:true,status:'provider-accepted'},201);
 }catch{return fail('delivery-uncertain',503);}
}
