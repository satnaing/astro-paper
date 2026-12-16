# ONOCRA Regional Content Analytics: RA-V1.0 foundation

This batch is a private reporting foundation, not a live tracking launch.

## Owner setup (after merge and successful deployment)

1. In Cloudflare, create a **new** D1 database named `onocra-content-analytics`. Never apply the analytics schema to the existing Reviews database.
2. Run the checked-in `scripts/sql/content-analytics-v1.sql` in the new database's console. Confirm the table and two secondary indexes exist.
3. Bind this new database to the Pages project under `CONTENT_ANALYTICS_DB`. Existing Reviews authentication uses `REVIEW_DB` and `REVIEW_ADMIN_PASSWORD` unchanged.
4. Keep the Pages variable `CONTENT_ANALYTICS_ENABLED=false` (or absent) in both preview and production. Redeploy if binding changes require it.
5. Sign in at https://onocra.com/admin/reviews and open https://onocra.com/admin/content-analytics. Confirm the database is available, the collection status is held, and the report shows zero recorded interactions for a new database.

## Architecture

The collector accepts only bounded JSON with three fields: a catalog content ID, English/German language and an allowed event. RA-V1 supports page views and explicit content opens. It uses Cloudflare's country estimate (not browser-submitted location), groups by day in UTC, and increments one aggregate row. It does not store an individual event log, IP, referrer, cookie, account, device ID, text queries, course responses or precise location. The report omits breakdowns below five counts; this is data minimization, not a guarantee of anonymity. Repeat or automated requests can inflate counts. Counts aren't unique people.

The API is disabled by default and production-host only. Same-origin and fetch-metadata validation are defensive checks, not authentication or consent proof. Before enabling it:

- Review privacy notices, retention/deletion policy, child safeguarding and applicable consent obligations. Do not assume advertising consent supplies analytics consent.
- Implement an explicit, separately controlled analytics consent signal and opt-out. Send events only when permitted; unauthenticated calls must not include cookies. Where consent status cannot be established, do not send.
- Configure edge rate limits/abuse protections, verify Cloudflare country metadata and production deployment, test consent and opt-out, and authorize enablement separately.
- Add stable identifiers for actual approved content/resources and instrument real user interactions only. Do not count preview opens as paid purchases, completed training or downloads.
- Confirm a retention schedule before collecting real data. This release does not silently delete existing data.

No collection is activated by merging this change. No D&G editorial, review, payment or release flags are altered. No production visitor scripts are installed. The second batch must address consent, actual page/event wiring and approved retention. Later phases can add privacy-safe aggregated download, video, lesson and purchase events (with distinct semantics).
