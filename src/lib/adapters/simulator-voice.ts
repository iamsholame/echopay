/**
 * Voice / IVR simulator adapter.
 * Pure logic — no server-only imports, unit-testable.
 * No real telephony provider. All sessions interact with the sandbox DB via API routes.
 */

export type VoiceMenuOption = "1" | "2" | "3" | "4" | "0"
export type VoiceSessionState =
  | "GREETING"
  | "MAIN_MENU"
  | "TRANSFER_AMOUNT"
  | "CASHOUT_AMOUNT"
  | "REVIEW"
  | "CONFIRMED"
  | "CANCELLED"
  | "TIMED_OUT"

export interface VoicePrompt {
  key: string
  en: string
  ha: string
}

export const PROMPTS: Record<string, VoicePrompt> = {
  greeting: {
    key: "greeting",
    en: "Welcome to HearMyPay.",
    ha: "Barka da zuwa HearMyPay.",
  },
  mainMenu: {
    key: "mainMenu",
    en: "Press 1 to transfer, 2 to withdraw cash, 3 for balance, 4 to repeat, 0 to exit.",
    ha: "Danna 1 don canja kuɗi, 2 don fitar da kuɗi, 3 don duba ma'auni, 4 don maimaitawa, 0 don fita.",
  },
  confirmTransfer: {
    key: "confirmTransfer",
    en: "Press 1 to confirm and approve, 0 to cancel.",
    ha: "Danna 1 don tabbatar da amincewa, 0 don soke.",
  },
  cancelled: {
    key: "cancelled",
    en: "Transaction cancelled. Goodbye.",
    ha: "An soke ma'amala. Sai anjima.",
  },
  outboundNotice: {
    key: "outboundNotice",
    en: "A transaction is waiting for your review. Use your saved official service number or the accessible app. Do not share your banking PIN or OTP.",
    ha: "Ana jiran ku don duba ma'amala. Yi amfani da lambar sabis ɗinku ko app mai sauƙi. Kada ku raba PIN ko OTP ɗin banki.",
  },
}

export function getPrompt(key: string, locale: "en" | "ha" = "en"): string {
  const prompt = PROMPTS[key]
  if (!prompt) return ""
  return prompt[locale]
}

export function nextState(
  current: VoiceSessionState,
  input: string
): VoiceSessionState {
  if (current === "MAIN_MENU") {
    if (input === "1") return "TRANSFER_AMOUNT"
    if (input === "2") return "CASHOUT_AMOUNT"
    if (input === "0") return "CANCELLED"
    return "MAIN_MENU"
  }
  if (current === "REVIEW") {
    if (input === "1") return "CONFIRMED"
    if (input === "0") return "CANCELLED"
    return "REVIEW"
  }
  return current
}
