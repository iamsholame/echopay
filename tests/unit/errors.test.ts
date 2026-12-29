import { describe, it, expect } from "vitest"
import { AppError, notFound, roleViolation, sessionExpired, insufficientBalance, amountMismatch, feeMismatch } from "@/lib/domain/errors"

describe("AppError", () => {
  it("creates an error with correct code and httpStatus", () => {
    const err = new AppError("NOT_FOUND", "not found", false, 404)
    expect(err.code).toBe("NOT_FOUND")
    expect(err.httpStatus).toBe(404)
    expect(err.retryable).toBe(false)
    expect(err).toBeInstanceOf(Error)
  })
})

describe("helpers", () => {
  it("notFound returns 404", () => {
    const e = notFound("intent")
    expect(e.httpStatus).toBe(404)
    expect(e.code).toBe("NOT_FOUND")
  })

  it("roleViolation returns 403", () => {
    expect(roleViolation().httpStatus).toBe(403)
  })

  it("sessionExpired returns 401", () => {
    expect(sessionExpired().httpStatus).toBe(401)
  })

  it("insufficientBalance returns 422", () => {
    expect(insufficientBalance().httpStatus).toBe(422)
  })

  it("amountMismatch returns 409", () => {
    expect(amountMismatch().code).toBe("AMOUNT_MISMATCH")
    expect(amountMismatch().httpStatus).toBe(409)
  })

  it("feeMismatch returns 409", () => {
    expect(feeMismatch().code).toBe("FEE_MISMATCH")
  })
})
