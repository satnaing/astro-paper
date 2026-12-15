# ONOCRA Commercial Architecture V1.0 — COM-01

Status: proposed architecture; not a payment implementation or legal clearance.
Production commerce: OFF. Test payments: OFF until separately approved.
Initial markets: US, UK, DE. Languages: EN, DE. Currencies: USD, GBP, EUR.

## Principles

- T02 and other designated foundation learning remain free, without checkout or forced registration. Essential safeguarding information stays free.
- Intermediate and advanced courses may carry modest, explicitly approved one-time prices. No automatic subscription at launch.
- Central D&G delivers training; Digital Parenting Hub offers separate practical digital products. Both consume one central commerce service. Third-party device seller links remain separate; ONOCRA is not the device merchant.
- No purchase contract with children: adult buyer flow; do not collect children's details, worksheet answers or learning history for payment.
- Public catalogue and previews are separate from private deliverables. No paid file or full manuscript in public Git history, static Astro output, client bundles or public storage.
- No live checkout, merchant onboarding, credentials, charges or production database migration in this batch.

## Components and boundaries

| Component | Proposed role |
| --- | --- |
| Astro EN/DE | Shared product card, price display, checkout status, terms, account-free recovery entry |
| Server catalogue | Authoritative versioned SKU, price, currency, market, access, tax treatment, release approval |
| Cloudflare Pages Functions | Server-only quote, order creation, provider adapter, webhook verification, recovery and entitlement checks |
| Separate commerce D1 | Orders, verified events, entitlements, adjustments, settlement reconciliation and audit |
| Private R2 or equivalent | Versioned content accessible only after authorization; no public bucket or permanent URL |
| Hosted payment provider | Card entry, payment verification, authentication, applicable buyer tax and receipt according to contract |
| Transactional email | Order and access notices via existing email infrastructure, separated from marketing consent |
| Admin | Role-limited catalogue, sales, refunds, settlement, access and exception review |

Use a separate commerce database and storage bindings, not review feedback or subscription tables. Verify actual platform limits and transaction semantics in sandbox. Secrets in Cloudflare environment bindings; separate test/live accounts, keys, URLs and datasets. No card number, CVC or full payment instrument stored or logged by ONOCRA.

## Catalogue contract

Stable SKU and version; course/download kind; foundation/free or intermediate/advanced access; EN/DE names, descriptions, previews; eligible markets; product format, duration, accessibility, delivery and access period; currency-specific integer minor-unit price; tax classification and inclusion; merchant identity; terms/version; provider product/price mapping; asset version and checksum (private mapping only); editorial and commercial approvals; effective dates; refund handling.

Prices are independently approved in GBP/USD/EUR; no automatic FX pricing. Null/unapproved prices or unresolved tax classification block checkout. Public display is not an authority for payable amount. Free items bypass commerce entirely. For existing EAI-P01–P03 indicative prices, migrate only after review, not automatic activation. T05 and intermediate course prices remain undecided.

## Purchase and delivery

1. Buyer selects a market and sees language, SKU, access period, one-time price, tax and seller identity, terms, applicable cancellation and refund information, support and preview. Buyer market selection is not sufficient for tax determination.
2. Server verifies availability, editorial/commercial approval, buyer market, configuration and price; creates expiring quote and unique order reference. Reject client-supplied amounts and unauthorized SKUs.
3. Redirect to approved hosted checkout with immutable server-side product/price mapping and order reference. Final total and currency must be clear before commitment. No marketing opt-in as purchase condition.
4. Return page shows pending until server confirmation. Verify webhook signature over raw payload per provider spec, timestamp/replay rules, environment, event type, merchant account, transaction, order, SKU, amount/currency and final state; use provider API where needed. Store unique event ID and process idempotently. Do not treat redirect, email or client claims as payment confirmation.
5. Atomically record payment and entitlement (or use durable transactional outbox/retry); mail receipt or provider receipt reference and a secure access/recovery route. Repeated webhooks and email retries must not duplicate entitlements or charges.
6. Adult buyer authenticates through short-lived single-use email token (store hash, expire, rate-limit, rotate). Entitlement checks happen server-side for every protected resource. Private file streaming or short-lived scoped access. No promises of perfect copy prevention.
7. Refunds, partial refunds and disputes are separately recorded; adjust entitlements under documented policy and law, preserve evidence, notify buyer, retry failed notifications. Never revoke for an unrelated event or automatically revoke every partial refund.

Suggested states: order pending -> paid / failed / expired; adjustments recorded independently (partial/full refund, dispute open/won/lost); entitlement active/suspended/revoked/expired. Unknown or conflicting events quarantine for investigation. Paid but undelivered orders get prioritized recovery and support. Global kill switch prevents new purchases without blocking legitimate existing access or refund support.

## Financial control model

Proposed records: catalogue_versions, price_versions, orders, order_lines, payment_events, payment_transactions, entitlements, access_tokens, adjustments, payout_batches, payout_lines, ledger_entries, admin_audit, delivery_outbox.

Store monetary values as integer minor units with explicit currency, UTC dates, provider references and immutable original prices/terms. Do not mix currencies or overwrite historical events. Ledger distinguishes customer gross, discounts, indirect taxes, provider fees, refunds, chargebacks, net receivable, payouts, FX and bank fees; recognition and tax treatment depend on legal seller/MoR contract and accountant review. Use balanced entries and linked reversals; do not silently backfill fabricated amounts.

Admin reports: per SKU, market, currency, period, order and payout; opening provider receivable + movements = closing balance; payout statement to bank reconciliation; unmatched items, duplicate events, missing fees, pending refunds, aged receivables and paid-undelivered orders. Restrict export and redact customer data; export transaction/payout CSV with totals. Confirm provider receipt issuer; ONOCRA order confirmation must not be represented as a second tax invoice.

Roles: catalogue editor, commercial approver, support/refund operator, finance reconciler, read-only auditor; small-team compensating controls documented. MFA, least privilege, CSRF protection on browser admin actions, append-only audit trail of actor, action, reason, old/new reference and time. No credential or PII exposure in public logs. Define retention, deletion, backup and recovery policy; legal record retention may limit erasure.

## Provider evaluation (not selected)

Paddle publishes support for digital products including courses and downloads and markets its service to Pakistan-based businesses. Confirm ONOCRA legal entity, bank payout, KYB, actual permitted products, price floor, fee schedule for low-value transactions, currency and tax display, consumer support, refunds, chargebacks, settlement currency, holds, export and webhook behavior before selection. Stripe's published direct-account country list must be checked for the actual legal entity; Pakistan is not listed at review. Do not circumvent country restrictions. Compare eligible providers; avoid irreversible coupling. Merchant of record can handle specified buyer taxes under contract but does not remove ONOCRA's own income, business, local tax, data and reporting duties.

Official references (reviewed 2026-12-16):
- https://www.paddle.com/billing/pakistan
- https://developer.paddle.com/get-started/how-paddle-works/digital-products/
- https://www.paddle.com/pricing
- https://stripe.com/global
- https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02011L0083-20260927

Paddle advertises standard 5% + USD 0.50 and invites contact for prices below USD 10; example USD 1.99 fee approximately USD 0.60 (30% before tax/other adjustments) under that illustrative rate only. Obtain actual commercial terms. Consider optional bundles, never forced extras or an increase to the free tier.

UK/EU immediate digital supply may require affirmative express consent and acknowledgment of cancellation consequences plus durable confirmation; do not use blanket no-refund language or waive statutory remedies. Confirm product-specific digital-content vs service classification, German language disclosures and button wording, US state rules and accessibility, privacy, tax, seller identity and Pakistan obligations before launch.

## Implementation gates

| Batch | Deliverable | Gate |
| --- | --- | --- |
| COM-01 | Architecture decision record | Owner review; no runtime change |
| COM-02 | Provider-neutral catalogue schema, server contracts, disabled feature gates, synthetic fixtures | Unit tests, normal CI; no payment secrets |
| COM-03 | Separate D1 schema, ledger, audit, admin read-only test reports | Isolated sandbox migration, reconciliation and restore tests |
| COM-04 | Approved provider adapter and hosted sandbox checkout | Verify provider eligibility, contract and low-price economics |
| COM-05 | Verified events, entitlements, private delivery and transactional email | Replay, tamper, concurrency and recovery tests |
| COM-06 | EN/DE customer journey, terms and admin/refund controls | Accessible browser tests, legal/editorial/finance sign-off |
| COM-07 | Production pilot of one low-value SKU | Separate explicit owner approval, kill switch, confirmed settlement |

Tests must cover free accessibility when commerce is down; unapproved price and currency rejection; duplicate submissions; forged, replayed, out-of-order and cross-environment events; declined, abandoned, late and successful payments; wrong order or amount; duplicate receipt; private URL guessing; entitlement expiry; refunds and disputes; tax-inclusive totals; payout/FX reconciliation; email failure; authorized export; mobile/dark mode/EN/DE accessibility. No real money before explicit production approval.

## Approval boundaries

The provider, legal entity, price points, tax handling, access duration, refund terms, credentials, live checkout, live database migrations, email delivery changes and pilot SKU all require separate approval. Existing free material and device comparisons remain unaffected.
