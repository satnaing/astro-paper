import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = step =>
  readFileSync(new URL("../src/pages/guides/step-" + step + ".astro", import.meta.url), "utf8");

// Source-level contract: fail closed if the current declaration format changes.
const keys = source =>
  [...source.matchAll(/^\s*(?:"([^"]+)"|([\w-]+)):\s*"/gm)].map(
    match => match[1] || match[2]
  );
const ids = source =>
  [...source.matchAll(/id:\s*"([^"]+)"/g)].map(match => match[1]);

test("Step 4 and Step 5 expose identical category and topic IDs", () => {
  const step4 = read(4);
  const step5 = read(5);
  const labels = step4.match(/const CATEGORY_LABELS:[^\n]+\{([\s\S]*?)\n  \};/);
  const topics = step5.match(/const CATEGORY_TOPICS:[^\n]+\{([\s\S]*?)\n  \};/);
  assert.ok(labels && topics, "Category declarations must be readable");
  const categories = keys(labels[1]);
  const arrays = new Map();
  const groups = new Map();
  const sets = new Map();

  for (const match of step4.matchAll(
    /const (\w+): IssueCard\[\] = \[([\s\S]*?)\n  \];/g
  )) {
    arrays.set(match[1], ids(match[2]));
  }
  for (const match of step4.matchAll(
    /const (\w+) = new Set\(\[([\s\S]*?)\]\);/g
  )) {
    sets.set(match[1], [...match[2].matchAll(/"([^"]+)"/g)].map(m => m[1]));
  }
  for (const match of step4.matchAll(
    /const (\w+): Record<string, IssueCard\[\]> = \{([\s\S]*?)\n  \};/g
  )) {
    for (const entry of match[2].matchAll(
      /^ {4}(?:"([^"]+)"|([\w-]+)):\s*\[([\s\S]*?)^ {4}\],/gm
    )) {
      groups.set(entry[1] || entry[2], ids(entry[3]));
    }
    for (const entry of match[2].matchAll(
      /^ {4}(?:"([^"]+)"|([\w-]+)):\s*(\w+),$/gm
    )) {
      assert.ok(arrays.has(entry[3]), "Unknown shared topic array");
      groups.set(entry[1] || entry[2], arrays.get(entry[3]));
    }
  }

  const outcomes = new Map();
  for (const entry of topics[1].matchAll(
    /^ {4}(?:"([^"]+)"|([\w-]+)):\s*\{([\s\S]*?)^ {4}\},/gm
  )) {
    outcomes.set(entry[1] || entry[2], keys(entry[3]));
  }
  assert.ok(categories.length > 0);
  assert.deepEqual([...categories].sort(), [...outcomes.keys()].sort());

  for (const category of categories) {
    let expected = category === "windows-pc" ? arrays.get("WINDOWS_PC_ISSUES") : undefined;
    for (const name of ["GAMING", "SOFTWARE", "LAPTOP", "MOBILE", "INTERNET", "WIFI", "COMPUTER"]) {
      if (!expected && sets.get(name + "_CATEGORIES")?.includes(category)) {
        expected = arrays.get(name + "_ISSUES");
      }
    }
    expected ??= groups.get(category);
    assert.ok(expected?.length, "Missing Step 4 topics: " + category);
    assert.equal(new Set(expected).size, expected.length, "Duplicate Step 4 topics: " + category);
    assert.deepEqual([...expected].sort(), [...outcomes.get(category)].sort(), category);
  }
});
