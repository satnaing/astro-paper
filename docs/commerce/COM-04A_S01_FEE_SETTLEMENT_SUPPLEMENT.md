# COM-04A-S01 — Fee model and settlement controls supplement

Reviewed: 2026-12-16. Complementary to the provider evaluation in PR #99; does not supersede its conditional shortlist, selection gate or owner approval. No provider selected, contacted, onboarded or connected. No price approval or payment activation.

## Additional settlement evidence

- Paddle describes monthly minimum payouts of 100 in USD/GBP/EUR balance currency, including Payoneer or wire. Its documentation notes applicable USD/EUR/GBP 15 international SWIFT costs and possible payout currency-conversion margin up to 1.5%. Its current terms additionally describe sale-side FX margins and, for chargebacks/pre-chargeback alerts, fees up to 20 USD/GBP/EUR plus relevant refund/dispute costs. These can materially exceed the margin on a low-value order. Confirm actual agreed terms, applicable fees, tax basis and treatment of refunded original fees.
- Payoneer's HBL announcement describes eligible Pakistani withdrawals into HBL and conversion to PKR. This is evidence for a possible settlement path, not automatic eligibility of an ONOCRA entity or a Payoneer/NayaPay transfer. Payoneer's public pricing also describes an account-type-dependent USD 29.95 annual fee subject to a receipt threshold and account terms. Obtain real account-specific receiving, withdrawal, FX and recurring fees. A small launch cannot assume free settlement.
- Payoneer's Checkout page specifies eligible US/Hong Kong entities. Its Payment Request terms exclude consumer retail sales; do not substitute B2B requests for consumer product checkout. An eligible Paddle-to-Payoneer payout route is distinct from a consumer payment gateway.
- NayaPay Business documents global invoice receipt through remittance partners. Do not infer support for automated multi-currency card checkout or a direct Paddle/Payoneer payout into a NayaPay wallet. Verify business account eligibility, recipient ownership, commercial-remittance purpose, fees, limits, reporting and the exact partner route. NayaPay remains a conditional rail rather than a selected webshop gateway.
- Safepay's current services agreement specifically states funds in its settlement account are available in PKR and the acquiring bank's rate applies to foreign-currency transactions. Its pricing page lists 2.9% + PKR 30 domestic card pricing, 0.3 percentage-point international-card surcharge, and PKR 3,000 per dispute. Although multiple purchase currencies are advertised, a Pakistan merchant must verify actual enabled USD/GBP/EUR presentment, international card processing, minimum, precise fee base (including fee taxes), refund charges, settlement rate and details. It is a PSP alternative, not an established MoR.
- Gumroad's payout docs specifically exclude Payoneer as an alternative payout method; Pakistan-based eligible bank payouts are in PKR. The detailed fee page describes separate direct platform and card components. Review actual checkout and payout terms before any selection.

## Research-only synthetic fee model

The isolated `server/commerce/analysis/provider-fee-scenarios.mjs` helper models three explicitly labelled illustrations. It is not an approved fee schedule or a quote and has no checkout consumers. It rejects mismatched currencies, unknown scenarios and invalid minor-unit amounts. Percentage components are rounded half up to the nearest minor unit as a modelling convention; actual provider fee bases and rounding are not verified. The amount is a hypothetical fee base, no tax, payout, FX, refunds, dispute costs or delivery expense included. Residual is not profit.

| Hypothetical USD amount | Paddle headline benchmark | Residual | Gumroad direct card illustration* | Residual |
| --- | --- | --- | --- | --- |
| 0.99 | 0.55 | 0.44 | 0.93 | 0.06 |
| 1.99 | 0.60 | 1.39 | 1.06 | 0.93 |
| 2.99 | 0.65 | 2.34 | 1.19 | 1.80 |
| 4.99 | 0.75 | 4.24 | 1.44 | 3.55 |

**All Paddle rows are below USD 10 and need a separate actual quote.** Its standard 5% + USD 0.50 formula is only a sensitivity benchmark. For example, USD 0.60 of a USD 1.99 fee base represents about 30.15% under the model; approximately 72 such sales would reach a USD 100 threshold only if the entire USD 1.39 residual accrued toward eligible balance with no further deductions. These are not approved SKU prices or forecasts.

* Gumroad comparator uses published direct 10% + USD 0.50 plus separate card processing 2.9% + USD 0.30. Confirm actual arrangements.

Safepay's international card illustration is in PKR and not a directly converted comparison:

| Hypothetical PKR fee base | Fee PKR (3.2% + 30) | % of fee base | Residual PKR |
| --- | --- | --- | --- |
| 300 | 39.60 | 13.20% | 260.40 |
| 500 | 46.00 | 9.20% | 454.00 |
| 750 | 54.00 | 7.20% | 696.00 |
| 1000 | 62.00 | 6.20% | 938.00 |

No cross-currency conversion or automatic price-setting is permitted. Obtain written low-ticket pricing and minimum charges in each launch currency; retain free foundation content regardless of fee economics. Consider optional bundles separately only with owner approval and transparent standalone choices.

## Accounting and launch gates

COM-03 is a synthetic same-currency clearing-ledger prototype. A real provider may convert buyer currency into its account balance and then into payout currency; Payoneer may transfer to a local PKR account, and Safepay/Gumroad may settle PKR. Before a pilot, extend and validate settlement records for transaction and original currency, source-documented exchange rate, provider fee/tax, payout currency and amount, receipt currency and amount, separately evidenced FX/bank charges, one-to-many statement matching and exceptions. No fabricated rate, inferred charge or second sale on transfer between accounts. COM-03's currency restrictions must not be circumvented to book a PKR receipt as USD, GBP or EUR. No D1 deployment or production ledger migrated here.

COM-04A selection remains held until the owner establishes the legal operator type, approved account route and written provider approval of the precise original digital products, low-value commercial terms, minimums, refund/dispute costs, tax/receipt roles, customer locale and fixed currency pricing. Then independently approve test-only integration and isolated D1 verification. No provider mapping or paid price is set; COM-02's hard checkout hold stays unchanged.

Run `node --test tests/commerce/*.test.mjs`; the four new economics tests complement existing catalogue and ledger tests. Standard CI already runs the wildcard. No new dependencies or configuration.

## Official evidence supplement (accessed 2026-12-16)

- Paddle pricing and small-ticket terms: https://www.paddle.com/pricing and https://www.paddle.com/paddle-101
- Paddle payout fee specifics: https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts
- Paddle agreement and dispute terms: https://www.paddle.com/legal/terms
- Payoneer Checkout: https://www.payoneer.com/checkout/
- Payoneer fee schedule: https://www.payoneer.com/pricing/
- Payoneer HBL announcement: https://www.payoneer.com/resources/business/payoneer-partners-with-hbl-bank-to-enable-real-time-withdrawals-for-pakistani-customers/
- Payoneer Payment Request terms: https://pubs.payoneer.com/legal/PayoneerTermsAndConditionsINC_Feb2025.html
- NayaPay international invoices: https://help.nayapay.com/article/327-can-i-accept-international-payments-for-my-invoices
- Safepay settlement agreement: https://safepay.pk/legal/content/services-agreement
- Safepay pricing: https://safepay.pk/pricing
- Gumroad detailed fees: https://gumroad.com/help/article/66-gumroads-fees
- Gumroad payout methods: https://gumroad.com/help/article/13-getting-paid
