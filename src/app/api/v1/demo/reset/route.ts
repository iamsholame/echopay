import "server-only"
import { NextResponse } from "next/server"
import { clearSessionCookie, generateSessionToken, setSessionCookie } from "@/lib/server/session"

/** POST /api/v1/demo/reset — close current session and start fresh */
export async function POST() {
  await clearSessionCookie()
  const [token] = generateSessionToken()
  // TODO (B2): persist new session and re-seed
  await setSessionCookie(token)

  return NextResponse.json(
    { data: { reset: true }, requestId: crypto.randomUUID() },
    { status: 200 }
  )
}
