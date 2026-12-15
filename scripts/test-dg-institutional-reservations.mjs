import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { reservationInventory, reservationPreviewEnabled, eligibleReservationIds } from "../src/lib/diagnosticsguides/institutionalReservations.mjs";
const library = JSON.parse(readFileSync(new URL("../src/data/diagnosticsguides/library.json", import.meta.url), "utf8"));
const inventory = reservationInventory(library.institutionalReservationPlan);
assert.equal(inventory.length, 6);
assert.equal(new Set(inventory.map(p => p.id)).size, 6);
assert.ok(inventory.every(p => p.activation === "disabled" && p.adSlot === null && p.campaignId === null && p.step === 2));
const env = {"flag":"true","cloudflarePages":"1","branch":"onocra/dg-or03d-institutional-reservations","url":"https://abc123.onocra.pages.dev"};
assert.equal(reservationPreviewEnabled(env), true);
assert.equal(reservationPreviewEnabled({...env, branch: "main"}), false);
assert.equal(reservationPreviewEnabled({...env, branch: "master"}), false);
assert.equal(reservationPreviewEnabled({...env, flag: "false"}), false);
assert.equal(reservationPreviewEnabled({...env, url: "https://onocra.com"}), false);
assert.equal(reservationPreviewEnabled({dev: true}), true);
const context = {step: 2, previewEnabled: true, context: "general-pathway-landing"};
for (const zone of ["build-skills", "peer-guidance"]) {
  assert.equal(eligibleReservationIds(inventory, {...context, zone, explicitZone: zone}).length, 3);
  assert.deepEqual(eligibleReservationIds(inventory, {...context, zone, explicitZone: ""}), []);
  assert.deepEqual(eligibleReservationIds(inventory, {...context, zone, explicitZone: zone, step: 5}), []);
  for (const excluded of ["assessment", "personalised-results", "child-focused", "checkout"]) {
    assert.deepEqual(eligibleReservationIds(inventory, {...context, zone, explicitZone: zone, context: excluded}), []);
  }
}
assert.deepEqual(eligibleReservationIds(inventory, {...context, zone: "quick-help", explicitZone: "quick-help"}), []);
const broken = structuredClone(library.institutionalReservationPlan);
broken.placements[0].adSlot = "fake";
assert.throws(() => reservationInventory(broken), /Invalid institutional reservation/);
