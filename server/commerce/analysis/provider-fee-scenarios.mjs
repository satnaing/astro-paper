// COM-04A research-only arithmetic, reviewed 2026-12-16.
// Not an approved merchant fee schedule, payable quote or production input.
// The illustrative amount is the assumed fee base, with no tax/FX/payout
// costs or refunds included. No price is assigned to any ONOCRA SKU.
const freeze = value => {
  if (value && typeof value === "object") {
    for (const child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
};

export const FEE_SCENARIOS = freeze({
  "paddle-usd-standard-illustration": {
    currency: "USD",
    components: [{ basisPoints: 500, fixedMinor: 50 }],
    reference: "https://www.paddle.com/pricing",
    caveat: "Separate pricing for transactions under USD 10; obtain a quote.",
  },
  "gumroad-usd-direct-card-illustration": {
    currency: "USD",
    components: [
      { basisPoints: 1000, fixedMinor: 50 },
      { basisPoints: 290, fixedMinor: 30 },
    ],
    reference: "https://gumroad.com/help/article/66-gumroads-fees",
    caveat: "Illustrative direct platform and card fees; excludes tax and FX.",
  },
  "safepay-pkr-international-card-illustration": {
    currency: "PKR",
    components: [{ basisPoints: 320, fixedMinor: 3000 }],
    reference: "https://safepay.pk/pricing",
    caveat: "Assumed PKR charge basis; not USD, GBP or EUR settlement economics.",
  },
});

export function estimateIllustrativeFee({ scenarioId, currency, amountMinor }) {
  if (
    typeof scenarioId !== "string" ||
    !Object.hasOwn(FEE_SCENARIOS, scenarioId)
  ) {
    throw new TypeError("Unknown illustration");
  }
  const scenario = FEE_SCENARIOS[scenarioId];
  if (currency !== scenario.currency) {
    throw new TypeError("Cross-currency illustration not permitted");
  }
  if (
    !Number.isSafeInteger(amountMinor) ||
    amountMinor <= 0 ||
    amountMinor > 1000000000
  ) {
    throw new TypeError("Use positive integer minor units");
  }
  // Round each illustrated fee component to the nearest minor unit, half up.
  // This is a modelling convention, not a verified provider rounding rule.
  const feeMinor = scenario.components.reduce(
    (sum, component) =>
      sum +
      Math.floor((amountMinor * component.basisPoints + 5000) / 10000) +
      component.fixedMinor,
    0
  );
  return {
    scenarioId,
    currency,
    amountMinor,
    feeMinor,
    afterIllustrativeFeeMinor: amountMinor - feeMinor,
    effectiveFeeBasisPoints: Math.floor(
      (feeMinor * 10000 + Math.floor(amountMinor / 2)) / amountMinor
    ),
    notPayableQuote: true,
    caveat: scenario.caveat,
  };
}
