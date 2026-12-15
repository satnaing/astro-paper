# COM-02 — Central product and pricing registry

COM-01 architecture reference: ONOCRA_COMMERCIAL_ARCHITECTURE_V1.md.

This batch adds pure server contracts and tests. It creates no checkout route, order, database, provider adapter, email or entitlement. No client or public page imports the registry. No payment is possible, including sandbox payment.

## Initial registry

- EAI-T01–T04: protected, free foundation courses, no account or checkout.
- EAI-T02: An Introduction to Ethical Boundaries (approved free-access direction; public title update is a separate editorial change).
- EAI-T05: advanced course concept, 60-minute proposed duration, pricing undecided.
- EAI-P01–P03: three practical download concepts, pricing undecided. The existing page's indicative amounts are not approved prices and are intentionally not migrated.
- Further intermediate courses and downloads can be registered after their scope and title are confirmed. Essential safety guidance remains free outside commerce.

All eight rows are metadata/editorial previews, not release authorizations. They do not replace D&G's independent content-quality and release controls. German catalogue wording and the T05 duration remain subject to editorial review.

## Contract

One current record per SKU. Each row has an integer product version, EN/DE title and description, course/download channel and level, access, one-time/no billing, market, format and course duration. Paid rows have one independent price slot per permitted market: US/USD, UK/GBP, DE/EUR. Amounts are positive integer minor units (or null while pending); no FX conversion. Price versions and dated effective windows are independent per market.

Editorial and commercial approval references are tied to product revision; price approval references additionally bind market, amount, currency, price version, tax treatment and effective interval. Approval references are structural only in COM-02, not evidence of authentic approval or non-revocation. Future persistence must enforce immutable historical versions and check current authorization, audit history and revocation.

For paid preflight, require approved product, valid approved effective price, resolved tax classification and display, merchant identity, terms and refund versions, delivery version, access period and accessibility approval reference. Private asset and provider identifiers belong in separate server storage. A trusted server mapping must match environment, merchant account, product/price reference, SKU, version, market, currency and amount. The mapping list is empty in this batch. Matching references is not provider verification.

Buyer input is exactly SKU, market and language. The server must resolve authoritative prices; client amounts, currency and provider mapping are rejected. Market selection alone is not tax evidence. A future authenticated adult-buyer flow, approved legal disclosures, provider-calculated final total, verified approval store, quote expiry, immutable order snapshot and payment verification are required before checkout.

`assessPurchase` reports free-bypass or held only. Free bypass is not publication approval; existing free delivery does not depend on this service. Even all structurally matching synthetic prerequisites only produce a held result with preflightReady=true. There is no environment-variable override. No quote, payable amount, redirect or order is created.

`cataloguePreview` is an allowlisted projection of public metadata. All price fields are suppressed at this phase. It does not publish a route and must not be used as an authoritative payable amount.

## Verification

Run `node --test tests/commerce/catalogue.test.mjs`. Standard CI runs this before the site build. Fixtures are synthetic only; the registry has no approved amount or provider mapping. No private asset, manuscript, credentials or customer data is stored.

Next: COM-03 separate persistence and reconciliation schema, isolated test data and read-only reporting. No production D1 migration, checkout, provider activation, tax or refund policy approval is implicit in this batch.
