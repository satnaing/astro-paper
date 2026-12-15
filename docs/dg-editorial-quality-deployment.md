# DG-OR03E-03 — Quality and internal acceptance

Apply only after backup and verification of the existing REVIEW_DB. Apply the OR03E-02 audit migration first, then scripts/sql/dg-editorial-quality-v1.sql. Both are additive and idempotent. Neither is executed automatically. Keep DG_EDITORIAL_WRITES_ENABLED absent or false until explicitly authorized.

The private inventory links to the editorial review, which links to the eight-point quality checklist and private registry source record. The registry is not a substitute for opening the actual external reference, document or video, checking evidence, full content and permissions, or obtaining independent review. For source-only items, record the actual suitability and documented scope rather than inventing a translation or an endorsement. Planned courses without completed material must not receive a pass for missing required content. Notes must identify evidence and limitations and must not contain personal data or secrets.

Eight current passes plus a current completed editorial review are prerequisites for an explicit internal acceptance. Any subsequent quality event or editorial event, registry revision or checklist policy change invalidates acceptance. Shared administrator role attestations do not establish separate reviewer identities or independent technical/translation review. No bulk approval, release endpoint, content mutation or public routing is introduced. Existing publication holds remain unchanged.

The dedicated Node 24 workflow tests the migrations and routes with in-memory SQLite. This does not verify production D1 or Pages bundling. After deployment, verify authentication and read-only mode before any write authorization.
