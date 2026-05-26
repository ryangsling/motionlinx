import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { purchaseTool, InsufficientFundsError, AlreadyPurchasedError } from "@/lib/store";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { toolId, costCredits } = body;

  if (!toolId || typeof costCredits !== "number" || costCredits < 0) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  try {
    const balance = purchaseTool(session.userId, toolId, costCredits);
    return NextResponse.json({ success: true, balance });
  } catch (e) {
    if (e instanceof InsufficientFundsError) {
      return NextResponse.json(
        { error: "Insufficient credits", balance: e.balance },
        { status: 402 },
      );
    }
    if (e instanceof AlreadyPurchasedError) {
      return NextResponse.json(
        { error: "Tool already purchased" },
        { status: 409 },
      );
    }
    throw e;
  }
}
