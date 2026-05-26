import "server-only";
import path from "node:path";
import fs from "node:fs";
import Database from "better-sqlite3";

const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), "data");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, "motionlinx.db");

// Reuse a single connection across hot reloads in dev.
declare global {
  // eslint-disable-next-line no-var
  var __motionlinx_db: Database.Database | undefined;
}

function init(database: Database.Database): Database.Database {
  database.pragma("journal_mode = WAL");
  database.pragma("foreign_keys = ON");
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uid TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_users_uid ON users(uid);

    CREATE TABLE IF NOT EXISTS store_balances (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      credits INTEGER NOT NULL DEFAULT 0,
      gold_premium INTEGER NOT NULL DEFAULT 0,
      unlock_keys INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS tool_purchases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      tool_id TEXT NOT NULL,
      purchased_at INTEGER NOT NULL,
      UNIQUE(user_id, tool_id)
    );
  `);
  return database;
}

export const db: Database.Database =
  globalThis.__motionlinx_db ?? init(new Database(DB_PATH));

if (!globalThis.__motionlinx_db) {
  globalThis.__motionlinx_db = db;
}
