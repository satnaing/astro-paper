import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { makeBmsPreview, checkBmsAnswer } from "../src/lib/diagnosticsguides/bmsPreview.mjs";
const read = (name) => JSON.parse(readFileSync(new URL("../src/data/diagnosticsguides/" + name, import.meta.url), "utf8"));
const curricula = ["bmsDigitalSkillsAI.json","bmsITSupport.json","bmsNetworkingWiFi.json","bmsCybersecurity.json","bmsRobotics.json"].map(read);
const library = read("library.json");
assert.equal(makeBmsPreview(curricula, library.courses, "en", false), null);
assert.equal(makeBmsPreview(curricula, library.courses, "en", "true"), null);
for (const lang of ["en", "de"]) {
  const preview = makeBmsPreview(curricula, library.courses, lang, true);
  assert.equal(Object.keys(preview.topics).length, 70);
  assert.equal(Object.keys(preview.lessons).length, 62);
  assert.doesNotMatch(JSON.stringify(preview), /https?:|sourceIds|resourceCandidates|videoIds/);
  for (const lesson of Object.values(preview.lessons)) {
    assert.equal(checkBmsAnswer(lesson.assessment, ""), "unanswered");
    assert.equal(checkBmsAnswer(lesson.assessment, "invalid"), "unanswered");
    for (const option of lesson.assessment.options) {
      assert.equal(checkBmsAnswer(lesson.assessment, option.id), option.id === lesson.assessment.correctOptionId ? "correct" : "retry");
    }
  }
}
const broken = structuredClone(curricula);
broken[0].mappings[0].lessonId = "missing";
assert.throws(() => makeBmsPreview(broken, library.courses, "en", true), /Invalid BMS mapping/);

for (const lang of ["en","de"]) {
  const preview=makeBmsPreview(curricula,library.courses,lang,true);
  for(const lesson of curricula.at(-1).lessons)assert.equal(preview.topics[lesson.proposedTopicKey],lesson.id);
}

for(const lang of ["en","de"])assert.equal(makeBmsPreview(curricula,library.courses,lang,true).topics["cybersecurity/cybersecurity-foundations/career-orientation"],"BMS-CS-CAREERS");
