import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const dictionary = JSON.parse(
  readFileSync("src/data/phones/gdm05aFieldDictionary.json", "utf8")
);
const fields = dictionary.fields;
assert.equal(new Set(fields.map(f => f.id)).size, fields.length);
const cts = fields.filter(f => f.id.startsWith("cts."));
assert.equal(cts.length, 26);
assert.equal(new Set(cts.map(f => f.group)).size, 14);
assert.equal(cts.filter(f => f.gl).length, 24);
assert.equal(new Set(cts.map(f => f.vm).filter(Boolean)).size, 11);
for (const field of fields) {
  assert.ok(existsSync(field.source), field.source);
  assert.ok(field.path && field.type && field.classification);
  assert.equal(field.editable, false);
}
assert.ok(fields.some(f => f.id === "indicative.median"));
assert.ok(!fields.some(f => f.id === "indicative.mean"));
