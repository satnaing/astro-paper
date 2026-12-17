-- ONOCRA private operational task register; apply to the existing REVIEW_DB.
-- No change to reviews, publication, consent or analytics tables.
CREATE TABLE IF NOT EXISTS gallery_control_task_events (
  event_id INTEGER PRIMARY KEY AUTOINCREMENT,
  task_id TEXT NOT NULL CHECK (length(task_id) BETWEEN 1 AND 80),
  status TEXT NOT NULL CHECK (status IN ('pending', 'completed')),
  note TEXT NOT NULL DEFAULT '' CHECK (length(note) <= 300),
  actor TEXT NOT NULL DEFAULT 'shared-onocra-admin',
  created_at INTEGER NOT NULL CHECK (created_at > 0)
);
CREATE INDEX IF NOT EXISTS gallery_control_task_head
  ON gallery_control_task_events (task_id, event_id DESC);
CREATE TRIGGER IF NOT EXISTS gallery_control_task_no_update
  BEFORE UPDATE ON gallery_control_task_events
  BEGIN SELECT RAISE(ABORT, 'Task events are immutable'); END;
CREATE TRIGGER IF NOT EXISTS gallery_control_task_no_delete
  BEFORE DELETE ON gallery_control_task_events
  BEGIN SELECT RAISE(ABORT, 'Task events are immutable'); END;
