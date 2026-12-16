# COM-04A — Payment provider due diligence and low-price feasibility

Review date: 2026-12-16. Status: decision proposal; no provider selected or account approved.
References: COM-01 commercial architecture, COM-02 disabled catalogue, COM-03 synthetic ledger.

Scope: an ONOCRA operation based in Pakistan is the working assumption; its verified legal entity, business registration/tax status, bank account and authority to contract are not yet confirmed. Customer markets are US, UK and Germany; currencies USD, GBP and EUR; languages EN and DE. Initial paid offerings are original downloadable resources and self-paced digital courses for adult purchasers. No subscription, physical devices, marketplace, individualized advice, live tutoring, or service for minors within this commerce scope. All foundation courses and essential safeguarding content stay free. The paid previews are not saleable stock until editorial and commercial approvals pass.

## Decision

Prioritize written prequalification and a small-transaction quote from Paddle, with Gumroad as a practical digital-content alternative and FastSpring as a quote-only reserve. This is a shortlist, not an instruction to sign a contract, accept terms, create accounts, submit identity documents, or select a provider. No site activation. Any onboarding must truthfully describe the actual seller, beneficial ownership and digital products; never use another country or entity to evade eligibility rules.

A merchant of record (MoR) is preferred for the international launch because it may act as reseller and manage specified customer-side indirect taxes, billing and payment support within its contract. It does not automatically resolve ONOCRA's own income tax, local compliance, consumer-facing obligations, product safety, privacy, intellectual property, accounting recognition or remittance documentation. Obtain professional advice appropriate to the actual seller and markets.

## Provider comparison

| Provider | Pakistan seller evidence / caveat | Product and commercial fit | Low-value economics / decision |
| --- | --- | --- | --- |
| Paddle | Pakistan-targeted offer and supplier-country exclusion list do not exclude Pakistan; seller/beneficial-owner KYB and payout account still require written acceptance. | Digital product developer guide includes courses and downloadable material; AUP emphasizes software/services and restricts human services, some technical support and medical advice. Obtain explicit written acceptance of the exact self-paced family-learning and guidance products, not a misleading software classification. | Standard comparator 5% + USD 0.50; under-USD-10 terms are quoted separately. First candidate only if approved and sustainable. |
| Gumroad | Official payout table lists Pakistan/PKR direct deposit; payout identity, bank and review conditions remain. | Explicit digital products and courses; MoR; eligible one-time local-currency checkout, otherwise USD. Validate independent fixed USD/GBP/EUR price control, customer journey, export and verified delivery before selection. | Direct site fee 10% + USD 0.50, and help center separately describes card processing 2.9% + USD 0.30. Discover fee 30% including processing. Model conservative direct-card fees; seek confirmation for exact checkout arrangement. Product fallback; do not silently substitute FX conversion for approved market prices. |
| FastSpring | No affirmative Pakistan seller/payout acceptance established from the reviewed official documentation. Ask in writing. | MoR for digital goods, hosted checkout and test mode; verify original educational content approval, languages, fixed local prices, billing support and payout. | Negotiated revenue-share quote, not a published comparable transaction price. Reserve only. |
| Polar | Published developer payout documentation lists Pakistan via Stripe Connect Express; actual payout onboarding remains conditional. | MoR, but eBooks require closer review and technical repair/support are restricted or prohibited; obtain written clarification for course/download scope. | Starter 5% + USD 0.50; published international-card surcharge and network fees. Lower priority pending product approval and actual costs. |
| Safepay | Pakistan gateway, advertises local/international cards. Verify onboarding, settlement and actual buyer currencies. | PSP alternative, not established here as an international MoR. ONOCRA would need separate business, tax, receipt, cancellation, refund, consumer-protection and privacy design. | Advertised domestic 2.9% + PKR 30, international increment 0.3 percentage points; verify contract, extras and foreign settlement. Not directly comparable to MoR fees. Domestic/PSP reserve only. |
| Stripe direct | Pakistan is absent from Stripe's global list for direct payments accounts. | Do not onboard for the assumed Pakistan seller through another jurisdiction unless independently lawfully eligible and owner approved. | Not a launch candidate under the current assumption. |
| Lemon Squeezy | Docs previously list Pakistan bank payouts, but now state no new account signups and service closure on March 31, 2027. | No new integration or migration dependency. | Exclude for new ONOCRA commerce. |

## Illustrative USD economics — not approved prices or quotes

The following are purely hypothetical tax-free USD purchases. Displayed product amount is the fee base; no buyer indirect tax, provider surcharge, foreign card effect, refund, dispute, reserve, FX, bank/payout or delivery expense is modeled. Use these solely to show sensitivity to fixed fees, not as evidence a provider will honor the figures. Round each component to nearest cent, half-up. Paddle's advertised standard rate is deliberately a **benchmark only**, since the prices below USD 10 require confirmation. Gumroad comparator uses the combined published direct-card fees (10% + 50 cents, plus 2.9% + 30 cents).

| Hypothetical price | Paddle benchmark fee | Benchmark residual | Effective fee | Gumroad direct-card illustration fee | Illustration residual | Effective fee |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| USD 1.99 | 0.60 | 1.39 | 30.2% | 1.06 | 0.93 | 53.3% |
| USD 2.99 | 0.65 | 2.34 | 21.7% | 1.19 | 1.80 | 39.8% |
| USD 4.99 | 0.75 | 4.24 | 15.0% | 1.44 | 3.55 | 28.9% |
| USD 9.99 | 1.00 | 8.99 | 10.0% | 2.09 | 7.90 | 20.9% |

Residual is not profit, cash in bank or a tax invoice. Actual contracts may price fees on tax-inclusive totals or in a settlement currency; verify paid receipts and settlement statements. Do not infer identical fixed fees in GBP or EUR; request independent market examples. Do not automatically change existing proposed prices or introduce checkout on free learning. Optional bundles of reviewed paid resources may reduce per-item fixed-fee exposure if later approved with genuine customer value and transparent standalone pricing.

Paddle documentation describes monthly payouts when the configured threshold is reached (minimum 100 in USD/GBP/EUR balance currency), wire transfer or Payoneer, possible USD 15 SWIFT fees and external bank fees. PKR is not in its documented direct payout-currency list; the local bank may convert funds. Currency conversion margin may be up to 1.5% when payout and balance currencies differ. Confirm the actual Pakistan bank/Payoneer route, fees, minimum balance, timing, remittance documents and reserves. In the purely hypothetical USD 4.99 example, 24 completed sales at USD 4.24 residual each produce USD 101.76 before other adjustments, illustrating how even a small initial volume may defer settlement. No actual sales target or payout promise.

Gumroad documents PKR payouts and an account review process; confirm timing, threshold, exchange basis, remittance evidence, report fields and refund handling before choosing the alternative.

## Pakistan settlement rail — Payoneer and NayaPay Business

Separate the customer purchase from ONOCRA's receipt of its own proceeds. Payoneer and NayaPay are useful possible rails, not interchangeable with a consumer merchant-of-record checkout.

| Rail | Documented capability | ONOCRA gate |
| --- | --- | --- |
| Paddle to Payoneer to Pakistan bank | Paddle explicitly offers Payoneer payouts; Payoneer describes marketplace receipts and withdrawal to Pakistani local banks. | Preferred settlement candidate, contingent on acceptance of ONOCRA's exact entity, matching account ownership, correct business-purpose receipts, supported balance/payout currencies and actual fees/FX/holds/evidence. |
| Paddle wire to eligible bank in Pakistan | Paddle offers international wire transfers; possible SWIFT/intermediary and bank costs. | Compare actual net receipt, account currency, threshold, bank documentation and settlement timeline. |
| NayaPay Business | NayaPay advertises receipt of overseas business payments via remittance partners and international invoice payments subject to settings and applicable fees. The SBP lists NayaPay as an electronic money institution (EMI), not a conventional bank. | Verify whether a specific provider's commercial marketplace payouts or Payoneer withdrawals can be accepted into the intended business wallet/account, permitted purpose, caps, currencies, statement references, fees, FX and remittance documentation. This connection is not verified by general international acceptance. If unsupported, keep the bank payout route separate. |
| Payoneer payment requests | General business billing features exist. The published Payoneer terms for billing solutions prohibit consumer sales through those tools. | Do not use personal payment links or business invoices as a consumer checkout substitute for ONOCRA courses and downloads. A distinct approved consumer checkout product would need separate eligibility/contract review. |

Desired first route, conditional on written approvals, is buyer -> approved MoR checkout (USD/GBP/EUR) -> provider settlement -> Payoneer business-purpose balance -> eligible bank account in Pakistan. NayaPay Business is a potential alternative receiving endpoint only after the exact transfer path and commercial eligibility are confirmed. Do not assume Payoneer-to-NayaPay or Paddle-to-NayaPay direct interoperability, nor present the ability to pay foreign merchants with a card as proof of merchant payout eligibility.

Finance reconciliation must retain the payout ID, order/event mapping, gross/currency, fees and tax, provider settlement amount, Payoneer receipt/withdrawal references and fee/FX evidence, final PKR or eligible account-currency credit and local statement evidence. Do not treat a transfer between ONOCRA's own accounts as a second sale, silently merge unlike currencies, or invent an exchange rate. Obtain the bank/EMI's advice on applicable commercial inward-remittance reporting and supporting documents. No credentials, account numbers, customer data, or financial transfers are requested here.

## Provider inquiry (draft only; no message sent)

Subject: Merchant of record prequalification — ONOCRA digital education and low-value products

ONOCRA is preparing an English/German consumer educational platform with free foundational learning and optional original paid downloadable resources and self-paced courses for adult purchasers. Initial buyer markets are the United States, United Kingdom and Germany. Our operation is based in Pakistan; we will supply the actual legal entity and banking documentation through your secure verification process. No physical goods, subscriptions, diagnostic/repair services, personalized professional advice, live coaching, sales on behalf of other creators or paid content for children are included in the proposed launch.

Please confirm in writing:

1. Whether a Pakistan-based individual/sole proprietor or registered company (as applicable) and its actual beneficial owners can qualify, and which business and identity information is required.
2. Whether the exact original family digital-literacy/self-paced course and downloadable workbook product categories are permitted, including family online-safety education; no actual premium file or private manuscript will be shared until appropriately reviewed.
3. Your binding fee schedule for one-time transaction amounts below USD 10 and equivalent independently approved GBP/EUR price points, including fixed/percentage charges, card-country uplifts, minimum prices, tax base, refunds/reversals, chargebacks, reserves, conversion and payout costs. Provide an illustrative statement showing gross, tax, provider margin, net, FX, payout and any fees.
4. Exact support for fixed US/USD, UK/GBP, DE/EUR prices without automatic FX overrides, customer country validation, and English/German checkout, receipts and support. Confirm seller-of-record identity, tax handling and pre-purchase disclosure/consent options.
5. Pakistan payout method, eligible account ownership, settlement currency, currency conversion, minimum payout, settlement calendar, holds and documentary evidence acceptable for reconciliation. Specifically confirm Payoneer and eligible Pakistan bank routes, and whether NayaPay Business can receive this provider's commercial payouts directly or through a documented partner.
6. Hosted checkout sandbox, test account eligibility, webhook signature and event replay controls, API confirmation, refunds/disputes, line-level settlement export and privacy/data handling; no real card charges in test mode.
7. Contract termination, asset/data export, portability, support and escalation process.

Thank you. We are not requesting live activation or agreeing to commercial terms at this stage.

## Before any sandbox integration (COM-04B)

- Owner confirms actual contracting seller type and intended settlement account country/type without sharing sensitive identity, credentials or bank numbers in chat or repository.
- Record provider's written acceptance and actual commercial quotes, appropriate contract/legal review, support and remittance assessment. Explicit selection and approval of a separate sandbox account and test-only product.
- Confirm isolated D1 compatibility from COM-03 (local fixture tests are not deployment evidence). Do not migrate any review/subscription database.
- Use a server-side provider adapter, credentials confined to secret bindings, server-held immutable order and mapping, separate test/live settings. Do not expose buyer input as authoritative price, SKU, tax, or currency. No client-only purchase confirmation.
- Example Paddle-specific technical plan (candidate only): merchant sandbox account is separate from live; create a single fictional one-time product and market overrides; no automatic conversion for approved markets. Hosted or provider-controlled checkout with exact totals and adult buyer disclosures. Record independently approved transaction mapping and validate account/environment/currency/amount/items/order. Changing the checkout country must revalidate the market and amount; no mismatch grants access.
- Future COM-05 event integration uses raw-payload signature verification following provider documentation, timestamp/replay controls, provider API confirmation, unique event/economic references, durable inbox/quarantine, atomic processing and verified delivery. Paddle's completed transaction event includes final payment processing details; validate it and retrieve authoritative transaction facts before entitlements. Use event simulation only until the separate sandbox gate is cleared. Refund and chargeback events are independent movements. No provider token, SDK, API, hosted payment link, endpoint, private content, or account created here.
- COM-02 hard gates remain disabled for both sandbox and production; later changes need explicit approval. No real payment until COM-07 separate approval.

## Primary evidence reviewed 2026-12-16

Paddle:
- https://www.paddle.com/billing/pakistan
- https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle
- https://developer.paddle.com/get-started/how-paddle-works/digital-products/
- https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle
- https://www.paddle.com/pricing
- https://www.paddle.com/paddle-101
- https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid
- https://www.paddle.com/help/manage/get-paid/can-i-be-paid-in-my-local-currency
- https://developer.paddle.com/build/products/offer-localized-pricing/
- https://developer.paddle.com/webhooks/about/
- https://developer.paddle.com/webhooks/about/signature-verification/
- https://developer.paddle.com/webhooks/transactions/transaction-completed/

Gumroad:
- https://gumroad.com/pricing
- https://gumroad.com/help/article/66-gumroads-fees
- https://gumroad.com/help/article/13-getting-paid
- https://gumroad.com/help/article/46-what-currency-does-gumroad-use
- https://gumroad.com/help/article/74-the-analytics-dashboard

Pakistan receiving routes:
- https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts
- https://pages.payoneer.com/get-paid-pakistan/
- https://pubs.payoneer.com/legal/PayoneerTermsAndConditionsINC_Aug2026.htm
- https://www.nayapay.com/business
- https://help.nayapay.com/article/327-can-i-accept-international-payments-for-my-invoices
- https://www.sbp.org.pk/PS/PDF/List-of-EMIs.pdf
- https://www.sbp.org.pk/our-operations/payments-ecosystem-and-infrastructure/emis-and-pso-psps

Other candidates:
- https://developer.fastspring.com/docs/welcome-to-fastspring
- https://developer.fastspring.com/docs/activate-your-store
- https://fastspring.com/pricing/
- https://polar.apidocumentation.com/documentation/polar-as-merchant-of-record/supported-countries
- https://polar.sh/legal/acceptable-use-policy
- https://polar.sh/features/finance
- https://safepay.pk/pricing
- https://stripe.com/global
- https://docs.lemonsqueezy.com/help/getting-started/supported-countries

These records are public-information due diligence, not binding offers, tax clearance or an account-specific eligibility decision. Reconfirm terms and availability before each approval gate.
