# DG-OR04B-01 — Baseline content and routing audit

Read-only repository audit, 15 December 2026. Production OR04A evidence supplied by the administrator: recovery bookmark, SQL export, successful local restore and repeat migration rehearsal, 13 remote SQL statements completed, three schema registers present and five controls held, 393 inventory records and zero source-eligible records. Review and release views visibly opened. Standalone quality view remains to be confirmed. Cloudflare production constraint behaviour and write paths were not exercised.

## Baseline
462 topics; 1,249 topic-route states; 1,174 candidate-connected; 75 not connected. Quick Help 320/320; Read & Learn 320/320; Watch & Learn 245/320; Build My Skills 69/69; Peer Guidance 220/220. These are resolver connections, not content clearance. Peer Guidance can count general references, so its headline is not proof of a specific career pathway: only 30 topics have explicit pathway mappings in the registry. All 61 lessons have curriculum mappings; 69 topic courses. Cybersecurity priority module CS-F04 has no reused lesson and requires a career orientation foundation lesson or explicit reviewed equivalent. Four robotics modules have lesson mappings.

Watch gaps: Digital Parenting 36, Tablets 12, Laptops 10, Digital Security 9, Home Internet 4, Phones 2, Computers 2. Reuse suitable candidates only when topic and age appropriateness are established. Do not invent video links or force a mapping for coverage.

36/36 registered resource files exist under public/guides/library in the repository tree. This does not establish valid live URLs, file content, provenance, rights, current bilingual suitability or public access control. Existing public assets may be directly accessible regardless of future release controls; review legacy assets and static links before activation. 121 DP04 references resolve to 32 distinct IDs in the 40-record dataset. No orphan reference in this baseline.

## Reproducible audit
Run node scripts/audit-dg-registry.mjs. It uses the existing resolver and prints route counts and missing topic IDs; checks repository asset existence and DP04 reference integrity. No network calls, DB writes, private audit data or release changes. Open gaps are reported, not treated as approval or falsely converted to passing coverage. The script has been authored; execute in CI or a checked-out repo to validate. The baseline was computed by separately traversing the same registry mappings and inspecting the Git tree, not by executing the Node script.

## Next batches
1. OR04B-02: fix priority training gap CS-F04, audit specificity of peer guidance (including robotics), verify institutional route eligibility and separate promotional material. 
2. OR04B-03: video coverage and legacy resource/rights audit, coordinate Digital Parenting/EAI owner rather than duplicating curriculum or products.
3. OR04B-04: bilingual five-step navigation and mobile/desktop browser regression, accessible error/empty states, verify public preview exclusions and existing legacy paths. Verify actual deployed output, not merely registry or source text.
4. OR04C: separately implement worldwide evidence/audience contract and request-time authorized delivery; no exposure of private candidates or answer keys. Existing global hold remains.
5. OR05: controlled launch after explicit content review, operational validation and authorization.

No publication, advertising, counselling, payment or external enrolment activation in this batch. Registry counts are a planning baseline, not an editorial certification.
