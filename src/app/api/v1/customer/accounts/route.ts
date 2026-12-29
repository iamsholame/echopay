import "server-only"
import { NextResponse } from "next/server"
import { getSessionToken } from "@/lib/server/session"

/** GET /api/v1/customer/accounts — returns only the scoped synthetic balances */
export async function GET() {
  const token = await getSessionToken()
  if (!token) {
    return NextResponse.json(
      { error: { code: "SESSION_EXPIRED", message: "Session has expired", retryable: false }, requestId: crypto.randomUUID() },
      { status: 401 }
    )
  }

  // TODO (B2+): query DB for session-scoped accounts
  // Returning sandbox stub — balance will come from committed ledger once DB is wired
  return NextResponse.json(
    {
      data: {
        accounts: [
          {
            id: "sandbox-account-1",
            currency: "NGN",
            kind: "current",
            balanceMinor: "4550000",
            balanceDisplay: "₦45,500.00",
          },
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
