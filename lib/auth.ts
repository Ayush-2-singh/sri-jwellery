import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isSessionValid, sessionCookieName } from "./session";

/**
 * One admin, one password, one signed cookie.
 *
 * There is no user table because there is no second user. The password never
 * exists in plaintext anywhere except in the login request; only its scrypt
 * hash lives in the environment.
 */

const SCRYPT_KEYLEN = 64;

export {
  createSession,
  isSessionValid,
  sessionCookieName,
  sessionCookieOptions,
  sessionMaxAge,
} from "./session";

/** `scrypt:<saltHex>:<keyHex>` — self-describing so the format can evolve. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const key = scryptSync(password, salt, SCRYPT_KEYLEN);
  return `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;

  const salt = Buffer.from(parts[1], "hex");
  const expected = Buffer.from(parts[2], "hex");
  if (salt.length === 0 || expected.length === 0) return false;

  const actual = scryptSync(password, salt, expected.length);
  return timingSafeEqual(actual, expected);
}

/**
 * Server-side gate. The middleware is the real fence; this is depth behind it.
 *
 * `connection()` first: the session check reads the clock, and a prerender pass
 * would otherwise fail on that unstable value instead of deferring to request
 * time.
 */
export async function requireAdmin() {
  await connection();
  const jar = await cookies();
  if (!isSessionValid(jar.get(sessionCookieName)?.value)) {
    redirect("/admin/login");
  }
}

export async function isAdmin(): Promise<boolean> {
  await connection();
  const jar = await cookies();
  return isSessionValid(jar.get(sessionCookieName)?.value);
}

/**
 * Best-effort throttle. Serverless instances are ephemeral, so this raises the
 * cost of guessing without pretending to be a real rate limiter.
 */
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export function tooManyAttempts(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) return false;
  return entry.count >= MAX_ATTEMPTS;
}

export function recordFailedAttempt(key: string): void {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  entry.count += 1;
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
