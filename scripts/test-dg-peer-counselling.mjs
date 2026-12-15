import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluatePeer } from "../src/data/diagnosticsguides/peerCounsellingEvaluator.mjs";
const read = (name) => JSON.parse(readFileSync(new URL("../src/data/diagnosticsguides/" + name, import.meta.url), "utf8"));
const method = read("peerCounsellingMethod.json");
const careers = read("peerCareerPaths.json");
const library = read("library.json");
const input = {adult: true, interests: {ai: 3, productivity: 3, support: 3, network: 3, security: 3, data: 3, robotics: 3}};
assert.equal(evaluatePeer({...input, adult: false}, method).ranked.length, 0);
assert.equal(evaluatePeer({...input, adult: "unsure"}, method).status, "general-information-only");
assert.equal(evaluatePeer({adult: true, interests: {ai: 3}}, method).status, "insufficient-interest-information");
const result = evaluatePeer(input, method);
assert.equal(result.ranked.length, 7);
assert.ok(result.ranked.every(row => row.rank === 1 && row.interestPoints === 12));
const altered = evaluatePeer({...input, skills: {digital: 0}, market: "DE", budget: "free-only", weeklyHours: "under-2"}, method);
assert.deepEqual(altered.ranked.map(x => [x.pathwayId,x.rank]), result.ranked.map(x => [x.pathwayId,x.rank]));
assert.ok(altered.ranked.every(x => x.learningNeeds.includes("digital")));
const courseKeys = new Set(library.courses.map(x => x.topicKey));
const profileIds = new Set(careers.pathways.map(x => x.id));
assert.ok(method.profiles.every(x => profileIds.has(x.id) && x.topicKeys.every(k => courseKeys.has(k))));

const robot = evaluatePeer({adult:true,interests:{robotics:3,ai:1,support:1,data:0},skills:{digital:2,"robotics-logic":0},market:"other"},method);
assert.equal(robot.ranked[0].pathwayId,"PG-ROBOTICS");
assert.ok(robot.ranked[0].learningNeeds.includes("robotics-logic"));
assert.equal(robot.ranked[0].topicKeys.length,4);
assert.deepEqual(robot.ranked,evaluatePeer({adult:true,interests:{robotics:3,ai:1,support:1,data:0},skills:{digital:2,"robotics-logic":0}},method).ranked);
assert.ok(!evaluatePeer({...input,interests:{...input.interests,robotics:undefined}},method).ranked.some(r=>r.pathwayId==="PG-ROBOTICS"));
assert.ok(!evaluatePeer({...input,adult:false},method).ranked.length);
const focus=JSON.parse(readFileSync(new URL("../functions/_lib/dg-bms-focus.json",import.meta.url),"utf8"));
const priorities=careers.pathways.filter(p=>p.prioritySpecialisation===true);
assert.deepEqual(priorities.map(p=>p.id).sort(),["PG-ROBOTICS","PG-SEC"]);
for(const p of priorities){
  const strategy=focus.pathways.find(x=>x.existingPeerPathwayId===p.id);
  assert.deepEqual(p.prospectiveProviderIds,strategy.providerIds);
  assert.ok(p.sourceIds.every(id=>careers.sources.some(s=>s.id===id)));
}
assert.ok(focus.providers.every(p=>p.referralEnabled===false&&p.affiliateTracking===false));
