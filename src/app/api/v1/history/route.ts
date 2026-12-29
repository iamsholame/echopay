import "server-only"
import { NextResponse } from "next/server"
import { getSessionToken } from "@/lib/server/session"

/** GET /api/v1/history — paginated own committed transactions */
export async function GET() {
  const token = await getSessionToken()
  if (!token) {
    return NextResponse.json(
      { error: { code: "SESSION_EXPIRED", message: "Session has expired", retryable: false }, requestId: crypto.randomUUID() },
      { status: 401 }
    )
  }

  // TODO (B4): query ledger_transactions joined to intents for session-scoped customer
  return NextResponse.json(
    {
      data: { transactions: [], total: 0 },
      requestId: crypto.randomUUID(),
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  )
}
