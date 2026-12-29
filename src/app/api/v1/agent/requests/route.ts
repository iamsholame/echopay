import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getSessionToken } from "@/lib/server/session"
import { AppError } from "@/lib/domain/errors"

const AgentRequestSchema = z.object({
  reference: z.string().min(1),
  amountMinor: z.string().regex(/^\d+$/, "amountMinor must be a positive integer string"),
  feeMinor: z.string().regex(/^\d+$/, "feeMinor must be a non-negative integer string"),
  currency: z.literal("NGN"),
})

/** POST /api/v1/agent/requests — agent submits amount/fee for a reference */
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

  const parsed = AgentRequestSchema.safeParse(body)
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
    // TODO (B3): look up intent by reference, compare amounts, transition state
    // Stub — will return REVIEW_READY or REJECTED_MISMATCH from DB
    return NextResponse.json(
      {
        data: {
          status: "REVIEW_READY",
          intentId: crypto.randomUUID(),
          amountMinor: parsed.data.amountMinor,
          feeMinor: parsed.data.feeMinor,
          currency: parsed.data.currency,
        },
        requestId,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    )
  } catch (err) {
    if (err instanceof AppError) {
      return NextResponse.json(
        { error: { code: err.code, message: err.message, retryable: err.retryable }, requestId },
        { status: err.httpStatus }
      )
    }
    console.error("[POST /agent/requests]", err)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred", retryable: true }, requestId },
      { status: 503 }
    )
  }
}
