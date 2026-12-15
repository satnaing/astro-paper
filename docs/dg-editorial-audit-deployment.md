# DG-OR03E-02 — Private editorial audit deployment

This change does not approve or publish content. Existing source JSON remains authoritative.

1. Confirm the PR tests and Cloudflare build. Merge only after review.
2. In Cloudflare Pages, verify the production REVIEW_DB binding points to the existing review database. Back up that database before any schema change.
3. Execute scripts/sql/dg-editorial-audit-v1.sql against that verified D1 database. It creates one isolated table, index and append-only triggers. Do not execute against an unrelated database. The migration is manual and idempotent.
4. Keep DG_EDITORIAL_WRITES_ENABLED absent or false initially. Sign in at /admin/reviews, open /admin/diagnosticsguides and follow a record's Review & history link. Confirm read-only history works and an unauthenticated browser cannot read it.
5. Only after explicit administrator authorization, set DG_EDITORIAL_WRITES_ENABLED=true as a production Pages environment variable and deploy the configuration. Verify a non-sensitive test editorial note; it is a permanent audit event. Turn the flag off to disable further writes without deleting history.
6. Review-completed and archived are workflow labels only. No public release, removal, payment, advertising, or EAI change is triggered.

The hash covers the entire imported D&G registry, including household mappings. Any covered JSON change conservatively makes all prior decisions stale. It is not a hash of externally linked or binary file contents; those must be checked and their registry evidence updated separately. Shared administrator authentication identifies a role, not an individual editor. Independent reviewer identity and publication authorization are later phases. Do not enter personal data or secrets in notes. No automatic database migration, data deletion or production activation is performed by this PR.

Test commands: node scripts/test-dg-editorial-inventory.mjs and node scripts/test-dg-editorial-audit.mjs (Node 24; in-memory SQLite adapter, not a live D1 environment).
