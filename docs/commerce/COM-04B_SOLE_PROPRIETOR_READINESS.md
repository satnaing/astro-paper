# COM-04B — Sole proprietor readiness and continuity checkpoint

Date: 2026-12-16. Owner decision recorded; onboarding, contracting and activation remain pending.

## Confirmed operating model

- ONOCRA will initially operate through a Pakistan-based individual as sole proprietor. The owner will consider company incorporation later if the business is successful.
- ONOCRA is the customer brand; the actual contracting individual, business/trade registration where applicable, tax status, legal disclosures, bank ownership and merchant eligibility must be verified before contracting.
- This is a decision about intended seller type, not evidence that any registrations, bank accounts, tax obligations or merchant verification have been completed.
- Preserve COM-04A provider shortlist and COM-04A-S01 fee and settlement controls. No provider is approved or selected; no live or sandbox payment is authorized. The initial paid market scope and adult-purchaser policy remain as stated in COM-04A; free foundational education stays globally accessible.

## Readiness checklist

| Requirement | Status / action |
| --- | --- |
| Intended seller type | Owner confirmed: sole proprietor initially. |
| Individual tax registration / business details | Verify existing FBR registration and applicable local obligations, including any updates to registration particulars, before trading; no credentials or documents in Git. |
| Merchant identity and verification | Confirm provider accepts the actual Pakistan-based individual and original digital products. Supply identity documents only through its secure verification process. |
| Settlement endpoint | Owner to confirm intended eligible Pakistan account type (bank directly, or Payoneer with eligible Pakistan bank withdrawal); NayaPay Business remains conditional on route verification. No account numbers in Git. |
| Provider product and fees | Written approval of original adult-oriented self-paced courses and downloadable guides, low-ticket fees, market currencies, receipts, settlement and refund/dispute terms; COM-04A inquiry remains unsent. |
| Commercial and editorial approvals | Still pending; paid items must not be publicly exposed or sold until approved. |
| Sandbox and production | Separate explicit approvals required. COM-02 hard-disabled gates and COM-03 synthetic-only ledger remain unchanged. |

Paddle's public materials describe individual/sole trader identity verification and original digital downloads/courses; Pakistan is not on its published unsupported supplier country list at the review date. This is not account approval. Its acceptable-use policy must be assessed against the exact proposed educational content. The first action is a written prequalification and low-value fee quote; Gumroad and FastSpring remain alternatives per COM-04A.

## Prequalification clarification (draft; not sent)

Add this to the existing COM-04A inquiry rather than assuming a registered company:

> Our intended initial contracting seller is an individual operating as a sole proprietor in Pakistan under the ONOCRA brand. If the business grows, incorporation may be considered later. Please confirm individual seller eligibility, the specific identity/business/tax and settlement documentation required, the exact product acceptance, and how a future change of contracting entity would affect merchant verification, payout balances, outstanding refunds, customer entitlements, transaction records and the merchant account. We are not agreeing to terms or requesting live activation.

Do not share legal identity data, banking details, private premium content, or credentials in a public inquiry or repository. Use secure provider channels where required.

## Future company transition — design requirements, not an implementation

- Keep the public brand, canonical product IDs, content revisions and customer entitlements independent of merchant entity and provider-specific product IDs.
- Use versioned legal-entity and provider account references scoped to environment. At payment creation, retain the applicable seller/merchant-of-record, account, agreement version and currency facts in the transaction/audit record.
- Preserve the historical seller and settlement identity on old transactions; never retroactively relabel them as company sales. Maintain separate reconciliation by entity, account, currency and payout reference.
- If incorporation proceeds, seek the provider's written transition process and separately approve new merchant onboarding, verified settlement, tax/legal disclosures and contract changes. Establish an explicit effective cutover, handle open orders/refunds/disputes and export historical reports before disabling any old account.
- Retain valid product access and customer support across the transition; do not automatically transfer payment credentials, contracts, funds or personal data between legal entities. Obtain the appropriate approvals and permissions first.
- No assumption that a provider permits a direct account transfer; a replacement account or approved migration may be required.

## Evidence (reviewed 2026-12-16)

- FBR individual registration instructions: https://www.fbr.gov.pk/categ/income-tax-ordinance/51147/30846/71150
- Paddle identity verification: https://www.paddle.com/help/start/account-verification/what-is-identity-verification
- Paddle supplier country restrictions: https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle
- Paddle digital product guide: https://developer.paddle.com/get-started/how-paddle-works/digital-products/
- Paddle acceptable use: https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle

See COM-04A_PROVIDER_EVALUATION.md and COM-04A_S01_FEE_SETTLEMENT_SUPPLEMENT.md for fee analysis, complete inquiry, settlement limitations and remaining gates. Review this checkpoint before any sandbox account or integration. It does not authorize external correspondence, identity submission, incorporation, pricing, checkout, or payment processing.
