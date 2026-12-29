export default function EvidencePage() {
  return (
    <main id="main-content" className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-2">
        Evidence &amp; audit trail
      </h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">
        Your session timeline — expected outcomes vs. observed results.
      </p>

      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-8 text-center text-[var(--color-muted)]"
      >
        No events recorded yet. Complete a transaction to see audit entries here.
      </div>
    </main>
  );
}
