import assert from "node:assert/strict";
import { buildEditorialInventory, buildOperationalControls, buildEaiHandoff, buildBmsFocus, buildPlatformScope, onRequest } from "../functions/admin/diagnosticsguides.js";

const rows = buildEditorialInventory();
assert.equal(rows.length, 412);
assert.equal(new Set(rows.map((r) => r.key)).size, rows.length);
assert.ok(rows.every((r) => r.gate === "Held"));
assert.equal(rows.filter((r) => r.kind === "Video").length, 107);
assert.equal(rows.filter((r) => r.kind === "Lesson").length, 62);
assert.equal(rows.filter((r) => r.kind === "Course").length, 70);
assert.ok(rows.every((r) => !("url" in r) && !("assessment" in r)));
const origin = "https://onocra.com/admin/diagnosticsguides";
const token = "a".repeat(64);
const password = "test-only-password-not-for-production";
const headers = { Cookie: "__Host-onocra-review-admin=" + token };
let dbReads = 0;
const env = { REVIEW_ADMIN_PASSWORD: password, REVIEW_DB: {
  prepare(sql) {
    dbReads++;
    assert.match(sql, /review_admin_sessions/);
    return { bind(hash, now) {
      assert.match(hash, /^[a-f0-9]{64}$/);
      assert.ok(now > 0);
      return { first: async () => ({ expires_at: now + 100 }) };
    }};
  }
}};
const call = (url, options, e = env) => onRequest({ request: new Request(url, options), env: e });
const anon = await call(origin);
assert.equal(anon.status, 401);
assert.equal(dbReads, 0);
assert.doesNotMatch(await anon.text(), /412|Editorial queue/);
assert.equal((await call(origin, { method: "POST", headers })).status, 405);
assert.equal((await call("https://preview.pages.dev/admin/diagnosticsguides", { headers })).status, 404);
assert.equal((await call(origin, { headers }, {})).status, 401);
const ok = await call(origin + "?kind=Video", { headers });
assert.equal(ok.status, 200);
assert.match(ok.headers.get("Cache-Control"), /no-store/);
assert.match(ok.headers.get("X-Robots-Tag"), /noindex/);
const html = await ok.text();
assert.match(html, /107 matches/);
const videoCount = rows.filter(r => r.kind === "Video").length;
const pageSize = 50;
const videoPages = Math.ceil(videoCount / pageSize);
assert.ok(html.includes(`Page 1 of ${videoPages}`));
assert.equal((html.match(/<td>Video<br>/g) || []).length, Math.min(pageSize, videoCount));
for (let page = 2; page <= videoPages; page++) {
  const response = await call(origin + "?kind=Video&page=" + page, { headers });
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.ok(body.includes(`Page ${page} of ${videoPages}`));
  assert.equal((body.match(/<td>Video<br>/g) || []).length, Math.min(pageSize, videoCount - (page - 1) * pageSize));
}
const beyondLast = await call(origin + "?kind=Video&page=" + (videoPages + 1), { headers });
assert.equal(beyondLast.status, 200);
assert.ok((await beyondLast.text()).includes(`Page ${videoPages} of ${videoPages}`));
assert.doesNotMatch(html, /correctOptionId|https:\/\/www\.professormesser/);
const empty = await call(origin + "?q=%3Cscript%3E", { headers });
const emptyHtml = await empty.text();
assert.match(emptyHtml, /No matching records/);
assert.doesNotMatch(emptyHtml, /<script>/);
const expired = { ...env, REVIEW_DB: { prepare: () => ({ bind: () => ({ first: async () => null }) }) } };
assert.equal((await call(origin, { headers }, expired)).status, 401);

const controls = buildOperationalControls();
assert.equal(controls.reservations.length, 6);
assert.equal(controls.reservations.filter(r=>r.format==="horizontal").length,4);
assert.equal(controls.reservations.filter(r=>r.format==="vertical").length,2);
assert.ok(controls.reservations.every(r=>r.activation==="disabled" && r.adSlot===null && r.campaignId===null && r.publicationAllowed===false));
assert.equal(controls.services.length,2);
assert.equal(controls.handoffs.length,2);
const dp=controls.handoffs.find(r=>r.id==="DP-PRODUCTS");
const eaiControl=controls.handoffs.find(r=>r.id==="EAI-TRAINING");
assert.equal(dp.plannedDownloadableProducts,6);
assert.equal(eaiControl.plannedFreeCourses,4);
assert.equal(eaiControl.plannedPaidCourses,2);
assert.equal(eaiControl.courseIds.length,6);
assert.equal(eaiControl.duplicateCourseCreation,false);
assert.ok([...controls.services,...controls.handoffs].every(r=>r.publicationAllowed===false));
assert.equal(rows.filter(r=>r.kind==="Institutional reservation").length,6);
assert.equal(rows.filter(r=>r.kind==="Service control").length,2);
assert.equal(rows.filter(r=>r.kind==="Programme handoff").length,2);
assert.ok(rows.every(r=>r.gate==="Held"));
const institutional=await call(origin+"?kind=Institutional+reservation",{headers});
assert.equal(institutional.status,200);
assert.match(await institutional.text(),/6 matches/);

const eai = buildEaiHandoff();
assert.equal(eai.courses.length,6);
assert.equal(eai.products.length,6);
assert.equal(eai.courses.filter(r=>r.plannedAccess==="free").length,4);
assert.equal(eai.courses.filter(r=>r.plannedAccess==="paid").length,2);
assert.equal(eai.courses.filter(r=>r.previewMaterialIdentified).length,5);
assert.deepEqual(eai.courses.filter(r=>r.previewMaterialIdentified && r.plannedAccess==="free").map(r=>r.id),["EAI-T01","EAI-T02","EAI-T03","EAI-T04"]);
assert.equal(eai.courses.find(r=>r.id==="EAI-T05").status,"existing-premium-outline-review-required");
assert.equal(eai.courses.find(r=>r.id==="EAI-T06").previewMaterialIdentified,false);
assert.equal(eai.products.filter(r=>r.previewMaterialIdentified).length,3);
assert.deepEqual(eai.courses.map(r=>r.id).sort(), controls.handoffs.find(r=>r.id==="EAI-TRAINING").courseIds.slice().sort());
assert.ok([...eai.courses,...eai.products].every(r=>r.publicationAllowed===false && r.sourceSnapshot.every(s=>/^[0-9a-f]{40}$/.test(s.blob))));
assert.equal(rows.filter(r=>r.kind==="External training reference").length,6);
assert.equal(rows.filter(r=>r.kind==="Digital product reference").length,6);
const eaiPage=await call(origin+"?kind=External+training+reference",{headers});
assert.equal(eaiPage.status,200);
assert.match(await eaiPage.text(),/6 matches/);

const focus = buildBmsFocus();
assert.equal(focus.pathways.length,2);
assert.equal(focus.providers.length,4);
assert.ok(focus.pathways.every(p=>p.access==="free" && p.level==="introductory-only" && p.publicationAllowed===false && p.modules.length===4));
assert.ok(focus.providers.every(p=>p.relationship==="none-established" && p.referralEnabled===false && p.affiliateTracking===false));
assert.equal(focus.pathways.find(p=>p.id==="BMS-FOCUS-CYBER").existingPeerPathwayId,"PG-SEC");
assert.equal(focus.pathways.find(p=>p.id==="BMS-FOCUS-ROBOTICS").existingPeerPathwayId,"PG-ROBOTICS");
assert.equal(rows.filter(r=>r.kind==="Priority training pathway").length,2);
assert.equal(rows.filter(r=>r.kind==="Prospective institution").length,4);
const focusPage=await call(origin+"?kind=Prospective+institution",{headers});
assert.equal(focusPage.status,200);
assert.match(await focusPage.text(),/4 matches/);

assert.equal(focus.audienceScope,"worldwide");
assert.deepEqual(focus.priorityEvidenceMarkets,["US","UK","DE"]);
assert.equal(focus.accessPolicy.geoBlocking,false);
assert.equal(focus.accessPolicy.countrySelection,"optional-context-only");
assert.equal(focus.accessPolicy.personalDataTransfer,false);
assert.ok(focus.pathways.every(p=>p.audienceScope==="worldwide"));
assert.ok(focus.providers.every(p=>p.audienceScope==="international-provider-eligibility-conditional" && p.referralEnabled===false));

const platform = buildPlatformScope();
assert.equal(platform.audienceScope,"worldwide");
assert.deepEqual(platform.priorityEvidenceMarkets,["US","UK","DE"]);
assert.deepEqual(platform.initialLanguages,["en","de"]);
assert.equal(platform.routing.allOnocraVisitorsWelcome,true);
assert.equal(platform.routing.directVisitorsWelcome,true);
assert.equal(platform.routing.duplicateTrainingOrProductEngine,false);
assert.equal(platform.areas.digitalParenting,"worldwide-general-guidance");
assert.equal(platform.areas.bmsTraining,"worldwide-learning");
assert.equal(platform.safeguards.commercialActivationSeparate,true);
assert.equal(platform.unchanged.existingPublicationAndCommercialGates,true);
assert.deepEqual(platform.unchanged.devicePricingAndComparisons,["US","UK","DE"]);
assert.ok([...eai.courses,...eai.products].every(r=>r.audienceScope==="worldwide"&&r.publicationAllowed===false));
assert.ok(controls.handoffs.every(r=>r.audienceScope==="worldwide"));

const robotics = buildEditorialInventory(true).filter(r=>r.dataset==="bmsRobotics");
assert.equal(robotics.filter(r=>r.kind==="Lesson").length,4);
assert.equal(robotics.filter(r=>r.kind==="Source").length,4);
assert.ok(robotics.every(r=>r.gate==="Held"));
for(const r of robotics.filter(r=>r.kind==="Lesson")){
  const l=r.record;
  assert.equal(l.publicationAllowed,false);
  assert.equal(l.requiresAccount,false);
  assert.equal(l.practice.submission,"none");
  assert.equal(l.credit,"none");
  assert.deepEqual(l.topicKeys,[l.proposedTopicKey]);
  assert.ok(l.proposedTopicKey.startsWith("robotics/robotics-foundations/"));
  assert.ok(l.assessment.options.some(o=>o.id===l.assessment.correctOptionId));
  for(const field of [l.title,l.learn,l.practice.instructions,l.practice.selfCheck,l.assessment.question,l.assessment.explanation])assert.ok(field.en.trim()&&field.de.trim());
  assert.ok(l.sourceIds.every(id=>robotics.some(r=>r.kind==="Source"&&r.id===id)));
}

assert.equal(rows.filter(r=>r.kind==="Career pathway").length,7);
