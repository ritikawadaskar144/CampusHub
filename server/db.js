const { DatabaseSync } = require('node:sqlite');
const { DB_PATH } = require('./config');

let dbInstance = null;

function getDb() {
  if (dbInstance) return dbInstance;

  dbInstance = new DatabaseSync(DB_PATH);
  dbInstance.exec('PRAGMA foreign_keys = ON;');
  dbInstance.exec('PRAGMA journal_mode = WAL;');

  initSchema(dbInstance);
  return dbInstance;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id            TEXT PRIMARY KEY,
      full_name     TEXT NOT NULL,
      email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      branch        TEXT NOT NULL DEFAULT 'CSE',
      semester      INTEGER NOT NULL DEFAULT 1 CHECK (semester BETWEEN 1 AND 8),
      bio           TEXT NOT NULL DEFAULT '',
      role          TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
      created_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS resources (
      id             TEXT PRIMARY KEY,
      owner_id       TEXT REFERENCES users(id) ON DELETE SET NULL,
      author_name    TEXT NOT NULL DEFAULT 'CampusHub Library',
      category       TEXT NOT NULL CHECK (category IN ('notes', 'pyq', 'practicals', 'programming')),
      sub_type       TEXT NOT NULL DEFAULT '',
      title          TEXT NOT NULL,
      description    TEXT NOT NULL,
      subject        TEXT NOT NULL,
      branch         TEXT NOT NULL,
      semester       INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 8),
      year           INTEGER,
      language       TEXT,
      tags           TEXT NOT NULL DEFAULT '[]',
      preview_points TEXT NOT NULL DEFAULT '[]',
      code_snippet   TEXT,
      file_disk_name TEXT NOT NULL,
      file_orig_name TEXT NOT NULL,
      file_mime      TEXT NOT NULL DEFAULT 'text/plain',
      file_size      INTEGER NOT NULL DEFAULT 0,
      downloads      INTEGER NOT NULL DEFAULT 0,
      featured       INTEGER NOT NULL DEFAULT 0,
      created_at     TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_resources_cat ON resources(category);
    CREATE INDEX IF NOT EXISTS idx_resources_filter ON resources(category, branch, semester);

    CREATE TABLE IF NOT EXISTS bookmarks (
      user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, resource_id)
    );

    CREATE TABLE IF NOT EXISTS download_logs (
      id            TEXT PRIMARY KEY,
      user_id       TEXT REFERENCES users(id) ON DELETE CASCADE,
      resource_id   TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
      downloaded_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_downloads_user ON download_logs(user_id, downloaded_at);

    CREATE TABLE IF NOT EXISTS study_tasks (
      id         TEXT PRIMARY KEY,
      user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      text       TEXT NOT NULL,
      done       INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id         TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL,
      subject    TEXT NOT NULL,
      message    TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

module.exports = { getDb, closeDb };
