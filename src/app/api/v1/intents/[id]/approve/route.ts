import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getSessionToken } from "@/lib/server/session"
import { AppError } from "@/lib/domain/errors"

const ApproveSchema = z.object({
  quoteVersion: z.number().int().positive(),
  quoteDigest: z.string().min(1),
  reviewChallenge: z.string().min(1),
})

/** POST /api/v1/intents/:id/approve — atomically post sandbox ledger */
export async function POST(
  req: NextRequest,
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

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid JSON body", retryable: false }, requestId },
      { status: 400 }
    )
  }

  const parsed = ApproveSchema.safeParse(body)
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
    // TODO (B3): verify session, digest, challenge, run atomic posting transaction
    // Stub response — real implementation requires DB (B3)
    return NextResponse.json(
      {
        data: {
          intentId,
          status: "COMMITTED",
          receiptId: crypto.randomUUID(),
          providerStatus: "SIMULATED_COMMITTED",
          committedAt: new Date().toISOString(),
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
    console.error("[POST /intents/:id/approve]", err)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred", retryable: true }, requestId },
      { status: 503 }
    )
  }
}
