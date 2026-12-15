# DG-OR04B-03E — Library evidence audit

## Repository snapshot

The 36 registered resources (31 DOCX and five PDF files) match the Git blob hashes recorded in the library registry. The registered files total 8,086,289 bytes. An additional router/mesh document, ending in ` (1).docx`, is an exact Git-blob duplicate of the registered version. The duplicate is preserved pending route and link review.

No existing library file is approved by this audit. The registry's content review and publication holds remain unchanged. The files currently reside in the public directory, which is a potential direct-URL exposure separate from publication status; live reachability and historical routes need verification.

## Review evidence

The read-only Python extraction tool creates a manifest with original and actual Git blob hashes, SHA-256, file sizes, priority, extraction status, and document metadata. It extracts DOCX paragraph text, headers/footers, notes, comments and external relationship targets; PDF extraction preserves approximate page layout and records PDF metadata. Original documents are included for visual inspection. No external links are followed and no source files are modified.

The dedicated GitHub Actions job stores the evidence bundle as a short-retention workflow artifact, not as a site asset. Its output is outside the repository.

## Review order

1. Eleven high-priority resources: migration, anti-theft, carrier unlock, right to repair, remote access, broadband contracts, power cuts, cache recovery and three smartphone/tablet troubleshooting resources.
2. Technical internet and Wi-Fi material, with particular attention to date-sensitive standards and supported devices.
3. Editorial consistency, source dates, regional scope, English/German readiness, accessibility, rights and duplicate/link cleanup.

Actual document review must use the extracted material and original pages. Extraction is not an approval, a legal determination or a visual inspection. Missing text must be marked for visual review rather than treated as an empty document. Verify the evidence workflow and inspect the bundle before any substantive release recommendation. No new editorial inventory records, publication changes, database writes, or production deployments are requested by this audit.
