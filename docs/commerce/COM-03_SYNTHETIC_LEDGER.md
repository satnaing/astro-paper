# COM-03 — Financial control and accounting foundation (synthetic only)

References: COM-01 architecture and COM-02 catalogue contract.

## Boundaries

This batch adds a separate SQLite schema candidate for future Cloudflare D1 review, fixed read-only report queries and local synthetic tests. It does not create a Cloudflare database, add bindings, change any deployment, apply a migration, open a checkout, connect a provider, or create a public/admin HTTP route. Existing free learning, reviews and newsletter data remain untouched. No real product IDs, customer data, prices, provider credentials, payment or bank records are included. The synthetic tables and fixtures deliberately require TEST-prefixed identities. Do not apply this SQL to the existing review database or production.

## Operational accounting model

An immutable order snapshot stores one SKU, product/price version, market, currency, pre-discount net subtotal, discount, supplied tax, gross total and terms/refund-policy versions. Gross equals subtotal less discount plus supplied tax. One successful capture per order; no card data. Amounts are positive integer minor units, independently reported in USD, GBP or EUR. No FX conversion or tax calculation. One-SKU/one-capture is a deliberate limited model for the future pilot.

Each accepted immutable event produces an exact double-entry operational journal through a read-only view. These are clearing accounts, not conclusions about statutory revenue, VAT/GST obligations, merchant-of-record accounting, or tax invoice requirements. Legal entity, provider contract, accounting policy, revenue recognition and tax determination require separate approval.

| Event | Debit | Credit |
| --- | --- | --- |
| Capture | Provider clearing | Sales clearing (net of supplied tax); tax clearing |
| Refund | Sales clearing; tax clearing | Provider clearing |
| Provider fee | Provider fee clearing | Provider clearing |
| Fee reversal | Provider clearing | Provider fee clearing |
| Chargeback debit | Dispute clearing | Provider clearing |
| Chargeback recovery | Provider clearing | Dispute clearing |
| Payout | Bank in transit | Provider clearing |
| Exact bank confirmation | Bank clearing | Bank in transit |

Refunds link to the original capture with independent gross, net and tax ceilings. Fee/dispute recoveries link to the original debit, with cumulative caps. Actual chargeback debits are separate facts, not refunds, and simultaneous refunds/dispute debits exceeding the capture are flagged as exceptions rather than silently netted. No assumption about entitlement revocation is made. Lost/open disputes without a confirmed monetary movement are outside this ledger prototype.

## Financial oversight

The local read-only report functions provide:
- Period opening balance, debit and credit movements, and closing balance per provider account, currency and clearing account; opening + debits - credits = closing.
- Period SKU/market/currency capture, gross, discounts, tax, refunds, refund tax, order-linked fees and net dispute debit totals; standalone fees remain in provider movement and clearing reports.
- Current-state per-order capture/refund balances and exception flags.
- Independent provider-statement facts reconciled against economic transaction reference, event type, currency, value and tax, with matched, mismatch, ledger-only and statement-only statuses.
- Payout-to-bank receipt reconciliation with awaiting, exact-unconfirmed, confirmed, mismatch, multiple-receipt and unlinked-receipt statuses.
- Append-only actor, timestamp, event and observation audit register and journal imbalance check.

A bank confirmation requires a unique, exact same-currency receipt for the payout. An ambiguous or different amount/currency remains an exception; no assumed FX rate or invented fee. Later contradictory observations flag the payout again and do not rewrite the prior journal. One-to-many settlements, FX pairs, bank charges, reserves, corrections, and real provider statement ingestion require subsequent design. The period is half-open, based on occurrence time; current-state order/reconciliation/audit registers are full-history, not historical as-of reports. All numeric report amounts are exact decimal strings in minor units, not floating point.

## Verification and future gates

Run `node --test tests/commerce/*.test.mjs` locally. COM-03 tests run against in-memory SQLite and include duplicate economic reference, duplicate capture, destructive edits and replacement, tax/net/gross refund ceilings, reversal caps, payout/bank mismatch, multi-currency partitioning, exact journal balance, clearing equation and restoration of a temporary read-only synthetic backup. CI runs both COM-02 and COM-03 tests.

D1 execution has not been validated: verify schema and trigger support, atomicity under concurrent submissions, foreign keys, unique index behavior, backup/restore, performance and migration/rollback in an explicitly approved isolated D1 instance before any deployment. Validate event authenticity, environment, merchant account, payment status and source authority in the future adapter. An insert rejection is not a persisted quarantine record; durable verified-event inbox, conflict queue, event ordering and safe retry/idempotent acknowledgment belong to adapter work. No production user roles, authenticated admin route, restricted export, paginated reporting or customer PII handling yet; design and test access controls before exposing reports.

COM-02 stays hard-disabled even with matching synthetic inputs. COM-04 is provider eligibility and fee economics followed by a separately approved hosted sandbox integration; no production payment authorization.
