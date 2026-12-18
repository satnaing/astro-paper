import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = path =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const register = read("../src/data/diagnosticsguides/contentRegister.json");
const library = read("../src/data/diagnosticsguides/library.json");

test("four primary programmes and eight independent launch gates", () => {
  const primary = register.programmes.filter(p => p.classification === "primary");
  assert.equal(primary.length, 4);
  assert.equal(register.ownership.length, 2);
  assert.equal(primary.length * register.ownership.length, 8);
  assert.ok(primary.every(p => p.launchGate));
  assert.equal(register.launchPolicy.minimumPercent, 40);
  assert.equal(register.launchPolicy.emptyBaseline, "not-assessed");
  assert.equal(register.routes.length, 5);
});

test("existing resource identifiers remain unique", () => {
  const ids = library.resources.map(r => r.resourceId);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(Boolean));
});

test("programme, topic and requirement identifiers are unique", () => {
  for (const records of [
    register.programmes,
    register.topics,
    register.requirements,
  ]) {
    const ids = records.map(r => r.id);
    assert.ok(ids.every(Boolean));
    assert.equal(new Set(ids).size, ids.length);
  }
});
