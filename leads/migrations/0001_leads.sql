-- טבלת הפניות מטופס ההתנדבות (ומטפסים עתידיים)
CREATE TABLE IF NOT EXISTS leads (
  id            TEXT PRIMARY KEY,
  created_at    TEXT NOT NULL,                       -- ISO, UTC
  form          TEXT NOT NULL DEFAULT 'volunteer',   -- איזה טופס
  page          TEXT,                                -- הכתובת שממנה נשלח
  name          TEXT,
  phone         TEXT,
  email         TEXT,
  fields        TEXT NOT NULL DEFAULT '{}',          -- JSON: כל שאר השדות שנשלחו
  consent       INTEGER NOT NULL CHECK (consent = 1),
  consent_text  TEXT,
  status        TEXT NOT NULL DEFAULT 'new'
                CHECK (status IN ('new', 'in_progress', 'done', 'not_relevant')),
  notes         TEXT NOT NULL DEFAULT '',
  updated_at    TEXT,
  updated_by    TEXT,
  ip_hash       TEXT                                 -- גיבוב של כתובת ה-IP, רק להגבלת ספאם
);

CREATE INDEX IF NOT EXISTS idx_leads_created ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status  ON leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_ip      ON leads (ip_hash, created_at);
