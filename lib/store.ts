import "server-only";
import { db } from "./db";

export interface StoreBalance {
  userId: number;
  credits: number;
  goldPremium: number;
  unlockKeys: number;
}

export interface ToolPurchase {
  id: number;
  userId: number;
  toolId: string;
  purchasedAt: number;
}

const INITIAL_CREDITS = 30;
const INITIAL_GOLD_PREMIUM = 0;
const INITIAL_UNLOCK_KEYS = 0;

function ensureBalanceRow(userId: number): void {
  db.prepare(
    `INSERT OR IGNORE INTO store_balances (user_id, credits, gold_premium, unlock_keys)
     VALUES (?, ?, ?, ?)`,
  ).run(userId, INITIAL_CREDITS, INITIAL_GOLD_PREMIUM, INITIAL_UNLOCK_KEYS);
}

export function getBalance(userId: number): StoreBalance {
  ensureBalanceRow(userId);
  const row = db
    .prepare(
      `SELECT user_id AS userId, credits, gold_premium AS goldPremium, unlock_keys AS unlockKeys
       FROM store_balances WHERE user_id = ?`,
    )
    .get(userId) as StoreBalance | undefined;

  return row ?? {
    userId,
    credits: INITIAL_CREDITS,
    goldPremium: INITIAL_GOLD_PREMIUM,
    unlockKeys: INITIAL_UNLOCK_KEYS,
  };
}

export function isToolPurchased(userId: number, toolId: string): boolean {
  const row = db
    .prepare(
      `SELECT 1 FROM tool_purchases WHERE user_id = ? AND tool_id = ?`,
    )
    .get(userId, toolId);
  return !!row;
}

export function getUserPurchases(userId: number): string[] {
  const rows = db
    .prepare(
      `SELECT tool_id FROM tool_purchases WHERE user_id = ?`,
    )
    .all(userId) as { tool_id: string }[];
  return rows.map((r) => r.tool_id);
}

export class InsufficientFundsError extends Error {
  constructor(public balance: StoreBalance) {
    super("Insufficient credits");
  }
}

export class AlreadyPurchasedError extends Error {
  constructor(public toolId: string) {
    super(`Tool "${toolId}" already purchased`);
  }
}

export function purchaseTool(userId: number, toolId: string, costCredits: number): StoreBalance {
  ensureBalanceRow(userId);

  const already = isToolPurchased(userId, toolId);
  if (already) throw new AlreadyPurchasedError(toolId);

  const balance = getBalance(userId);
  if (balance.credits < costCredits) throw new InsufficientFundsError(balance);

  const now = Date.now();

  const purchase = db.transaction(() => {
    db.prepare(
      `UPDATE store_balances SET credits = credits - ? WHERE user_id = ?`,
    ).run(costCredits, userId);

    db.prepare(
      `INSERT INTO tool_purchases (user_id, tool_id, purchased_at) VALUES (?, ?, ?)`,
    ).run(userId, toolId, now);
  });

  purchase();

  return getBalance(userId);
}
