import "server-only"
/**
 * Sandbox payment adapter.
 * All operations are simulated — no real money moves.
 * The actual ledger write happens atomically in the DB posting function.
 */

export interface PaymentQuote {
  amountMinor: bigint
  feeMinor: bigint
  totalMinor: bigint
  currency: string
  providerStatus: "SIMULATED_QUOTED"
  expiresAt: Date
}

export interface PaymentResult {
  providerStatus: "SIMULATED_COMMITTED"
  executionKey: string
  committedAt: Date
}

/** Quote a transfer fee. In sandbox, fee is always the fixed fixture. */
export function quoteTransfer(amountMinor: bigint, feeMinor: bigint, currency: string): PaymentQuote {
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000) // 5 minutes
  return {
    amountMinor,
    feeMinor,
    totalMinor: amountMinor + feeMinor,
    currency,
    providerStatus: "SIMULATED_QUOTED",
    expiresAt,
  }
}

/** Simulate a committed payment result. The real write is in the DB. */
export function simulateCommit(executionKey: string): PaymentResult {
  return {
    providerStatus: "SIMULATED_COMMITTED",
    executionKey,
    committedAt: new Date(),
  }
}
