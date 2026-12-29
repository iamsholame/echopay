import { describe, it, expect } from 'vitest'
import { canTransition, isTerminal, TERMINAL_STATES } from '@/lib/domain/intent'

describe('isTerminal', () => {
  it('returns true for all terminal states', () => {
    for (const state of TERMINAL_STATES) {
      expect(isTerminal(state)).toBe(true)
    }
  })

  it('returns false for non-terminal states', () => {
    expect(isTerminal('CREATED')).toBe(false)
    expect(isTerminal('REVIEW_READY')).toBe(false)
    expect(isTerminal('AWAITING_AGENT')).toBe(false)
  })
})

describe('canTransition', () => {
  it('allows valid transitions', () => {
    expect(canTransition('CREATED', 'REVIEW_READY')).toBe(true)
    expect(canTransition('CREATED', 'AWAITING_AGENT')).toBe(true)
    expect(canTransition('AWAITING_AGENT', 'REVIEW_READY')).toBe(true)
    expect(canTransition('AWAITING_AGENT', 'REJECTED_MISMATCH')).toBe(true)
    expect(canTransition('REVIEW_READY', 'APPROVED')).toBe(true)
    expect(canTransition('APPROVED', 'COMMITTED')).toBe(true)
  })

  it('denies invalid transitions', () => {
    expect(canTransition('COMMITTED', 'CREATED')).toBe(false)
    expect(canTransition('COMMITTED', 'APPROVED')).toBe(false)
    expect(canTransition('REJECTED_MISMATCH', 'REVIEW_READY')).toBe(false)
    expect(canTransition('EXPIRED', 'APPROVED')).toBe(false)
    expect(canTransition('CREATED', 'COMMITTED')).toBe(false)
  })
})
