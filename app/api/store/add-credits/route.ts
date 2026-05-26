import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { getBalance } from "@/lib/store";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { credits } = body;

  if (typeof credits !== "number" || credits <= 0 || credits > 10000) {
    return NextResponse.json({ error: "Invalid credit amount" }, { status: 400 });
  }

  db.prepare(
    `INSERT INTO store_balances (user_id, credits, gold_premium, unlock_keys)
     VALUES (?, ?, 0, 0)
     ON CONFLICT(user_id) DO UPDATE SET credits = credits + ?`,
  ).run(session.userId, credits, credits);

  const balance = getBalance(session.userId);
  return NextResponse.json({ success: true, balance });
}
