import { describe, it, expect } from 'vitest'
import { parseToMinor, formatMoney, serializeMinor, addMinor, subtractMinor } from '@/lib/domain/money'

describe('parseToMinor', () => {
  it('parses whole naira amounts', () => {
    expect(parseToMinor('45500', 'NGN')).toBe(4550000n)
  })

  it('parses decimal amounts', () => {
    expect(parseToMinor('45500.00', 'NGN')).toBe(4550000n)
    expect(parseToMinor('1.50', 'NGN')).toBe(150n)
    expect(parseToMinor('0.01', 'NGN')).toBe(1n)
  })

  it('throws on invalid input', () => {
    expect(() => parseToMinor('abc', 'NGN')).toThrow()
    expect(() => parseToMinor('-100', 'NGN')).toThrow()
    expect(() => parseToMinor('1.234', 'NGN')).toThrow()
  })
})

describe('serializeMinor', () => {
  it('serializes minor units to decimal string', () => {
    expect(serializeMinor(4550000n, 'NGN')).toBe('45500.00')
    expect(serializeMinor(1n, 'NGN')).toBe('0.01')
    expect(serializeMinor(0n, 'NGN')).toBe('0.00')
  })
})

describe('addMinor', () => {
  it('adds two amounts', () => {
    expect(addMinor(1000n, 500n)).toBe(1500n)
  })
})

describe('subtractMinor', () => {
  it('subtracts amounts', () => {
    expect(subtractMinor(1000n, 300n)).toBe(700n)
  })

  it('throws when result would be negative', () => {
    expect(() => subtractMinor(100n, 200n)).toThrow('Insufficient balance')
  })
})
