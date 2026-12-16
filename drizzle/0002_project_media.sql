CREATE TABLE IF NOT EXISTS project_details (
  project_id TEXT PRIMARY KEY NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS project_media (
  media_key TEXT PRIMARY KEY NOT NULL,
  project_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('image', 'video')),
  added_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS project_media_order ON project_media(project_id, added_at);
