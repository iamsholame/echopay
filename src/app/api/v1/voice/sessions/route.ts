import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getSessionToken } from "@/lib/server/session"
import { PROMPTS } from "@/lib/adapters/simulator-voice"

const CreateVoiceSessionSchema = z.object({
  locale: z.enum(["en", "ha"]).default("en"),
  mode: z.enum(["inbound", "outbound"]).default("inbound"),
})

/** POST /api/v1/voice/sessions — create a simulated call session */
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
    body = {}
  }

  const parsed = CreateVoiceSessionSchema.safeParse(body)
  const { locale, mode } = parsed.success ? parsed.data : { locale: "en" as const, mode: "inbound" as const }

  const sessionId = crypto.randomUUID()
  const greeting = PROMPTS.greeting[locale]
  const menu = PROMPTS.mainMenu[locale]

  return NextResponse.json(
    {
      data: {
        voiceSessionId: sessionId,
        state: "MAIN_MENU",
        locale,
        mode,
        prompt: `${greeting} ${menu}`,
        simulationNotice: "This is a simulated telephone session. No real calls are made.",
      },
      requestId,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  )
}
