import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getSessionToken } from "@/lib/server/session"

const HandoverSchema = z.object({
  actorType: z.enum(["agent", "customer"]),
  confirmation: z.enum(["CONFIRMED", "DISPUTED"]).optional(),
  issueCode: z.string().optional(),
})

/** POST /api/v1/cash/:id/handover — agent/customer reports cash handover status */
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

  const parsed = HandoverSchema.safeParse(body)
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

  // TODO (B5/B7): upsert cash_handover record, verify actor role, write audit
  return NextResponse.json(
    {
      data: {
        intentId,
        handoverStatus: parsed.data.actorType === "agent" ? "AGENT_REPORTED" : parsed.data.confirmation,
        note: "A debit receipt does not confirm physical cash delivery.",
      },
      requestId,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  )
}
