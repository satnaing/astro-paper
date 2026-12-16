-- Apply only to the dedicated onocra-content-analytics D1 database.
-- Aggregate counts; no event log, cookies, IPs, device identifiers or user records.
CREATE TABLE IF NOT EXISTS content_analytics_daily (
  day TEXT NOT NULL CHECK (length(day) = 10),
  country TEXT NOT NULL CHECK (length(country) = 2 AND country GLOB '[A-Z][A-Z]'),
  language TEXT NOT NULL CHECK (language IN ('en','de')),
  area TEXT NOT NULL,
  content_id TEXT NOT NULL,
  event TEXT NOT NULL CHECK (event IN ('view','open')),
  count INTEGER NOT NULL DEFAULT 1 CHECK (count > 0),
  PRIMARY KEY (day,country,language,area,content_id,event)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS content_analytics_country_day ON content_analytics_daily(country,day);
CREATE INDEX IF NOT EXISTS content_analytics_area_day ON content_analytics_daily(area,day);
