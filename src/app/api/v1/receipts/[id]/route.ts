import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { getSessionToken } from "@/lib/server/session"

/** GET /api/v1/receipts/:id — authoritative ledger receipt */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const requestId = crypto.randomUUID()
  const token = await getSessionToken()

  if (!token) {
    return NextResponse.json(
      { error: { code: "SESSION_EXPIRED", message: "Session has expired", retryable: false }, requestId },
      { status: 401 }
    )
  }

  // TODO (B4): fetch committed ledger transaction by id, verify session scope
  return NextResponse.json(
    {
      data: {
        receiptId: id,
        status: "COMMITTED",
        providerStatus: "SIMULATED_COMMITTED",
      },
      requestId,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  )
}
