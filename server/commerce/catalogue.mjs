// COM-02: server-only catalogue contract. No HTTP route or provider call.
export const MARKET_CURRENCY = Object.freeze({
  US: "USD",
  UK: "GBP",
  DE: "EUR",
});

export const COMMERCE_PHASE = Object.freeze({
  checkout: false,
  sandboxPayments: false,
  livePayments: false,
});

// These established foundation courses must never enter paid checkout.
const FREE_FOUNDATIONS = new Set([
  "EAI-T01",
  "EAI-T02",
  "EAI-T03",
  "EAI-T04",
]);
const LANGUAGES = ["en", "de"];
const text = value => typeof value === "string" && value.trim().length > 0;
const version = value => Number.isSafeInteger(value) && value > 0;
const object = value =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value);
const hasMarket = market =>
  typeof market === "string" && Object.hasOwn(MARKET_CURRENCY, market);
const instant = value =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) &&
  Number.isFinite(Date.parse(value)) &&
  new Date(value).toISOString() === value;

function requireField(condition, field) {
  if (!condition) throw new TypeError("Invalid catalogue field: " + field);
}

function bilingual(value) {
  return object(value) && LANGUAGES.every(lang => text(value[lang]));
}

// Approval evidence is a reference bound to an immutable record revision.
// Its authenticity and revocation must be checked by the future approval store.
function revisionApproval(approval, record) {
  return (
    object(approval) &&
    text(approval.reference) &&
    approval.sku === record.sku &&
    approval.version === record.version
  );
}

function priceApproval(approval, record, market, price) {
  return (
    revisionApproval(approval, record) &&
    approval.market === market &&
    approval.priceVersion === price.version &&
    approval.amountMinor === price.amountMinor &&
    approval.currency === price.currency &&
    approval.taxClassification === price.taxClassification &&
    approval.taxDisplay === price.taxDisplay &&
    approval.effectiveFrom === price.effectiveFrom &&
    approval.effectiveUntil === price.effectiveUntil
  );
}

function validatePrice(record, market, price) {
  requireField(object(price), "price");
  requireField(price.currency === MARKET_CURRENCY[market], "currency");
  requireField(version(price.version), "price version");
  requireField(
    price.amountMinor === null ||
      (Number.isSafeInteger(price.amountMinor) && price.amountMinor > 0),
    "amountMinor"
  );
  requireField(
    price.taxClassification === null || text(price.taxClassification),
    "tax classification"
  );
  requireField(
    [null, "inclusive", "exclusive"].includes(price.taxDisplay),
    "tax display"
  );
  requireField(
    price.effectiveFrom === null || instant(price.effectiveFrom),
    "effectiveFrom"
  );
  requireField(
    price.effectiveUntil === null ||
      (instant(price.effectiveUntil) &&
        instant(price.effectiveFrom) &&
        price.effectiveUntil > price.effectiveFrom),
    "effectiveUntil"
  );
  requireField(
    price.approval === null ||
      (price.amountMinor !== null &&
        priceApproval(price.approval, record, market, price)),
    "price approval revision"
  );
}

export function validateCatalogue(records) {
  requireField(Array.isArray(records), "records");
  const seen = new Set();
  for (const record of records) {
    requireField(object(record), "record");
    requireField(
      typeof record.sku === "string" &&
        /^[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+$/.test(record.sku) &&
        !seen.has(record.sku),
      "unique SKU"
    );
    seen.add(record.sku);
    requireField(version(record.version), "product version");
    requireField(bilingual(record.title), "title");
    requireField(bilingual(record.description), "description");
    requireField(["course", "download"].includes(record.kind), "kind");
    requireField(
      record.channel ===
        (record.kind === "course" ? "central-dg" : "digital-parenting"),
      "channel"
    );
    requireField(
      ["foundation", "intermediate", "advanced", "practical"].includes(
        record.level
      ),
      "level"
    );
    requireField(
      ["free", "paid"].includes(record.access) &&
        (!(record.level === "foundation" || FREE_FOUNDATIONS.has(record.sku)) ||
          record.access === "free"),
      "access"
    );
    requireField(
      record.billing === (record.access === "free" ? "none" : "one-time"),
      "billing"
    );
    requireField(
      ["editorial-preview", "approved", "suspended"].includes(record.status),
      "status"
    );
    requireField(
      Array.isArray(record.markets) &&
        record.markets.length > 0 &&
        record.markets.every(hasMarket) &&
        new Set(record.markets).size === record.markets.length,
      "markets"
    );
    requireField(
      Array.isArray(record.languages) &&
        record.languages.length === LANGUAGES.length &&
        LANGUAGES.every(lang => record.languages.includes(lang)),
      "languages"
    );
    requireField(text(record.format), "format");
    requireField(
      record.kind === "course"
        ? version(record.durationMinutes)
        : record.durationMinutes === null,
      "duration"
    );
    requireField(
      record.accessPeriod === null || text(record.accessPeriod),
      "access period"
    );
    requireField(
      record.editorialApproval === null ||
        revisionApproval(record.editorialApproval, record),
      "editorial approval revision"
    );
    requireField(
      record.commercialApproval === null ||
        revisionApproval(record.commercialApproval, record),
      "commercial approval revision"
    );
    for (const field of ["termsVersion", "merchantIdentity", "refundPolicyVersion", "deliveryVersion", "accessibilityApproval"]) {
      requireField(record[field] === null || text(record[field]), field);
    }
    requireField(object(record.prices), "prices");
    if (record.access === "free") {
      requireField(
        Object.keys(record.prices).length === 0 &&
          record.commercialApproval === null &&
          record.requiresAccount === false,
        "free bypass"
      );
    } else {
      requireField(
        record.requiresAccount === false &&
          Object.keys(record.prices).length === record.markets.length &&
          record.markets.every(market => Object.hasOwn(record.prices, market)),
        "paid price slots"
      );
      for (const market of record.markets) {
        validatePrice(record, market, record.prices[market]);
      }
    }
  }
  return true;
}

export function freezeCatalogue(records) {
  validateCatalogue(records);
  const freeze = value => {
    if (value && typeof value === "object") {
      for (const child of Object.values(value)) freeze(child);
      Object.freeze(value);
    }
    return value;
  };
  return freeze(structuredClone(records));
}

// Public metadata projection only. Never expose approvals, private provider
// mappings or unapproved amounts. This release exposes no payable price.
export function cataloguePreview(record, language) {
  if (!LANGUAGES.includes(language)) return null;
  return {
    sku: record.sku,
    version: record.version,
    kind: record.kind,
    channel: record.channel,
    level: record.level,
    access: record.access,
    title: record.title[language],
    description: record.description[language],
    format: record.format,
    durationMinutes: record.durationMinutes,
    markets: [...record.markets],
    status: record.status,
    price: null,
    checkoutAvailable: false,
  };
}

// Only trusted server code supplies a registry, clock and provider mapping.
// The buyer supplies exactly SKU, market and language. No amount or currency.
export function assessPurchase(
  request,
  { records, mapping = null, environment = "sandbox", now = Date.now() } = {}
) {
  const held = (reason, preflightReady = false) => ({
    decision: "held",
    reason,
    preflightReady,
    checkoutAllowed: false,
  });
  if (
    !object(request) ||
    Object.keys(request).length !== 3 ||
    !["sku", "market", "language"].every(key => Object.hasOwn(request, key)) ||
    !text(request.sku) ||
    !hasMarket(request.market) ||
    !LANGUAGES.includes(request.language)
  ) {
    return held("invalid-request");
  }
  try {
    validateCatalogue(records);
  } catch {
    return held("invalid-registry");
  }
  const record = records.find(item => item.sku === request.sku);
  if (!record) return held("unknown-sku");
  if (
    !record.markets.includes(request.market) ||
    !record.languages.includes(request.language)
  ) {
    return held("market-or-language-unavailable");
  }
  if (record.access === "free") {
    // Not release authorization: the existing editorial/public route decides
    // whether content is published. Commerce must never block free access.
    return {
      decision: "free-bypass",
      reason: "no-payment-required",
      preflightReady: false,
      checkoutAllowed: false,
    };
  }
  if (
    record.status !== "approved" ||
    !revisionApproval(record.editorialApproval, record) ||
    !revisionApproval(record.commercialApproval, record)
  ) {
    return held("product-approval-required");
  }
  const price = record.prices[request.market];
  if (
    price.amountMinor === null ||
    !priceApproval(price.approval, record, request.market, price)
  ) {
    return held("price-approval-required");
  }
  if (!text(price.taxClassification) || price.taxDisplay === null) {
    return held("tax-treatment-required");
  }
  if (
    !Number.isFinite(now) ||
    price.effectiveFrom === null ||
    now < Date.parse(price.effectiveFrom) ||
    (price.effectiveUntil !== null && now >= Date.parse(price.effectiveUntil))
  ) {
    return held("price-not-effective");
  }
  if (
    ![
      record.termsVersion,
      record.merchantIdentity,
      record.refundPolicyVersion,
      record.deliveryVersion,
      record.accessibilityApproval,
      record.accessPeriod,
    ].every(text)
  ) {
    return held("commercial-disclosures-required");
  }
  // Separate server-held mapping; do not trust provider references from buyers.
  if (
    !["sandbox", "live"].includes(environment) ||
    !object(mapping) ||
    mapping.environment !== environment ||
    mapping.sku !== record.sku ||
    mapping.productVersion !== record.version ||
    mapping.market !== request.market ||
    mapping.priceVersion !== price.version ||
    mapping.currency !== price.currency ||
    mapping.amountMinor !== price.amountMinor ||
    ![mapping.provider, mapping.accountRef, mapping.productRef, mapping.priceRef].every(text)
  ) {
    return held("provider-mapping-required");
  }
  // Structural readiness is not verified authorization, a quote, an order or
  // permission to charge. No setting/environment variable can enable checkout
  // in COM-02. Adult buyer, final tax total and legal checks remain future gates.
  return held("phase-disabled", true);
}
