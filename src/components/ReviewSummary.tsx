import React from "react"

interface ReviewRow {
  label: string
  value: string
  emphasis?: boolean
}

interface ReviewSummaryProps {
  rows: ReviewRow[]
  expiry?: string
  expiryWarning?: boolean
}

export function ReviewSummary({ rows, expiry, expiryWarning }: ReviewSummaryProps) {
  return (
    <section aria-label="Transaction summary" className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] divide-y divide-[var(--color-border)]">
      <dl className="divide-y divide-[var(--color-border)]">
        {rows.map(({ label, value, emphasis }) => (
          <div key={label} className="flex justify-between items-center px-5 py-3">
            <dt className="text-sm text-[var(--color-muted)]">{label}</dt>
            <dd className={emphasis ? "font-bold text-[var(--color-text)] text-lg tabular-nums" : "text-sm font-medium text-[var(--color-text)] tabular-nums"}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {expiry && (
        <div
          aria-live="polite"
          className={`px-5 py-3 text-xs ${expiryWarning ? "text-amber-700 bg-amber-50" : "text-[var(--color-muted)]"}`}
        >
          Expires: {expiry}
        </div>
      )}
    </section>
  )
}
