import { describe, it, expect } from "vitest"
import { nextState, getPrompt, PROMPTS } from "@/lib/adapters/simulator-voice"

describe("getPrompt", () => {
  it("returns the English prompt by default", () => {
    expect(getPrompt("greeting")).toBe(PROMPTS.greeting.en)
  })

  it("returns the Hausa prompt when requested", () => {
    expect(getPrompt("greeting", "ha")).toBe(PROMPTS.greeting.ha)
  })

  it("returns empty string for unknown key", () => {
    expect(getPrompt("does_not_exist")).toBe("")
  })
})

describe("nextState", () => {
  it("transitions MAIN_MENU → TRANSFER_AMOUNT on key 1", () => {
    expect(nextState("MAIN_MENU", "1")).toBe("TRANSFER_AMOUNT")
  })

  it("transitions MAIN_MENU → CASHOUT_AMOUNT on key 2", () => {
    expect(nextState("MAIN_MENU", "2")).toBe("CASHOUT_AMOUNT")
  })

  it("transitions MAIN_MENU → CANCELLED on key 0", () => {
    expect(nextState("MAIN_MENU", "0")).toBe("CANCELLED")
  })

  it("stays in MAIN_MENU on invalid key", () => {
    expect(nextState("MAIN_MENU", "9")).toBe("MAIN_MENU")
  })

  it("transitions REVIEW → CONFIRMED on key 1", () => {
    expect(nextState("REVIEW", "1")).toBe("CONFIRMED")
  })

  it("transitions REVIEW → CANCELLED on key 0", () => {
    expect(nextState("REVIEW", "0")).toBe("CANCELLED")
  })
})
