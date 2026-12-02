import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Session token signing, kept free of Next request APIs so the middleware (and
 * anything else running before render) can verify a cookie with it.
 */

export const sessionCookieName = "sri_admin";
export const sessionMaxAge = 60 * 60 * 24 * 7; // 7 days

/**
 * `secure` follows the scheme, not NODE_ENV: a local `next start` is production
 * mode but still plain http, and a Secure cookie set there is dropped by the
 * browser. Vercel always serves https; anywhere else can opt in explicitly.
 */
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: Boolean(process.env.VERCEL) || process.env.COOKIE_SECURE === "1",
  path: "/",
};

function sessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set to at least 32 characters.");
  }
  return secret;
}

export function signExpiry(expiresAt: number) {
  return createHmac("sha256", sessionSecret()).update(`admin:${expiresAt}`).digest("hex");
}

export function createSession(): { value: string; maxAge: number } {
  const expiresAt = Date.now() + sessionMaxAge * 1000;
  return { value: `${expiresAt}.${signExpiry(expiresAt)}`, maxAge: sessionMaxAge };
}

export function isSessionValid(raw: string | undefined): boolean {
  if (!raw) return false;

  const [expiresRaw, signature] = raw.split(".");
  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || !signature) return false;
  if (expiresAt < Date.now()) return false;

  const expected = Buffer.from(signExpiry(expiresAt), "hex");
  const actual = Buffer.from(signature, "hex");
  if (expected.length !== actual.length) return false;

  return timingSafeEqual(expected, actual);
}
