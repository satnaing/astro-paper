import assert from "node:assert/strict";
import test from "node:test";
import {
  estimateIllustrativeFee,
  FEE_SCENARIOS,
} from "../../server/commerce/analysis/provider-fee-scenarios.mjs";
import { COMMERCE_PHASE } from "../../server/commerce/catalogue.mjs";
import { CATALOGUE, PROVIDER_MAPPINGS } from "../../server/commerce/registry.mjs";

const paddle = "paddle-usd-standard-illustration";
const gumroad = "gumroad-usd-direct-card-illustration";
const safepay = "safepay-pkr-international-card-illustration";

const estimate = (scenarioId, currency, amountMinor) =>
  estimateIllustrativeFee({ scenarioId, currency, amountMinor });

test("Paddle model illustrates fixed-fee impact without assuming under-$10 approval", () => {
  for (const [amount, fee, remaining] of [
    [99, 55, 44],
    [199, 60, 139],
    [299, 65, 234],
    [499, 75, 424],
  ]) {
    const row = estimate(paddle, "USD", amount);
    assert.equal(row.feeMinor, fee);
    assert.equal(row.afterIllustrativeFeeMinor, remaining);
    assert.equal(row.notPayableQuote, true);
    assert.match(row.caveat, /under USD 10/);
  }
  assert.equal(estimate(paddle, "USD", 199).effectiveFeeBasisPoints, 3015);
});

test("Gumroad model counts both published direct and illustrative card components", () => {
  for (const [amount, fee] of [
    [99, 93],
    [199, 106],
    [299, 119],
    [499, 144],
  ]) {
    assert.equal(estimate(gumroad, "USD", amount).feeMinor, fee);
  }
});

test("Safepay PKR scenarios are not converted from foreign-currency prices", () => {
  for (const [amount, fee] of [
    [30000, 3960],
    [50000, 4600],
    [75000, 5400],
    [100000, 6200],
  ]) {
    assert.equal(estimate(safepay, "PKR", amount).feeMinor, fee);
  }
  assert.equal(estimate(safepay, "PKR", 50000).effectiveFeeBasisPoints, 920);
  assert.throws(() => estimate(safepay, "USD", 199));
  assert.throws(() => estimate(paddle, "GBP", 199));
});

test("rejects unsafe amounts and identifiers; modelling cannot authorize payments", () => {
  for (const bad of [0, -1, 1.5, "199", NaN, Infinity, 1000000001]) {
    assert.throws(() => estimate(paddle, "USD", bad));
  }
  assert.throws(() => estimate("__proto__", "USD", 199));
  assert.throws(() => estimate("payoneer", "USD", 199));
  assert.ok(Object.isFrozen(FEE_SCENARIOS[paddle].components[0]));
  assert.equal(COMMERCE_PHASE.checkout, false);
  assert.equal(COMMERCE_PHASE.sandboxPayments, false);
  assert.equal(COMMERCE_PHASE.livePayments, false);
  assert.deepEqual(PROVIDER_MAPPINGS, []);
  for (const item of CATALOGUE.filter(item => item.access === "paid")) {
    for (const price of Object.values(item.prices)) {
      assert.equal(price.amountMinor, null);
      assert.equal(price.approval, null);
    }
  }
});
