-- DG-OR03E-02: additive migration for the existing REVIEW_DB.
-- Apply manually only to the verified production database; never auto-run from CI.
CREATE TABLE IF NOT EXISTS dg_editorial_events (
  event_id INTEGER PRIMARY KEY AUTOINCREMENT,
  record_key TEXT NOT NULL CHECK(length(record_key) BETWEEN 1 AND 512),
  source_revision TEXT NOT NULL CHECK(length(source_revision) = 64 AND source_revision NOT GLOB '*[^0-9a-f]*'),
  decision TEXT NOT NULL CHECK(decision IN ('in-review','changes-required','review-completed','archived')),
  note TEXT NOT NULL CHECK(length(trim(note)) BETWEEN 1 AND 500),
  actor TEXT NOT NULL CHECK(actor = 'shared-onocra-admin'),
  created_at INTEGER NOT NULL CHECK(created_at > 0)
);
CREATE INDEX IF NOT EXISTS dg_editorial_events_record ON dg_editorial_events(record_key, event_id DESC);
CREATE TRIGGER IF NOT EXISTS dg_editorial_no_update BEFORE UPDATE ON dg_editorial_events
BEGIN SELECT RAISE(ABORT, 'Editorial history is append-only'); END;
CREATE TRIGGER IF NOT EXISTS dg_editorial_no_delete BEFORE DELETE ON dg_editorial_events
BEGIN SELECT RAISE(ABORT, 'Editorial history is append-only'); END;
