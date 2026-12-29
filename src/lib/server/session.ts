import "server-only"
import { cookies } from "next/headers"
import crypto from "node:crypto"

const SESSION_COOKIE = "hearmypay_session"

export interface SessionPayload {
  sessionId: string
  role: "customer" | "agent" | "system"
  actorId: string
}

/** Create a new high-entropy session token (plain). Returns [token, hash]. */
export function generateSessionToken(): [string, string] {
  const token = crypto.randomBytes(32).toString("hex")
  const hash = crypto.createHash("sha256").update(token).digest("hex")
  return [token, hash]
}

/** Hash a token for storage. */
export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex")
}

/** Set the session cookie. HttpOnly, SameSite=Strict, Secure in production. */
export async function setSessionCookie(token: string, ttlHours = 24): Promise<void> {
  const store = await cookies()
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: ttlHours * 60 * 60,
    path: "/",
  })
}

/** Read and return the raw session token from the cookie, or null. */
export async function getSessionToken(): Promise<string | null> {
  const store = await cookies()
  return store.get(SESSION_COOKIE)?.value ?? null
}

/** Clear the session cookie. */
export async function clearSessionCookie(): Promise<void> {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
}
