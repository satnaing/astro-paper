import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const db = JSON.parse(readFileSync(new URL("../src/data/tablets/cts-v2-preview.json", import.meta.url), "utf8"));
assert.equal(db.models.length, 62);
assert.equal(new Set(db.models.map(m => m.id)).size, 62);
assert.deepEqual(Object.fromEntries(["Apple","Samsung","Lenovo","Amazon"].map(brand => [brand,db.models.filter(m=>m.brand===brand).length])), {Apple:18,Samsung:21,Lenovo:11,Amazon:12});
assert.equal(db.productionApproved, false);
assert.equal(db.scoringApproved, false);
const fields = db.models.flatMap(m=>Object.values(m.groups).flat());
assert.equal(fields.length, 943);
for (const m of db.models) {
  const rows = Object.values(m.groups).flat();
  assert.ok(rows.length);
  assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
  for (const r of rows) {
    assert.equal(r.previewApproved,true);
    assert.equal(r.scoringApproved,false);
    assert.ok(r.display.en && r.display.de && r.sourceUrl.startsWith("https://"));
  }
}
assert.equal(db.prices.length,6);
const currencies={US:"USD",UK:"GBP",DE:"EUR"};
for (const p of db.prices) {
  assert.equal(p.previewApproved,true);
  assert.equal(p.scoringApproved,false);
  assert.equal(p.currency,currencies[p.market]);
  assert.ok(Number.isFinite(p.amount)&&p.amount>0);
  assert.equal(p.storageGB,256);
  assert.equal(p.connectivity,"Wi-Fi");
  assert.equal(p.screenFinish,"standard");
  assert.ok(p.observedOn<=p.checkedOn&&p.checkedOn<=p.validThrough);
  assert.ok(Date.parse(p.validThrough)-Date.parse(p.observedOn)<=7*86400000);
}
console.log("PASS: 62 models, 943 preview fields, six dated price references, scoring gates.");
