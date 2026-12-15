# EAI-P1B-08 — Phase 1 consolidated readiness audit

Audit date: 2026-12-15. Repository snapshot: 98c7b59c763ce49aae51573912f20a81bbbeb18c. Target launch: 2027-01-05, conditional on approval. Status: development baseline substantially complete; not commercially or editorially cleared.

## Verified technical evidence

PR 59 catalogue, PR 64 free-resource section, PR 67 temporary workflow cleanup and PR 69 held video review documentation are merged. PR 69 CI and Cloudflare checks succeeded. The PR 64 repair job 49594318198 passed lint, format, Astro build, 24-PDF byte comparison and SEO generated-output validation. Its temporary workflow is absent from the audited main tree.

Local PDF structural inspection:
- P01: 4 editions, 12 pages and 24 unique fields each.
- P02: 4 editions, 10 pages and 27 unique fields each.
- P03: 4 editions, 6 pages and 30 unique fields each.
- 12 paid review PDFs; 112 pages across editions; 324 field instances. All 324 field values survived an in-memory fill/save/reopen test (not browser/Acrobat compatibility certification). Original files untouched.
- Both A4 and US Letter dimensions verified; extractable text on every page.
- 24 free PDFs: 20 one-page sheets and four five-page toolkits. All parse, have expected sizes and extractable text; all 24 Git blob hashes match the local website upload archive.
- 12 WebP cover/sample assets decode successfully; all 12 Git blob hashes match the local catalogue archive. Covers 636 x 934, samples 636 x 421.
- None of the 36 inspected PDFs has a tagged StructTreeRoot. Screen-reader accessibility, reading order, keyboard completion and accessible alternative formats are outstanding. This is not PDF/UA clearance.

## Website and training review

The EN/DE hub component includes six free resource entries with two paper formats each, file-existence checks and no registration requirement. The repository contains the free review files in public/; these can be publicly served, not private staging assets. Keep essential safety advice freely available, but record explicit clearance or appropriate restrictions for review documents before launch. No complete paid P01-P03 PDFs identified in the dedicated public Ethical AI directory. Checkout remains disabled in the inspected component. Prices remain indicative (UK/USD/EUR: P01 1.99/2.49/2.49; P02 1.49/1.99/1.99; P03 0.99/1.49/1.49).

T01 and T02 are linked from the hub to D&G. Source shows four lessons each, 25 and 35 minute suggested durations, two six-question local practice forms and fictional activities. Quiz submit handler prevents normal submission, evaluates answers locally and uses an aria-live status. No storage or fetch call in this quiz script; this is not a site-wide privacy assurance. The German guides URL uses the configured Astro fallback rewrite and locale detection; runtime behaviour must be verified. Existing site search and reserved advertising areas are outside this component and need separate review.

Video register: five central candidate references, five new held leads and eight local lesson mappings. Five original clip briefs only; no rendered clips, no full viewing, and three direct destinations not independently opened. Central registry reconciliation and publication authorization remain outstanding. No candidate video is counted as approved.

## Release gates and owner actions

1. Editorial and safeguarding: independent review of EN and DE products, free resources and courses, fictional scenarios, age language, urgent advice and country-specific help routes (US/UK/DE); record version, reviewer, date and outcome. Do not substitute video for urgent written guidance.
2. Accessibility: tagged PDF remediation or equivalent accessible HTML/other format; review meaningful field labels, reading order, tab order, zoom, contrast and screen-reader behaviour. Test saving completed forms in common readers.
3. Runtime: verify production and preview EN/DE hub and D&G deep links; language-switch preservation, responsive light/dark modes, keyboard interaction, all 24 downloads, and quiz complete/incomplete/reset behaviour; confirm no quiz data is transmitted. No live browser test performed in this audit.
4. Privacy and advertising: inspect shared layout, third-party scripts, analytics, consent and ad placement on child-directed pages. Reserved ad areas exist in the broader hub; no assurance of ad/tracking exclusion from the inspected component alone. Establish enforceable exclusion before any advertising activation for child-directed material.
5. Video: deduplicate centrally, validate direct links, full viewing, captions, regional access, rights and safeguarding, then approved release only; produce and review original clips.
6. Commercial: retain full paid PDFs outside public assets; validate secure delivery, payment provider sandbox, regional prices/tax/consumer terms, refunds, data minimization and access controls. No live payment or commercial launch approval in Phase 1.
7. Phase 2 may develop held content while these independent gates are outstanding; release requires recorded approval, not merely green CI.

## Decision

Technical development and file integrity: verified within the stated scope. Editorial/translation, safeguarding, accessibility, real-browser production checks, video clearance and commercial delivery: HOLD. No launch, approval, purchase, public video or configuration change authorized by this audit. No change to central D&G inventory or release controls. No complete site-wide privacy/security, legal or visual certification claimed.
