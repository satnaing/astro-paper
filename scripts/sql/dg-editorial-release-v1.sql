-- DG-OR03E-05: additive release authorization history; apply after audit and quality migrations.
CREATE TABLE IF NOT EXISTS dg_editorial_release_events (
  event_id INTEGER PRIMARY KEY AUTOINCREMENT,
  record_key TEXT NOT NULL CHECK(length(record_key) BETWEEN 1 AND 512),
  source_revision TEXT NOT NULL CHECK(length(source_revision)=64 AND source_revision NOT GLOB '*[^0-9a-f]*'),
  policy_version TEXT NOT NULL CHECK(length(policy_version) BETWEEN 1 AND 64),
  decision TEXT NOT NULL CHECK(decision IN ('authorize','withdraw','suspend')),
  review_event_id INTEGER NOT NULL CHECK(review_event_id>=0),
  quality_event_id INTEGER NOT NULL CHECK(quality_event_id>=0),
  note TEXT NOT NULL CHECK(length(trim(note)) BETWEEN 1 AND 500),
  actor TEXT NOT NULL CHECK(actor='shared-onocra-admin'),
  created_at INTEGER NOT NULL CHECK(created_at>0)
);
CREATE INDEX IF NOT EXISTS dg_release_record_head ON dg_editorial_release_events(record_key,event_id DESC);
CREATE TRIGGER IF NOT EXISTS dg_release_no_update BEFORE UPDATE ON dg_editorial_release_events
BEGIN SELECT RAISE(ABORT,'Release history is append-only'); END;
CREATE TRIGGER IF NOT EXISTS dg_release_no_delete BEFORE DELETE ON dg_editorial_release_events
BEGIN SELECT RAISE(ABORT,'Release history is append-only'); END;
