import fs from "node:fs";
import assert from "node:assert/strict";
const f = JSON.parse(
  fs.readFileSync(
    new URL("../src/data/tablets/preview-feed.json", import.meta.url),
    "utf8"
  )
);
let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  process.stdout.write("PASS " + name + "\n");
}
const models = new Map(f.models.map(m => [m.id, m]));
const currency = { US: "USD", UK: "GBP", DE: "EUR" };
check("62 distinct models and four expected brands", () => {
  assert.equal(f.models.length, 62);
  assert.equal(models.size, 62);
  for (const [brand, count] of Object.entries({
    Apple: 18,
    Samsung: 21,
    Lenovo: 11,
    Amazon: 12,
  }))
    assert.equal(f.models.filter(m => m.brand === brand).length, count);
});
check("742 reference IDs are unique", () => {
  assert.equal(f.rows.length, 742);
  assert.equal(new Set(f.rows.map(r => r.id)).size, 742);
});
check("186 model guides and full model/market coverage", () => {
  const g = f.rows.filter(r => r.scope === "model");
  assert.equal(g.length, 186);
  assert.equal(new Set(g.map(r => r.modelId + "|" + r.market)).size, 186);
  for (const id of models.keys())
    for (const m of Object.keys(currency))
      assert.ok(g.some(r => r.modelId === id && r.market === m));
});
check("556 configuration references", () => {
  const c = f.rows.filter(r => r.scope === "configuration");
  assert.equal(c.length, 556);
  for (const r of c) {
    assert.ok(r.storageGB > 0);
    assert.ok(r.connectivity);
  }
});
check("Reference integrity and regional currency", () => {
  for (const r of f.rows) {
    assert.ok(models.has(r.modelId));
    assert.equal(r.currency, currency[r.market]);
    assert.equal(r.sourceCurrency, currency[r.sourceMarket]);
    assert.ok(Number.isFinite(r.indicativePrice) && r.indicativePrice > 0);
  }
});
check("HTTPS source evidence", () => {
  for (const r of f.rows) {
    assert.ok(r.sourceUrls.length);
    for (const s of r.sourceUrls) {
      const u = new URL(s);
      assert.equal(u.protocol, "https:");
      assert.ok(!u.username && !u.password);
    }
  }
});
check("Staging guard and Apple source-only technical fields", () => {
  assert.equal(f.productionApproved, false);
  assert.equal(
    f.models.filter(m => m.brand === "Apple" && !Object.keys(m.specs).length)
      .length,
    18
  );
  assert.equal(f.models.filter(m => m.idProvisional).length, 12);
});
check("Separate gallery and comparison preview routes exist", () => {
  for (const p of [
    "../src/pages/tablets/gallery/preview/index.astro",
    "../src/pages/tablets/compare-preview/index.astro",
    "../src/components/Tablets/TabletsGalleryPreview09.astro",
  ])
    assert.ok(fs.existsSync(new URL(p, import.meta.url)));
});
process.stdout.write(
  `${passed}/8 data and file checks passed. Not an Astro build or browser test.\n`
);
