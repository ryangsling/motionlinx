import "server-only";
import bcrypt from "bcryptjs";
import { db } from "./db";

export interface User {
  id: number;
  uid: string;
  email: string;
  name: string;
  created_at: number;
  updated_at: number;
}

interface UserRow extends User {
  password_hash: string;
}

const BCRYPT_ROUNDS = 12;
const UID_RETRY_LIMIT = 12;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateUidCandidate(): string {
  // 100000–999999 — 6 digits, no leading zero.
  return String(Math.floor(Math.random() * 900000) + 100000);
}

export class AuthValidationError extends Error {}

function validateSignup(email: string, name: string, password: string): {
  email: string;
  name: string;
} {
  const e = email.trim().toLowerCase();
  const n = name.trim();
  if (!EMAIL_RE.test(e)) throw new AuthValidationError("Enter a valid email");
  if (n.length < 2 || n.length > 60) {
    throw new AuthValidationError("Name must be 2–60 characters");
  }
  if (password.length < 8) {
    throw new AuthValidationError("Passphrase must be at least 8 characters");
  }
  if (password.length > 200) {
    throw new AuthValidationError("Passphrase is too long");
  }
  return { email: e, name: n };
}

export async function createUser(input: {
  email: string;
  name: string;
  password: string;
}): Promise<User> {
  const { email, name } = validateSignup(input.email, input.name, input.password);

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    throw new AuthValidationError("An account with this email already exists");
  }

  const password_hash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
  const now = Date.now();

  const insertStmt = db.prepare(`
    INSERT INTO users (uid, email, name, password_hash, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (let attempt = 0; attempt < UID_RETRY_LIMIT; attempt++) {
    const candidate = generateUidCandidate();
    try {
      const result = insertStmt.run(
        candidate,
        email,
        name,
        password_hash,
        now,
        now,
      );
      return {
        id: Number(result.lastInsertRowid),
        uid: candidate,
        email,
        name,
        created_at: now,
        updated_at: now,
      };
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      // UID collision — try again. Anything else, surface immediately.
      if (msg.includes("UNIQUE constraint failed: users.uid")) continue;
      throw e;
    }
  }
  throw new Error("Could not generate a unique UID after multiple attempts");
}

export async function verifyLogin(
  email: string,
  password: string,
): Promise<User | null> {
  const lower = email.trim().toLowerCase();
  if (!EMAIL_RE.test(lower) || !password) return null;

  const row = db
    .prepare(
      `SELECT id, uid, email, name, password_hash, created_at, updated_at
         FROM users WHERE email = ?`,
    )
    .get(lower) as UserRow | undefined;

  if (!row) {
    // Constant-time-ish dummy compare so we don't leak email enumeration via timing.
    await bcrypt.compare(password, "$2a$12$" + "a".repeat(53));
    return null;
  }

  const ok = await bcrypt.compare(password, row.password_hash);
  if (!ok) return null;

  return {
    id: row.id,
    uid: row.uid,
    email: row.email,
    name: row.name,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export function getUserById(id: number): User | null {
  const row = db
    .prepare(
      `SELECT id, uid, email, name, created_at, updated_at
         FROM users WHERE id = ?`,
    )
    .get(id) as User | undefined;
  return row ?? null;
}

export function countUsers(): number {
  const row = db.prepare("SELECT COUNT(*) AS n FROM users").get() as { n: number };
  return row.n;
}
