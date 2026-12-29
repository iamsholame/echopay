export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'SESSION_EXPIRED'
  | 'ROLE_VIOLATION'
  | 'NOT_FOUND'
  | 'STALE_INTENT'
  | 'QUOTA_EXCEEDED'
  | 'INSUFFICIENT_BALANCE'
  | 'AMOUNT_MISMATCH'
  | 'FEE_MISMATCH'
  | 'CURRENCY_MISMATCH'
  | 'AGENT_MISMATCH'
  | 'INTENT_EXPIRED'
  | 'ALREADY_COMMITTED'
  | 'IDEMPOTENCY_CONFLICT'
  | 'INTERNAL_ERROR'

export class AppError extends Error {
  readonly code: ErrorCode
  readonly retryable: boolean
  readonly httpStatus: number

  constructor(code: ErrorCode, message: string, retryable = false, httpStatus = 400) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.retryable = retryable
    this.httpStatus = httpStatus
  }
}

export function notFound(resource: string): AppError {
  return new AppError('NOT_FOUND', `${resource} not found`, false, 404)
}

export function roleViolation(msg = 'Forbidden'): AppError {
  return new AppError('ROLE_VIOLATION', msg, false, 403)
}

export function sessionExpired(): AppError {
  return new AppError('SESSION_EXPIRED', 'Session has expired', false, 401)
}

export function insufficientBalance(): AppError {
  return new AppError('INSUFFICIENT_BALANCE', 'Insufficient balance for this transaction', false, 422)
}

export function amountMismatch(): AppError {
  return new AppError('AMOUNT_MISMATCH', 'Amount does not match the recorded intent', false, 409)
}

export function feeMismatch(): AppError {
  return new AppError('FEE_MISMATCH', 'Fee does not match the recorded intent', false, 409)
}
