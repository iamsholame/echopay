import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getSessionToken } from "@/lib/server/session"
import { AppError } from "@/lib/domain/errors"

const CreateIntentSchema = z.object({
  type: z.enum(["transfer", "cashout"]),
  recipientId: z.string().uuid().optional(),
  agentId: z.string().uuid().optional(),
  amountMinor: z.string().regex(/^\d+$/, "amountMinor must be a positive integer string"),
  expectedFeeMinor: z.string().regex(/^\d+$/, "expectedFeeMinor must be a non-negative integer string"),
  currency: z.literal("NGN"),
})

/** POST /api/v1/intents — customer creates a new intent */
export async function POST(req: NextRequest) {
  const requestId = crypto.randomUUID()
  const token = await getSessionToken()
  if (!token) {
    return NextResponse.json(
      { error: { code: "SESSION_EXPIRED", message: "Session has expired", retryable: false }, requestId },
      { status: 401 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid JSON body", retryable: false }, requestId },
      { status: 400 }
    )
  }

  const parsed = CreateIntentSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: parsed.error.issues.map((i) => i.message).join("; "),
          retryable: false,
        },
        requestId,
      },
      { status: 400 }
    )
  }

  try {
    const { type, amountMinor, expectedFeeMinor, currency } = parsed.data

    // TODO (B3): persist intent, derive quote, store digest in DB
    const intentId = crypto.randomUUID()
    const reference = `HMP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    return NextResponse.json(
      {
        data: {
          intentId,
          reference,
          type,
          amountMinor,
          expectedFeeMinor,
          currency,
          status: type === "cashout" ? "AWAITING_AGENT" : "REVIEW_READY",
          expiresAt: expiresAt.toISOString(),
          quoteVersion: 1,
        },
        requestId,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    )
  } catch (err) {
    if (err instanceof AppError) {
      return NextResponse.json(
        { error: { code: err.code, message: err.message, retryable: err.retryable }, requestId },
        { status: err.httpStatus }
      )
    }
    console.error("[POST /intents]", err)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred", retryable: true }, requestId },
      { status: 503 }
    )
  }
}
