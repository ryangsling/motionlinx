import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getBalance } from "@/lib/store";

export async function GET() {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const balance = getBalance(session.userId);
  return NextResponse.json(balance);
}
