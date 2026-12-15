-- DG-OR03E-03: additive quality register; apply after dg-editorial-audit-v1.sql.
CREATE TABLE IF NOT EXISTS dg_editorial_quality_events (
  event_id INTEGER PRIMARY KEY AUTOINCREMENT,
  record_key TEXT NOT NULL CHECK(length(record_key) BETWEEN 1 AND 512),
  source_revision TEXT NOT NULL CHECK(length(source_revision)=64 AND source_revision NOT GLOB '*[^0-9a-f]*'),
  policy_version TEXT NOT NULL CHECK(length(policy_version) BETWEEN 1 AND 64),
  gate TEXT NOT NULL CHECK(gate IN ('accuracy','english','german','sources','safety','rights','accessibility','regions','acceptance')),
  decision TEXT NOT NULL CHECK(decision IN ('pass','changes-required')),
  note TEXT NOT NULL CHECK(length(trim(note)) BETWEEN 1 AND 500),
  review_event_id INTEGER NOT NULL CHECK(review_event_id>=0),
  actor TEXT NOT NULL CHECK(actor='shared-onocra-admin'),
  created_at INTEGER NOT NULL CHECK(created_at>0)
);
CREATE INDEX IF NOT EXISTS dg_quality_record_gate ON dg_editorial_quality_events(record_key,gate,event_id DESC);
CREATE INDEX IF NOT EXISTS dg_quality_record_head ON dg_editorial_quality_events(record_key,event_id DESC);
CREATE TRIGGER IF NOT EXISTS dg_quality_no_update BEFORE UPDATE ON dg_editorial_quality_events
BEGIN SELECT RAISE(ABORT,'Quality history is append-only'); END;
CREATE TRIGGER IF NOT EXISTS dg_quality_no_delete BEFORE DELETE ON dg_editorial_quality_events
BEGIN SELECT RAISE(ABORT,'Quality history is append-only'); END;
