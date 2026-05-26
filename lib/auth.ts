import "server-only";
import { cookies } from "next/headers";
import { getIronSession, type SessionOptions } from "iron-session";
import { getUserById, type User } from "./users";

export interface SessionData {
  userId?: number;
}

function getSessionOptions(): SessionOptions {
  const secret = process.env.SESSION_SECRET ?? "";
  if (secret.length < 32) {
    throw new Error(
      "SESSION_SECRET environment variable is missing or shorter than 32 characters. " +
        "Set it in docker-compose.yml (or .env) before running the app.",
    );
  }
  return {
    password: secret,
    cookieName: "motionlinx_session",
    cookieOptions: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    },
  };
}

export async function getSession() {
  return getIronSession<SessionData>(cookies(), getSessionOptions());
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  if (!session.userId) return null;
  return getUserById(session.userId);
}
