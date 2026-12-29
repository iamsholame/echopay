import "server-only"
import { NextResponse } from "next/server"
import { getSessionToken } from "@/lib/server/session"

/** GET /api/v1/recipients — returns seeded recipient aliases */
export async function GET() {
  const token = await getSessionToken()
  if (!token) {
    return NextResponse.json(
      { error: { code: "SESSION_EXPIRED", message: "Session has expired", retryable: false }, requestId: crypto.randomUUID() },
      { status: 401 }
    )
  }

  // TODO (B2+): query DB for session-scoped recipients
  return NextResponse.json(
    {
      data: {
        recipients: [
          { id: "recipient-1", alias: "Amina Yusuf", verified: true },
          { id: "recipient-2", alias: "Chukwudi Obi", verified: true },
        ],
      },
      requestId: crypto.randomUUID(),
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  )
}
