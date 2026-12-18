# ONOCRA Resource Planning & Management System (ORPMS V1.0)

## Infrastructure audit — 18 December 2026

Source inspection on main confirmed the following Cloudflare Pages Functions:

| Existing route | Functional owner |
| --- | --- |
| /admin/overview | ORPMS home |
| /admin/reviews | Reviews and Assessments |
| /admin/notifications | Subscriber Communications |
| /admin/content-analytics | Content Analytics |
| /admin/diagnosticsguides | Diagnostics & Guides |
| /admin/diagnosticsguides-readiness | Diagnostics & Guides |
| /admin/latest-articles | Content Development |
| /admin/gallery-control | Galleries Management |

Shared navigation is in functions/_lib/admin-navigation.js. Overview uses adminSessionFor, validates CSRF token shape, restricts origin and methods, and sets private no-store, noindex and restrictive CSP headers. Gallery task registry uses REVIEW_DB. Analytics binding presence does not prove schema readiness or collection approval. D&G has separate editorial, quality and release controls. Subscriber notifications are not internal operational alerts.

This is a source-level audit, not runtime authentication, schema or deployment verification.

## Architecture

Preserve existing routes, sessions, databases, review voting controls and publication gates. Introduce a server-side module registry with stable IDs, display order, route allowlists and enabled/disabled/archived states. Registry visibility does not grant permissions. No destructive module deletion without explicit approval and backup.

Home: official ONOCRA logo, ivory branding, optimised WebP cover, clickable module tiles, dedicated module landing pages, responsive day/night styles. Keep existing links until replacement landing pages are tested. Planned modules must not masquerade as operational.

Common services: resource register, planner, internal alerts, evidence, Excel export/import, approvals, audit history, permissions and recovery. Keep subscriber campaigns separate from operational alerts.

Galleries: GDS-V1.0 field dictionary; individual typed columns for card and popup fields; public versus internal visibility; stable model and variant IDs; regional prices by storage and condition; source evidence; missing mandatory data export; staged import with diff, validation, stale revision rejection, approval and rollback. No blank overwrite. Preserve pricing and GL/VM gates. Internal-only fields must not be shipped in public payloads merely hidden by CSS.

## Delivery sequence

- ORPMS-01: source audit (this document).
- ORPMS-02: common module registry.
- ORPMS-03: branded home and clickable tiles.
- ORPMS-04: dedicated module landing pages.
- ORPMS-05: actual gallery Excel export/import (launch-critical).
- ORPMS-06: consolidated resource planner.
- ORPMS-07: internal alerts.
- ORPMS-08: progressive integration of remaining modules.

SEO, D&G, CDM and gallery launch work continue independently. No database migration or production change is authorised by this document alone.
