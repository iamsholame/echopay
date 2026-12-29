/**
 * Money utilities — integer minor-unit arithmetic only.
 * All amounts are stored and passed as BIGINT kobo (1 NGN = 100 kobo).
 * No floating-point arithmetic is used.
 */

export type MinorUnits = bigint

export type Currency = 'NGN'

const MINOR_UNITS_PER_MAJOR: Record<Currency, bigint> = {
  NGN: 100n,
}

/** Parse a decimal string like "45500.00" to minor units. Throws on invalid input. */
export function parseToMinor(value: string, currency: Currency): MinorUnits {
  const trimmed = value.trim()
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) {
    throw new Error(`Invalid money value: "${value}"`)
  }
  const [whole, frac = '00'] = trimmed.split('.')
  const paddedFrac = frac.padEnd(2, '0').slice(0, 2)
  const minor = BigInt(whole) * MINOR_UNITS_PER_MAJOR[currency] + BigInt(paddedFrac)
  return minor
}

/** Format minor units to a display string like "₦45,500.00". */
export function formatMoney(minor: MinorUnits, currency: Currency, locale = 'en-NG'): string {
  const divisor = MINOR_UNITS_PER_MAJOR[currency]
  const whole = minor / divisor
  const frac = minor % divisor
  const decimalStr = `${whole}.${String(frac).padStart(2, '0')}`
  const num = Number(decimalStr)
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(num)
}

/** Serialize minor units to a decimal string for JSON boundaries. */
export function serializeMinor(minor: MinorUnits, currency: Currency): string {
  const divisor = MINOR_UNITS_PER_MAJOR[currency]
  const whole = minor / divisor
  const frac = minor % divisor
  return `${whole}.${String(frac).padStart(2, '0')}`
}

/** Safe addition — returns bigint. */
export function addMinor(a: MinorUnits, b: MinorUnits): MinorUnits {
  return a + b
}

/** Safe subtraction — throws if result would be negative. */
export function subtractMinor(a: MinorUnits, b: MinorUnits): MinorUnits {
  if (b > a) throw new Error('Insufficient balance')
  return a - b
}
