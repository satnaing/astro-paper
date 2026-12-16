import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { sandboxReports } from "../../server/commerce/sandbox-reports.mjs";

const schema = readFileSync(
  new URL("../../server/commerce/sql/0001_synthetic_ledger.sql", import.meta.url),
  "utf8"
);
const at = day => `2030-01-${String(day).padStart(2, "0")}T12:00:00.000Z`;
const period = { start: at(2), end: at(20) };

function dbFor(t) {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(schema);
  db.prepare("INSERT INTO commerce_accounts VALUES (?, ?, ?)").run(
    "TEST-ACCOUNT", "TEST-PROVIDER", "synthetic"
  );
  return db;
}

function order(db, overrides = {}) {
  const row = {
    order_id: "TEST-ORDER",
    account_id: "TEST-ACCOUNT",
    sku: "TEST-SKU",
    product_version: 1,
    price_version: 1,
    market: "UK",
    currency: "GBP",
    subtotal_minor: 1000,
    discount_minor: 100,
    tax_minor: 180,
    gross_minor: 1080,
    terms_version: "TEST-TERMS",
    refund_policy_version: "TEST-REFUNDS",
    created_at: at(1),
    actor: "TEST-ORDER-ACTOR",
    ...overrides,
  };
  db.prepare(
    `INSERT INTO commerce_orders VALUES (${Object.keys(row).map(() => "?").join(",")})`
  ).run(...Object.values(row));
  return row;
}

function event(db, id, kind, amount, overrides = {}, replace = false) {
  const row = {
    event_id: "TEST-" + id,
    account_id: "TEST-ACCOUNT",
    kind,
    transaction_ref: "TEST-TXN-" + id,
    currency: "GBP",
    order_id: null,
    related_event_id: null,
    bank_receipt_id: null,
    amount_minor: amount,
    tax_minor: 0,
    occurred_at: at(2),
    recorded_at: at(2),
    actor: "TEST-EVENT-ACTOR",
    reason: "Synthetic test fact",
    ...overrides,
  };
  db.prepare(
    `INSERT ${replace ? "OR REPLACE " : ""}INTO commerce_events VALUES (${Object.keys(row).map(() => "?").join(",")})`
  ).run(...Object.values(row));
  return row;
}

function capture(db, overrides = {}) {
  return event(db, "CAPTURE", "capture", 1080, {
    order_id: "TEST-ORDER",
    tax_minor: 180,
    occurred_at: at(1),
    recorded_at: at(1),
    ...overrides,
  });
}

function refund(db, id, amount, tax, overrides = {}) {
  return event(db, id, "refund", amount, {
    order_id: "TEST-ORDER",
    related_event_id: "TEST-CAPTURE",
    tax_minor: tax,
    ...overrides,
  });
}

function bank(db, id, amount, overrides = {}) {
  const row = {
    receipt_id: "TEST-BANK-" + id,
    account_id: "TEST-ACCOUNT",
    bank_reference: "TEST-BANK-REF-" + id,
    payout_reference: "TEST-TXN-PAYOUT",
    currency: "GBP",
    amount_minor: amount,
    received_at: at(8),
    recorded_at: at(8),
    actor: "TEST-BANK-ACTOR",
    ...overrides,
  };
  db.prepare("INSERT INTO commerce_bank_receipts VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").run(...Object.values(row));
  return row;
}

function statement(db, id, e, overrides = {}) {
  const row = {
    line_id: "TEST-LINE-" + id,
    account_id: e.account_id,
    kind: e.kind,
    transaction_ref: e.transaction_ref,
    currency: e.currency,
    amount_minor: e.amount_minor,
    tax_minor: e.tax_minor,
    statement_at: at(10),
    recorded_at: at(11),
    actor: "TEST-STATEMENT-ACTOR",
    ...overrides,
  };
  db.prepare("INSERT INTO commerce_statement_lines VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").run(...Object.values(row));
}

function confirmation(db, id = "CONFIRM", overrides = {}) {
  return event(db, id, "bank-confirm", 600, {
    related_event_id: "TEST-PAYOUT",
    bank_receipt_id: "TEST-BANK-1",
    occurred_at: at(8),
    recorded_at: at(9),
    ...overrides,
  });
}

const report = db => sandboxReports(db, period);
const balance = (r, currency, account) => r.clearing.find(
  row => row.currency === currency && row.account_code === account
);

function workflow(db) {
  order(db);
  const captured = capture(db);
  const fee = event(db, "FEE", "fee", 80, { order_id: "TEST-ORDER" });
  const refunded = refund(db, "REFUND", 240, 40);
  const feeReversal = event(db, "FEE-REV", "fee-reversal", 10, {
    order_id: "TEST-ORDER", related_event_id: "TEST-FEE",
  });
  const dispute = event(db, "DISPUTE", "chargeback-debit", 150, {
    order_id: "TEST-ORDER", related_event_id: "TEST-CAPTURE",
  });
  const recovered = event(db, "RECOVERY", "chargeback-recovery", 50, {
    order_id: "TEST-ORDER", related_event_id: "TEST-DISPUTE",
  });
  const payout = event(db, "PAYOUT", "payout", 600, {
    occurred_at: at(7), recorded_at: at(7),
  });
  bank(db, "1", 600);
  confirmation(db);
  for (const e of [captured, fee, refunded, feeReversal, dispute, recovered, payout]) {
    statement(db, e.event_id, e);
  }
}

test("schema enforces synthetic identity and exact order arithmetic", t => {
  const db = dbFor(t);
  assert.throws(() => db.prepare("INSERT INTO commerce_accounts VALUES (?, ?, ?)").run("REAL-ACCOUNT", "TEST-PROVIDER", "live"));
  assert.throws(() => order(db, { market: "US" }));
  assert.throws(() => order(db, { gross_minor: 1079 }));
  assert.throws(() => order(db, { gross_minor: 1.5 }));
  assert.throws(() => order(db, { sku: "EAI-T05" }));
  assert.throws(() => order(db, { created_at: "2030-01-01" }));
  order(db);
  assert.equal(report(db).currentState.orders[0].payment_state, "pending");
});

test("capture validates immutable order amount, tax, currency, account and time", t => {
  const db = dbFor(t);
  order(db);
  for (const overrides of [
    { amount_minor: 1079 },
    { tax_minor: 179 },
    { currency: "USD" },
    { order_id: "TEST-UNKNOWN" },
    { occurred_at: "2029-12-31T12:00:00.000Z" },
  ]) assert.throws(() => capture(db, overrides));
  db.prepare("INSERT INTO commerce_accounts VALUES (?, ?, ?)").run("TEST-OTHER", "TEST-PROVIDER", "synthetic");
  assert.throws(() => capture(db, { account_id: "TEST-OTHER" }));
  capture(db);
  assert.equal(report(db).currentState.orders[0].payment_state, "captured");
});

test("economic reference replay, duplicate capture and replacement rejected", t => {
  const db = dbFor(t);
  order(db);
  capture(db);
  assert.throws(() => capture(db));
  assert.throws(() => event(db, "CAPTURE2", "capture", 1080, { order_id: "TEST-ORDER", tax_minor: 180 }));
  event(db, "FEE", "fee", 80);
  assert.throws(() => event(db, "DUPLICATE", "fee", 80, { transaction_ref: "TEST-TXN-FEE" }));
  db.exec("PRAGMA recursive_triggers = OFF");
  assert.throws(() => event(db, "FEE", "fee", 90, {}, true));
  assert.equal(db.prepare("SELECT amount_minor FROM commerce_events WHERE event_id = 'TEST-FEE'").get().amount_minor, 80);
});

test("refund requires captured payment and exact linked currency and order", t => {
  const db = dbFor(t);
  order(db);
  assert.throws(() => refund(db, "BEFORE", 10, 0));
  capture(db);
  assert.throws(() => refund(db, "WRONG", 10, 0, { currency: "USD" }));
  assert.throws(() => refund(db, "PRECEDES", 10, 0, { occurred_at: "2029-12-31T12:00:00.000Z" }));
  event(db, "FEE", "fee", 30, { order_id: "TEST-ORDER" });
  assert.throws(() => refund(db, "WRONG-TYPE", 10, 0, { related_event_id: "TEST-FEE" }));
});

test("partial and full refunds balance; gross, tax and net caps independently enforced", t => {
  const db = dbFor(t);
  order(db);
  capture(db);
  refund(db, "PART", 240, 40);
  assert.throws(() => refund(db, "EXCESS-TAX", 150, 141));
  assert.throws(() => refund(db, "EXCESS-NET", 701, 0));
  assert.throws(() => refund(db, "EXCESS-GROSS", 841, 140));
  assert.equal(report(db).currentState.orders[0].payment_state, "partially-refunded");
  refund(db, "FINAL", 840, 140);
  assert.equal(report(db).currentState.orders[0].payment_state, "refunded");
  assert.throws(() => refund(db, "OVER", 1, 0));
  assert.equal(report(db).currentState.unbalancedJournals.length, 0);
});

test("fee and dispute reversals cannot exceed their own original movements", t => {
  const db = dbFor(t);
  order(db);
  capture(db);
  event(db, "FEE", "fee", 80, { order_id: "TEST-ORDER" });
  event(db, "FEE-REV", "fee-reversal", 40, { order_id: "TEST-ORDER", related_event_id: "TEST-FEE" });
  assert.throws(() => event(db, "FEE-REV2", "fee-reversal", 41, { order_id: "TEST-ORDER", related_event_id: "TEST-FEE" }));
  event(db, "DISPUTE", "chargeback-debit", 900, { order_id: "TEST-ORDER", related_event_id: "TEST-CAPTURE" });
  event(db, "RECOVERY", "chargeback-recovery", 100, { order_id: "TEST-ORDER", related_event_id: "TEST-DISPUTE" });
  assert.throws(() => event(db, "RECOVERY2", "chargeback-recovery", 801, { order_id: "TEST-ORDER", related_event_id: "TEST-DISPUTE" }));
  refund(db, "REFUND", 400, 80);
  const row = report(db).currentState.orders[0];
  assert.equal(row.disputed_minor, "800");
  assert.equal(row.overlap_exception, "1");
  assert.equal(row.fees_minor, "40");
});

test("append-only guards reject destructive edits and replace even with recursive triggers off", t => {
  const db = dbFor(t);
  workflow(db);
  db.exec("PRAGMA recursive_triggers = OFF");
  for (const [table, field] of [
    ["orders", "sku"],
    ["events", "reason"],
    ["bank_receipts", "actor"],
    ["statement_lines", "actor"],
    ["accounts", "provider_name"],
    ["sandbox_identity", "purpose"],
  ]) {
    assert.throws(() => db.exec(`UPDATE commerce_${table} SET ${field} = ${field}`));
    assert.throws(() => db.exec(`DELETE FROM commerce_${table}`));
    assert.throws(() => db.exec(`INSERT OR REPLACE INTO commerce_${table} SELECT * FROM commerce_${table} LIMIT 1`));
  }
});

test("statement reconciliation identifies exact, mismatched and unmatched rows", t => {
  const db = dbFor(t);
  order(db);
  const c = capture(db);
  const f = event(db, "FEE", "fee", 80);
  const r = refund(db, "REFUND", 100, 20);
  statement(db, "CAPTURE", c);
  statement(db, "FEE", f, { amount_minor: 81 });
  statement(db, "UNKNOWN", r, { transaction_ref: "TEST-OTHER-TXN" });
  const rows = report(db).currentState.statement;
  assert.deepEqual(rows.map(row => row.status).sort(), ["ledger-only", "matched", "mismatch", "statement-only"]);
});

test("payout bank confirmation requires exact same-currency receipt and rejects repeat", t => {
  const db = dbFor(t);
  event(db, "PAYOUT", "payout", 600);
  assert.equal(report(db).currentState.payouts[0].status, "awaiting-bank");
  assert.throws(() => confirmation(db));
  bank(db, "1", 600);
  assert.equal(report(db).currentState.payouts[0].status, "exact-unconfirmed");
  assert.throws(() => confirmation(db, "WRONG", { amount_minor: 599 }));
  confirmation(db);
  assert.equal(report(db).currentState.payouts[0].status, "confirmed");
  assert.throws(() => confirmation(db, "AGAIN"));
  bank(db, "2", 600);
  assert.equal(report(db).currentState.payouts[0].status, "multiple-receipts");
});

test("mismatched currency, value, ambiguous and unlinked bank receipts stay exceptions", t => {
  const db = dbFor(t);
  event(db, "PAYOUT", "payout", 600);
  bank(db, "1", 599, { currency: "EUR" });
  assert.equal(report(db).currentState.payouts[0].status, "mismatch");
  assert.throws(() => confirmation(db));
  bank(db, "2", 600);
  assert.equal(report(db).currentState.payouts[0].status, "multiple-receipts");
  assert.throws(() => confirmation(db, "AMBIGUOUS", { bank_receipt_id: "TEST-BANK-2" }));
  bank(db, "3", 60, { payout_reference: null });
  assert.equal(report(db).currentState.unlinkedBank.length, 1);
});

test("all event journals balance and clearing reconciles opening plus movements to closing", t => {
  const db = dbFor(t);
  workflow(db);
  const r = report(db);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM commerce_journal_balance").get().n, 8);
  assert.deepEqual(r.currentState.unbalancedJournals, []);
  assert.ok(r.currentState.statement.every(row => row.status === "matched"));
  assert.equal(r.currentState.payouts[0].status, "confirmed");
  assert.deepEqual(balance(r, "GBP", "provider-clearing"), {
    account_id: "TEST-ACCOUNT",
    currency: "GBP",
    account_code: "provider-clearing",
    opening_minor: "1080",
    debits_minor: "60",
    credits_minor: "1070",
    closing_minor: "70",
  });
  assert.equal(balance(r, "GBP", "bank-in-transit").closing_minor, "0");
  assert.equal(balance(r, "GBP", "bank-clearing").closing_minor, "600");
  for (const row of r.clearing) {
    assert.equal(BigInt(row.opening_minor) + BigInt(row.debits_minor) - BigInt(row.credits_minor), BigInt(row.closing_minor));
  }
  assert.equal(r.salesBySku[0].refunds_minor, "240");
  assert.equal(r.salesBySku[0].captures, "0");
  assert.equal(r.currentState.orders[0].payment_state, "partially-refunded");
  assert.equal(r.currentState.audit.filter(row => row.entity === "event").length, 8);
});

test("USD, GBP and EUR never net across currencies; period end is exclusive", t => {
  const db = dbFor(t);
  order(db);
  capture(db);
  for (const [market, currency, amount] of [["US", "USD", 900], ["DE", "EUR", 800]]) {
    order(db, { order_id: "TEST-ORDER-" + currency, market, currency, subtotal_minor: amount, discount_minor: 0, tax_minor: 0, gross_minor: amount });
    event(db, "CAPTURE-" + currency, "capture", amount, { order_id: "TEST-ORDER-" + currency, currency });
  }
  event(db, "END-FEE", "fee", 10, { occurred_at: period.end, recorded_at: period.end });
  const r = report(db);
  assert.equal(balance(r, "USD", "provider-clearing").closing_minor, "900");
  assert.equal(balance(r, "EUR", "provider-clearing").closing_minor, "800");
  assert.equal(balance(r, "GBP", "provider-clearing").closing_minor, "1080");
  assert.throws(() => sandboxReports(db, { start: period.end, end: period.start }));
});

test("synthetic backup restores a read-only database with identical reports", t => {
  const db = dbFor(t);
  workflow(db);
  const directory = mkdtempSync(join(tmpdir(), "onocra-com03-"));
  const path = join(directory, "synthetic-backup.sqlite");
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  db.prepare("VACUUM INTO ?").run(path);
  const restored = new DatabaseSync(path, { readOnly: true });
  try {
    assert.equal(restored.prepare("PRAGMA integrity_check").get().integrity_check, "ok");
    assert.deepEqual(report(restored), report(db));
    assert.throws(() => restored.exec("DELETE FROM commerce_events"));
  } finally {
    restored.close();
  }
});
