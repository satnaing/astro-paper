# DG-OR03E-05 — Controlled release register and public delivery boundary

This PR implements a private, append-only release authorization and suspension register. It does **not** connect public delivery, change public guidance, publish existing candidates, or remove previously live material. All 350 current inventory records remain source-ineligible. Do not describe this as a live publishing system.

## Deployment prerequisites

Back up and verify the existing REVIEW_DB. Apply scripts/sql/dg-editorial-audit-v1.sql, then dg-editorial-quality-v1.sql, then dg-editorial-release-v1.sql in order if not already applied. They are additive and idempotent. Do not execute against an unrelated D1 database. No migration is executed by CI.

Keep DG_EDITORIAL_WRITES_ENABLED, DG_RELEASE_WRITES_ENABLED, DG_RELEASE_AUTHORIZATION_ENABLED and DG_PUBLICATION_ENABLED absent or false. DG_PUBLICATION_SUSPENDED is fail-closed unless explicitly false. Private read-only smoke testing requires the three migrations and a valid existing administrator session.

Release authorization requires an allowed free-content type (resource, diagnostic pack, lesson or external-link video), explicit reviewed source evidence, eight current quality passes, current completed editorial review, explicit current internal acceptance, and separate authorization. Planned courses, paid offerings, live counselling, institutional ads, programme handoffs and commercial services cannot use this gate.

The future reviewed source revision must explicitly declare status approved-for-publication, publicationAllowed true, releaseAccess free, releaseAudience general-guidance, releaseMarkets US/UK/DE and releaseLanguages en/de. Lessons and video records have additional safety/rights checks. These fields are a new contract, not an instruction to mark draft content approved. No existing source record was changed.

Authorization is invalidated by any covered registry revision, later review/quality event or changed policy. Withdrawal and suspension are record-level controls; no automatic resumption. Global delivery is fail-closed. Release decisions record a shared admin role, not an independent reviewer identity.

## Remaining operational audit

Verify the three migrations on staging, authentication, CI and Cloudflare bundling; reconcile inventory scope and actual evidence; establish separate reviewer identity/authorization where required. Before enabling any public delivery, implement a narrowly scoped request-time resolver that checks source eligibility, current D1 state from a consistent primary snapshot, explicit global enablement and suspension, and projects only approved content (no private notes, answer keys, or candidates). Fail closed on errors. Do not cache authorized material in a way that bypasses revocation. Verify public URL routing, cache invalidation, translations, safety, rights, accessibility, withdrawal and emergency suspension end to end. Current static pages are not governed by this register and cannot be removed by its suspension controls. Do not activate flags prior to a separately approved release.

The Node 24 suite tests the actual SQL schema and HTTP handlers using in-memory SQLite, and a synthetic eligible source tests the pure delivery predicate. A successful authorization POST against a real approved source and real public delivery remain untested because there are no approved records and delivery is not wired. This is intentional.
