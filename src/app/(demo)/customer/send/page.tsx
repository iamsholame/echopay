"use client"
export default function SendMoneyPage() {
  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-6">
        Send money
      </h1>

      <form aria-label="Transfer form" className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="recipient" className="text-sm font-medium text-[var(--color-text)]">
            Recipient
          </label>
          <select
            id="recipient"
            name="recipient"
            required
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-base text-[var(--color-text)] bg-[var(--color-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
          >
            <option value="">Select a saved recipient</option>
            <option value="recipient-1">Amina Yusuf (sandbox)</option>
            <option value="recipient-2">Chukwudi Obi (sandbox)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="amount" className="text-sm font-medium text-[var(--color-text)]">
            Amount (₦)
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            inputMode="decimal"
            min="1"
            step="0.01"
            required
            placeholder="0.00"
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-base text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
          />
        </div>

        <div
          role="note"
          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-muted)]"
        >
          Fee will be calculated after you enter the amount. Review all details
          before confirming.
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-primary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]"
        >
          Continue to review
        </button>
      </form>
    </main>
  );
}
