import "server-only"

function required(key: string): string {
  const val = process.env[key]
  if (!val) throw new Error(`Missing required env var: ${key}`)
  return val
}

function optional(key: string, fallback: string): string {
  return process.env[key] ?? fallback
}

export const config = {
  sessionSecret: required("SESSION_SECRET"),
  databaseUrl: required("DATABASE_URL"),
  appMode: optional("APP_MODE", "sandbox") as "sandbox",
  demo: {
    maxOperations: parseInt(optional("DEMO_SESSION_MAX_OPERATIONS", "50"), 10),
    sessionTtlHours: parseInt(optional("DEMO_SESSION_TTL_HOURS", "24"), 10),
    reviewTtlMinutes: parseInt(optional("DEMO_REVIEW_TTL_MINUTES", "5"), 10),
    referenceTtlMinutes: parseInt(optional("DEMO_REFERENCE_TTL_MINUTES", "5"), 10),
  },
  sandbox: {
    /** Fixed fee schedule — kobo */
    transferFeeMinor: 100000n,  // ₦10 (1000 kobo)
    cashoutFeeMinor: 1000000n,  // ₦100 (10000 kobo)
    /** Seed customer balance */
    seedBalanceMinor: 4550000n, // ₦45,500
  },
} as const
