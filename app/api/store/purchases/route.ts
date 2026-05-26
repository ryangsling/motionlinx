import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getUserPurchases } from "@/lib/store";

export async function GET() {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ toolIds: [] });
  }

  const toolIds = getUserPurchases(session.userId);
  return NextResponse.json({ toolIds });
}
