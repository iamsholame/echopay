/**
 * Intent state machine.
 * Terminal states: COMMITTED, REJECTED_MISMATCH, EXPIRED, CANCELLED, FAILED
 */

export type IntentStatus =
  | 'CREATED'
  | 'AWAITING_AGENT'
  | 'REVIEW_READY'
  | 'APPROVED'
  | 'COMMITTED'
  | 'REJECTED_MISMATCH'
  | 'EXPIRED'
  | 'CANCELLED'
  | 'FAILED'

export type IntentType = 'transfer' | 'cashout'

export const TERMINAL_STATES = new Set<IntentStatus>([
  'COMMITTED',
  'REJECTED_MISMATCH',
  'EXPIRED',
  'CANCELLED',
  'FAILED',
])

export function isTerminal(status: IntentStatus): boolean {
  return TERMINAL_STATES.has(status)
}

/** Allowed transitions. Returns true if the transition is valid. */
const TRANSITIONS: Partial<Record<IntentStatus, IntentStatus[]>> = {
  CREATED: ['REVIEW_READY', 'AWAITING_AGENT', 'CANCELLED', 'EXPIRED'],
  AWAITING_AGENT: ['REVIEW_READY', 'REJECTED_MISMATCH', 'CANCELLED', 'EXPIRED'],
  REVIEW_READY: ['APPROVED', 'CANCELLED', 'EXPIRED'],
  APPROVED: ['COMMITTED', 'FAILED'],
}

export function canTransition(from: IntentStatus, to: IntentStatus): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false
}
