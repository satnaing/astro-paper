# Gallery Control v1 — Deployment and operating guide

## Setup
1. Deploy the merged PR using the site's regular `pnpm run build`. The build generates
   `functions/_lib/gallery-control.generated.js` from the actual English gallery output.
   This snapshot is private to the Functions bundle; no public report is generated.
2. In the Cloudflare D1 database bound as `REVIEW_DB`, apply
   `scripts/sql/gallery-control-tasks-v1.sql`. This creates a separate append-only
   operational task-event register and index. It does not alter existing review,
   publication, consent or analytics tables. No migration is run automatically.
3. Sign in through Reviews administration and open **Gallery Inventory & Readiness**
   from Administration overview. Before schema setup, the inventory works but
   task changes and recorded maintenance outcomes are unavailable.

## Controls
- Phone inventory reconciles actual gallery model IDs and brands with the CTS candidate
  database; mandatory descriptive fields use the same 14-group mapping as the DB02 audit.
- Tablet inventory reports its current 14 displayed specification fields and price rows
  eligible for display at build time, not CTS or cellular approval. Computers are planned
  until a real model-card contract exists.
- Price presence means a dated/indicative reference, not a verified price or live stock.
  The archived reference lane remains distinct. Image candidates are not a browser image test.
- Use domain, brand, market, search and gaps filters, and export the filtered inventory CSV.
- Automatic tasks follow deployment coverage; manual tasks can be completed or reopened.
  Supplementary tasks are separate and do not block launch. A new deployment updates the
  automatic checks; manual decisions do not modify data, pricing or scoring.
- Review alerts start during the week of 21 December 2026: weekly brand release checks
  and fortnightly per-brand, per-market price reviews for the phone and tablet brands.
  The first dates are staggered. Record an outcome with every review (even "no changes").
  The next due date is the recorded UTC day plus the cadence. Due, overdue and upcoming
  (within three days) alerts appear within the private panel on login.
- No public subscriber email, push notifications, or background outbound service is enabled.
- The task catalogue and cadence are versioned in the private Functions source, while
  completion and reopening history is retained in D1.
