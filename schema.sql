-- Project enquiries from the contact form. Read through the token-protected admin endpoint.
CREATE TABLE IF NOT EXISTS enquiries (
  id           TEXT PRIMARY KEY,
  created_at   TEXT NOT NULL,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  project_type TEXT NOT NULL,
  budget       TEXT NOT NULL,
  message      TEXT NOT NULL,
  ip_hash      TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries (created_at);

CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT PRIMARY KEY,
  window INTEGER NOT NULL,
  hits   INTEGER NOT NULL
);
