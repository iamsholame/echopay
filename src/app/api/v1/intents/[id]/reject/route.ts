import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { getSessionToken } from "@/lib/server/session"
import { AppError } from "@/lib/domain/errors"

/** POST /api/v1/intents/:id/reject — customer explicitly rejects an intent */
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: intentId } = await params
  const requestId = crypto.randomUUID()
  const token = await getSessionToken()

  if (!token) {
    return NextResponse.json(
      { error: { code: "SESSION_EXPIRED", message: "Session has expired", retryable: false }, requestId },
      { status: 401 }
    )
  }

  try {
    // TODO (B3): verify ownership, transition to CANCELLED in DB
    return NextResponse.json(
      { data: { intentId, status: "CANCELLED" }, requestId },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    )
  } catch (err) {
    if (err instanceof AppError) {
      return NextResponse.json(
        { error: { code: err.code, message: err.message, retryable: err.retryable }, requestId },
        { status: err.httpStatus }
      )
    }
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred", retryable: true }, requestId },
      { status: 503 }
    )
  }
}
