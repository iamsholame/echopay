export default function HistoryPage() {
  return (
    <main id="main-content" className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-6">
        Transaction history
      </h1>

      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-8 text-center text-[var(--color-muted)]"
      >
        No transactions yet. Complete a transfer or withdrawal to see receipts here.
      </div>
    </main>
  );
}
