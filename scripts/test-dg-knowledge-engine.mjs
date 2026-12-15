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
  "peerCareerPaths.json",
  "videoDigitalSkillsAI.json",
  "videoITSupport.json",
  "videoNetworkingWiFi.json",
  "videoCybersecurity.json",
  "videoPeerCareers.json",
  "videoHouseholdSupplement.json"
];
const data = names.map((name) =>
  JSON.parse(readFileSync(new URL("../src/data/diagnosticsguides/" + name, import.meta.url), "utf8"))
);
const build = (d) => buildKnowledgeIndex(d[0], d[1], d[2], d.slice(3, 7), d[7], d.slice(8));
const index = build(data);
const projection = publicAvailability(index);
assert.equal(index.size, 458);
assert.equal(Object.values(projection).flatMap(Object.values).length, 1245);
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
