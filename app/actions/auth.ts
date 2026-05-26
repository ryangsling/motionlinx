"use server";

import { revalidatePath } from "next/cache";
import { createUser, verifyLogin, AuthValidationError } from "@/lib/users";
import { getSession } from "@/lib/auth";

export type AuthResult =
  | { ok: true }
  | { ok: false; error: string };

function errorMessage(e: unknown, fallback: string): string {
  if (e instanceof AuthValidationError) return e.message;
  if (e instanceof Error) {
    // Don't leak DB/internal messages to clients.
    if (e.message && e.message.length < 200) return e.message;
  }
  return fallback;
}

export async function loginAction(formData: FormData): Promise<AuthResult> {
  try {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    if (!email || !password) {
      return { ok: false, error: "Email and passphrase are required" };
    }
    const user = await verifyLogin(email, password);
    if (!user) {
      return { ok: false, error: "Invalid email or passphrase" };
    }
    const session = await getSession();
    session.userId = user.id;
    await session.save();
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: errorMessage(e, "Sign-in failed") };
  }
}

export async function signupAction(formData: FormData): Promise<AuthResult> {
  try {
    const email = String(formData.get("email") ?? "");
    const name = String(formData.get("name") ?? "");
    const password = String(formData.get("password") ?? "");
    const user = await createUser({ email, name, password });
    const session = await getSession();
    session.userId = user.id;
    await session.save();
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: errorMessage(e, "Account creation failed") };
  }
}

export async function logoutAction(): Promise<{ ok: true }> {
  const session = await getSession();
  session.destroy();
  revalidatePath("/", "layout");
  return { ok: true };
}
