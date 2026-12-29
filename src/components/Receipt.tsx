import React from "react"

export interface ReceiptData {
  reference: string
  intentReference: string
  amountDisplay: string
  feeDisplay: string
  totalDisplay: string
  currency: string
  status: string
  committedAt: string
  cashHandoverStatus?: string
}

interface ReceiptProps {
  data: ReceiptData
  onCopyReference?: () => void
}

export function Receipt({ data, onCopyReference }: ReceiptProps) {
  const rows = [
    { label: "Reference", value: data.intentReference },
    { label: "Amount", value: data.amountDisplay },
    { label: "Fee", value: data.feeDisplay },
    { label: "Total", value: data.totalDisplay, emphasis: true },
    { label: "Currency", value: data.currency },
    { label: "Status", value: data.status },
    { label: "Completed at", value: data.committedAt },
    ...(data.cashHandoverStatus ? [{ label: "Cash handover", value: data.cashHandoverStatus }] : []),
  ]

  return (
    <article aria-labelledby="receipt-heading" className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      <header className="px-6 py-4 border-b border-[var(--color-border)]">
        <h2 id="receipt-heading" className="text-lg font-semibold text-[var(--color-text)]">Receipt</h2>
        <p className="text-xs text-[var(--color-muted)] mt-0.5">From committed sandbox ledger only</p>
      </header>
      <dl className="divide-y divide-[var(--color-border)]">
        {rows.map(({ label, value, emphasis }) => (
          <div key={label} className="flex justify-between items-center px-6 py-3">
            <dt className="text-sm text-[var(--color-muted)]">{label}</dt>
            <dd className={emphasis ? "font-bold text-[var(--color-text)] tabular-nums" : "text-sm font-medium text-[var(--color-text)] tabular-nums"}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {onCopyReference && (
        <div className="px-6 py-4 border-t border-[var(--color-border)]">
          <button
            onClick={onCopyReference}
            className="text-sm text-[var(--color-primary)] underline underline-offset-2 hover:text-[var(--color-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded"
          >
            Copy reference
          </button>
        </div>
      )}
    </article>
  )
}
