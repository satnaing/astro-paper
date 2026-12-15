import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildKnowledgeIndex, publicAvailability } from "../src/lib/diagnosticsguides/knowledgeEngine.mjs";

const names = [
  "library.json",
  "householdKnowledgeMappings.json",
  "householdGapPacks.json",
  "bmsDigitalSkillsAI.json",
  "bmsITSupport.json",
  "bmsNetworkingWiFi.json",
  "bmsCybersecurity.json",
  "bmsRobotics.json",
  "peerCareerPaths.json",
  "videoDigitalSkillsAI.json",
  "videoITSupport.json",
  "videoNetworkingWiFi.json",
  "videoCybersecurity.json",
  "videoPeerCareers.json",
  "videoHouseholdSupplement.json",
  "videoRobotics.json"
];
const data = names.map((name) =>
  JSON.parse(readFileSync(new URL("../src/data/diagnosticsguides/" + name, import.meta.url), "utf8"))
);
const build = (d) => buildKnowledgeIndex(d[0], d[1], d[2], d.slice(3, 8), d[8], d.slice(9));
const index = build(data);
const projection = publicAvailability(index);
assert.equal(index.size, 463);
assert.equal(Object.values(projection).flatMap(Object.values).length, 1250);
assert.equal(projection["digital-skills-ai/ai-prompting/ai-workflows"]["build-skills"], "review-pending");
assert.equal(projection["phones/ios/setup-transfer"]["build-skills"], undefined);
assert.equal(projection["not/a/topic"], undefined);
assert.ok(Object.values(projection).flatMap(Object.values).every((state) => ["review-pending", "not-connected"].includes(state)));
assert.doesNotMatch(JSON.stringify(projection), /https?:|BMS-|VID-|HG-|correctOptionId/);
const broken = structuredClone(data);
broken[1].records[0].reuseLessonIds.push("invalid-lesson");
assert.throws(() => build(broken), /Unknown knowledge reference/);
const duplicate = structuredClone(data);
duplicate[0].topicRecords.push(duplicate[0].topicRecords[0]);
assert.throws(() => build(duplicate), /duplicate knowledge topic/);

for (const l of data[7].lessons) {
  assert.deepEqual(projection[l.proposedTopicKey], {"build-skills":"review-pending"});
}

const roboticsArchive=data.at(-1);
const cyberArchive=data[names.indexOf("videoCybersecurity.json")];
assert.equal(roboticsArchive.videos.length,6);
assert.equal(cyberArchive.videos.length,19);
for(const lesson of data[7].lessons){
  const candidates=roboticsArchive.videos.filter(v=>v.mappings.some(m=>m.lessonId===lesson.id));
  assert.ok(candidates.length>0);
  assert.ok(candidates.every(v=>index.get(lesson.proposedTopicKey).videoIds.has(v.id)));
}
for(const v of [...roboticsArchive.videos,...cyberArchive.videos]){
  assert.equal(v.publicationAllowed,false);
  assert.equal(v.rights.mode,"external-link-only");
  assert.equal(v.review.contentApproved,false);
}
const progression=cyberArchive.videos.filter(v=>v.purpose==="provider-progression-only");
assert.equal(progression.length,2);
for(const v of progression){
  assert.equal(v.mappings.length,0);
  assert.ok([...index.values()].every(entry=>!entry.videoIds.has(v.id)));
}

assert.equal(projection["cybersecurity/cybersecurity-foundations/career-orientation"]["build-skills"],"review-pending");
assert.ok(index.get("cybersecurity/cybersecurity-foundations/career-orientation").lessonIds.has("BMS-CS-CAREERS"));

// OR04B-03A: partial candidate connections are not publication clearance.
const watchStates=Object.values(projection).filter(p=>Object.hasOwn(p,"watch-learn"));
assert.equal(watchStates.length,320);
assert.equal(watchStates.filter(p=>p["watch-learn"]==="not-connected").length,38);
const supplement=data[names.indexOf("videoHouseholdSupplement.json")];
assert.equal(supplement.videos.length,21);
for(const v of supplement.videos.filter(v=>v.coverageType==="partial-topic-support")){
  assert.equal(v.publicationAllowed,false);
  assert.equal(v.review.contentApproved,false);
  assert.equal(v.review.fullViewingCompleted,false);
  for(const key of v.householdTopicKeys)assert.ok(index.get(key).videoIds.has(v.id));
}
for(const link of supplement.topicLinks){
  assert.equal(link.coverageType,"partial-topic-support");
  for(const id of link.videoIds)assert.ok(index.get(link.topicKey).videoIds.has(id));
}
