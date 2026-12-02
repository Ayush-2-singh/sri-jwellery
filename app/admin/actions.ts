"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  clearAttempts,
  createSession,
  recordFailedAttempt,
  sessionCookieName,
  sessionCookieOptions,
  tooManyAttempts,
  verifyPassword,
} from "@/lib/auth";

export type LoginState = { error?: string };

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function login(_previous: LoginState, form: FormData): Promise<LoginState> {
  const password = String(form.get("password") ?? "");
  if (!password) return { error: "Enter the password." };

  const key = await clientKey();
  if (tooManyAttempts(key)) {
    return { error: "Too many attempts. Wait fifteen minutes and try again." };
  }

  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!stored) {
    console.error("ADMIN_PASSWORD_HASH is not set");
    return { error: "Admin is not configured yet. Set ADMIN_PASSWORD_HASH." };
  }

  if (!verifyPassword(password, stored)) {
    recordFailedAttempt(key);
    return { error: "Wrong password." };
  }

  clearAttempts(key);

  const session = createSession();
  const jar = await cookies();
  jar.set(sessionCookieName, session.value, {
    ...sessionCookieOptions,
    maxAge: session.maxAge,
  });

  redirect("/admin");
}

export async function logout(): Promise<void> {
  const jar = await cookies();
  jar.delete(sessionCookieName);
  redirect("/admin/login");
}
