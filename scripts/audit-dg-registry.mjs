// Read-only registry audit. Prints counts and stable topic IDs, never private content.
import assert from "node:assert/strict";
import { stdout } from "node:process";
import { readFileSync, existsSync } from "node:fs";
import { buildKnowledgeIndex, publicAvailability } from "../src/lib/diagnosticsguides/knowledgeEngine.mjs";
const read = name => JSON.parse(readFileSync(new URL("../src/data/diagnosticsguides/" + name + ".json", import.meta.url), "utf8"));
const library = read("library");
const household = read("householdKnowledgeMappings");
const gaps = read("householdGapPacks");
const curricula = ["bmsDigitalSkillsAI","bmsITSupport","bmsNetworkingWiFi","bmsCybersecurity","bmsRobotics"].map(read);
const peer = read("peerCareerPaths");
const archives = ["videoDigitalSkillsAI","videoITSupport","videoNetworkingWiFi","videoCybersecurity","videoPeerCareers","videoHouseholdSupplement","videoRobotics"].map(read);
const index = buildKnowledgeIndex(library,household,gaps,curricula,peer,archives);
const projection = publicAvailability(index);
const counts = {}, missing = {}, watchGapsByArea = {};
for (const [key, routes] of Object.entries(projection)) {
  for (const [route,state] of Object.entries(routes)) {
    assert.ok(["review-pending","not-connected"].includes(state));
    const c = counts[route] ??= { total:0, candidateConnected:0, missing:0 };
    c.total++;
    if (state === "review-pending") c.candidateConnected++;
    else {
      c.missing++;
      (missing[route] ??= []).push(key);
      if (route === "watch-learn") {
        const area=key.split("/")[0];
        watchGapsByArea[area]=(watchGapsByArea[area]??0)+1;
      }
    }
  }
}
const directPeerTopics = [...index.values()].filter(e=>e.routes.has("peer-guidance")&&e.pathwayIds.size>0).length;
const dp = JSON.parse(readFileSync(new URL("../src/data/ONOCRA_DP04_Digital_Parenting_Knowledge_Base_V1.json",import.meta.url),"utf8"));
const dpIds = new Set(dp.records.map(r=>r.id));
const refs = [...library.topicRecords.flatMap(t=>t.knowledgeCandidates),...household.records.flatMap(r=>r.additionalKnowledgeCandidates)];
const unresolvedKnowledge = refs.filter(r=>r.dataset!=="DP04"||!dpIds.has(r.id));
const absentFiles = library.resources.filter(r=>!r.url.startsWith("/guides/library/")||!existsSync(new URL("../public"+r.url,import.meta.url))).map(r=>r.resourceId);
const focus = JSON.parse(readFileSync(new URL("../functions/_lib/dg-bms-focus.json",import.meta.url),"utf8"));
const unmappedFocusModules = focus.pathways.flatMap(p=>p.modules.filter(m=>m.reuseLessonIds.length===0).map(m=>m.id));
const report = {topicCount:index.size,routeCounts:counts,watchGapsByArea,missingTopicKeys:missing,directPeerTopics,resources:{registered:library.resources.length,missingRepositoryFiles:absentFiles,publicDirectoryNote:"Repository existence is not live URL, rights or content clearance."},digitalParenting:{references:refs.length,distinctIds:new Set(refs.map(r=>r.id)).size,unresolved:unresolvedKnowledge},bms:{courses:library.courses.length,lessons:curricula.reduce((n,c)=>n+c.lessons.length,0),unmappedFocusModules},videos:archives.reduce((n,a)=>n+a.videos.length,0)};
assert.doesNotMatch(JSON.stringify(projection),/https?:|BMS-|VID-|HG-|correctOptionId/);
assert.equal(unresolvedKnowledge.length,0,"Unresolved knowledge references");
assert.equal(absentFiles.length,0,"Missing resource files");
stdout.write(JSON.stringify(report,null,2)+"\n");
