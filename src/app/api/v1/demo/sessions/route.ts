import "server-only"
import { NextResponse } from "next/server"
import { generateSessionToken, setSessionCookie } from "@/lib/server/session"
import { AppError } from "@/lib/domain/errors"

/** POST /api/v1/demo/sessions — create an isolated seeded sandbox session */
export async function POST() {
  try {
    const [token] = generateSessionToken()

    // TODO (B2): persist session and seed actors/accounts in DB
    await setSessionCookie(token)

    return NextResponse.json(
      { data: { sessionStarted: true }, requestId: crypto.randomUUID() },
      { status: 201 }
    )
  } catch (err) {
    if (err instanceof AppError) {
      return NextResponse.json(
        { error: { code: err.code, message: err.message, retryable: err.retryable }, requestId: crypto.randomUUID() },
        { status: err.httpStatus }
      )
    }
    console.error("[POST /demo/sessions]", err)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred", retryable: true }, requestId: crypto.randomUUID() },
      { status: 503 }
    )
  }
}
