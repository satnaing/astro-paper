import assert from "node:assert/strict";
import test from "node:test";
import {
  assessPurchase,
  cataloguePreview,
  COMMERCE_PHASE,
  freezeCatalogue,
  MARKET_CURRENCY,
  validateCatalogue,
} from "../../server/commerce/catalogue.mjs";
import {
  CATALOGUE,
  PROVIDER_MAPPINGS,
} from "../../server/commerce/registry.mjs";

const request = (sku, market = "UK", language = "en") => ({
  sku,
  market,
  language,
});
const production = input => assessPurchase(input, { records: CATALOGUE });
const now = Date.parse("2030-06-01T00:00:00.000Z");

// Fictional test data only; not a proposed price or actual merchant mapping.
function fixture() {
  const record = structuredClone(
    CATALOGUE.find(item => item.sku === "EAI-T05")
  );
  Object.assign(record, {
    sku: "TEST-COURSE",
    status: "approved",
    termsVersion: "test-terms",
    merchantIdentity: "Synthetic merchant",
    refundPolicyVersion: "test-refund",
    deliveryVersion: "test-delivery",
    accessibilityApproval: "test-accessibility",
    accessPeriod: "test-period",
  });
  const approval = {
    sku: record.sku,
    version: record.version,
    reference: "synthetic-only",
  };
  record.editorialApproval = { ...approval };
  record.commercialApproval = { ...approval };
  const price = record.prices.UK;
  Object.assign(price, {
    amountMinor: 123,
    taxClassification: "synthetic-tax",
    taxDisplay: "inclusive",
    effectiveFrom: "2030-01-01T00:00:00.000Z",
    effectiveUntil: "2031-01-01T00:00:00.000Z",
  });
  function approvePrice() {
    price.approval = {
      ...approval,
      market: "UK",
      priceVersion: price.version,
      amountMinor: price.amountMinor,
      currency: price.currency,
      taxClassification: price.taxClassification,
      taxDisplay: price.taxDisplay,
      effectiveFrom: price.effectiveFrom,
      effectiveUntil: price.effectiveUntil,
    };
  }
  approvePrice();
  const mapping = {
    environment: "sandbox",
    sku: record.sku,
    productVersion: record.version,
    market: "UK",
    priceVersion: price.version,
    currency: "GBP",
    amountMinor: 123,
    provider: "synthetic-provider",
    accountRef: "test-account",
    productRef: "test-product",
    priceRef: "test-price",
  };
  const assess = (overrides = {}) =>
    assessPurchase(request(record.sku), {
      records: [record],
      mapping,
      now,
      ...overrides,
    });
  return { record, price, mapping, assess, approvePrice };
}

test("registry contains four free foundations and four held paid concepts", () => {
  assert.equal(validateCatalogue(CATALOGUE), true);
  assert.equal(CATALOGUE.length, 8);
  assert.deepEqual(
    CATALOGUE.filter(item => item.access === "free").map(item => item.sku),
    ["EAI-T01", "EAI-T02", "EAI-T03", "EAI-T04"]
  );
  assert.equal(
    CATALOGUE.find(item => item.sku === "EAI-T02").title.en,
    "An Introduction to Ethical Boundaries"
  );
  assert.equal(CATALOGUE.filter(item => item.access === "paid").length, 4);
  assert.deepEqual(PROVIDER_MAPPINGS, []);
  assert.ok(Object.isFrozen(CATALOGUE));
  for (const item of CATALOGUE.filter(item => item.access === "paid")) {
    assert.equal(item.status, "editorial-preview");
    assert.equal(item.commercialApproval, null);
    assert.equal(item.billing, "one-time");
    for (const [market, currency] of Object.entries(MARKET_CURRENCY)) {
      const price = item.prices[market];
      assert.equal(price.currency, currency);
      assert.equal(price.amountMinor, null);
      assert.equal(price.approval, null);
      assert.ok(Object.isFrozen(price));
      assert.deepEqual(production(request(item.sku, market)), {
        decision: "held",
        reason: "product-approval-required",
        preflightReady: false,
        checkoutAllowed: false,
      });
    }
  }
});

test("free foundations bypass commerce across all markets and languages", () => {
  for (const item of CATALOGUE.filter(item => item.access === "free")) {
    assert.equal(item.requiresAccount, false);
    assert.deepEqual(item.prices, {});
    for (const market of item.markets) {
      for (const language of item.languages) {
        assert.deepEqual(
          assessPurchase(request(item.sku, market, language), {
            records: CATALOGUE,
            environment: "offline",
          }),
          {
            decision: "free-bypass",
            reason: "no-payment-required",
            preflightReady: false,
            checkoutAllowed: false,
          }
        );
      }
    }
  }
});

test("protected T02 and foundation records cannot be moved into paid access", () => {
  const records = structuredClone(CATALOGUE);
  const t02 = records.find(item => item.sku === "EAI-T02");
  t02.level = "advanced";
  t02.access = "paid";
  t02.billing = "one-time";
  t02.prices = structuredClone(fixture().record.prices);
  assert.throws(() => validateCatalogue(records), /access/);
});

test("public preview hides all prices and sensitive control references", () => {
  const { record } = fixture();
  const preview = cataloguePreview(record, "de");
  assert.equal(preview.price, null);
  assert.equal(preview.checkoutAvailable, false);
  assert.equal(preview.title, record.title.de);
  for (const key of [
    "prices", "editorialApproval", "commercialApproval",
    "merchantIdentity", "deliveryVersion", "termsVersion",
  ]) {
    assert.equal(Object.hasOwn(preview, key), false);
  }
  assert.equal(cataloguePreview(record, "fr"), null);
});

test("client cannot submit amount, provider mapping, alternate currency or unknown market", () => {
  const base = request("EAI-T05");
  for (const input of [
    null,
    [],
    { ...base, amountMinor: 1 },
    { ...base, currency: "USD" },
    { ...base, mapping: "forged" },
    { ...base, market: "PK" },
    { ...base, market: "__proto__" },
    { ...base, language: "fr" },
    { sku: "EAI-T05", market: "UK" },
  ]) {
    assert.equal(production(input).reason, "invalid-request");
  }
  assert.equal(production(request("UNKNOWN-SKU")).reason, "unknown-sku");
  assert.equal(assessPurchase(base).reason, "invalid-registry");
});

test("malformed prices, duplicate SKU, subscription and mutable copy rejected or isolated", () => {
  const { record } = fixture();
  assert.throws(() => validateCatalogue([record, record]), /unique SKU/);
  for (const amount of [0, -1, 1.5, "123", Number.MAX_SAFE_INTEGER + 1]) {
    const bad = structuredClone(record);
    bad.prices.UK.amountMinor = amount;
    assert.throws(() => validateCatalogue([bad]), /amountMinor/);
  }
  const wrongCurrency = structuredClone(record);
  wrongCurrency.prices.UK.currency = "EUR";
  assert.throws(() => validateCatalogue([wrongCurrency]), /currency/);
  const subscription = structuredClone(record);
  subscription.billing = "subscription";
  assert.throws(() => validateCatalogue([subscription]), /billing/);
  const frozen = freezeCatalogue([record]);
  record.title.en = "Changed";
  assert.notEqual(frozen[0].title.en, record.title.en);
  assert.ok(Object.isFrozen(frozen[0].prices.UK.approval));
});

test("all approvals and exact version-bound prices are required", () => {
  const a = fixture();
  a.record.editorialApproval = null;
  assert.equal(a.assess().reason, "product-approval-required");
  const b = fixture();
  b.record.commercialApproval = null;
  assert.equal(b.assess().reason, "product-approval-required");
  const c = fixture();
  c.price.approval = null;
  assert.equal(c.assess().reason, "price-approval-required");
  const d = fixture();
  d.price.amountMinor++;
  assert.equal(d.assess().reason, "invalid-registry");
  const e = fixture();
  e.record.version++;
  assert.equal(e.assess().reason, "invalid-registry");
  const f = fixture();
  f.price.version++;
  assert.equal(f.assess().reason, "invalid-registry");
});

test("unresolved tax, future/expired prices and missing disclosures hold", () => {
  const a = fixture();
  a.price.taxClassification = null;
  a.approvePrice();
  assert.equal(a.assess().reason, "tax-treatment-required");
  const b = fixture();
  b.price.taxDisplay = null;
  b.approvePrice();
  assert.equal(b.assess().reason, "tax-treatment-required");
  const c = fixture();
  assert.equal(c.assess({ now: Date.parse("2029-01-01") }).reason, "price-not-effective");
  assert.equal(c.assess({ now: Date.parse("2031-01-01") }).reason, "price-not-effective");
  const d = fixture();
  d.record.refundPolicyVersion = null;
  assert.equal(d.assess().reason, "commercial-disclosures-required");
});

test("provider mapping must match environment, SKU, market, amount and versions", () => {
  const a = fixture();
  assert.equal(a.assess({ mapping: null }).reason, "provider-mapping-required");
  for (const override of [
    { environment: "live" },
    { sku: "WRONG-SKU" },
    { productVersion: 2 },
    { market: "US" },
    { currency: "EUR" },
    { amountMinor: 124 },
    { priceVersion: 2 },
    { accountRef: "" },
  ]) {
    assert.equal(
      a.assess({ mapping: { ...a.mapping, ...override } }).reason,
      "provider-mapping-required"
    );
  }
  assert.equal(a.assess({ environment: "live" }).reason, "provider-mapping-required");
});

test("even fully matching synthetic sandbox and live preflight never enable checkout", () => {
  const a = fixture();
  for (const environment of ["sandbox", "live"]) {
    assert.deepEqual(
      a.assess({ environment, mapping: { ...a.mapping, environment } }),
      {
        decision: "held",
        reason: "phase-disabled",
        preflightReady: true,
        checkoutAllowed: false,
      }
    );
  }
  assert.deepEqual(COMMERCE_PHASE, {
    checkout: false,
    sandboxPayments: false,
    livePayments: false,
  });
});
