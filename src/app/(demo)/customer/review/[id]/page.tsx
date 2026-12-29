import { ReviewSummary } from "@/components/ReviewSummary"

interface ReviewPageProps {
  params: Promise<{ id: string }>
}

export default async function ReviewPage({ params }: ReviewPageProps) {
  const { id } = await params

  // TODO (B4): fetch intent by id from server, verify session scope
  // Stub data shown until DB is wired (B3)
  const rows = [
    { label: "Recipient", value: "Amina Yusuf" },
    { label: "Amount", value: "₦5,000.00" },
    { label: "Fee", value: "₦10.00" },
    { label: "Total", value: "₦5,010.00", emphasis: true },
    { label: "Currency", value: "NGN" },
    { label: "Reference", value: id },
  ]

  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-2">
        Review transaction
      </h1>
      <p className="text-sm text-[var(--color-muted)] mb-6">
        Read each detail carefully. Approving will immediately debit your sandbox account.
        This action cannot be undone.
      </p>

      <ReviewSummary
        rows={rows}
        expiry="in 5 minutes"
        expiryWarning={false}
      />

      <div className="flex flex-col gap-3 mt-6">
        <form method="POST" action={`/api/v1/intents/${id}/approve`}>
          <button
            type="submit"
            className="w-full rounded-lg bg-[var(--color-primary)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-primary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]"
            aria-label="Approve — total ₦5,010.00"
          >
            Approve — ₦5,010.00
          </button>
        </form>
        <form method="POST" action={`/api/v1/intents/${id}/reject`}>
          <button
            type="submit"
            className="w-full rounded-lg border border-[var(--color-error)] px-6 py-3 text-base font-semibold text-[var(--color-error)] hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-error)]"
          >
            Cancel transaction
          </button>
        </form>
      </div>
    </main>
  )
}
