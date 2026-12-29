"use client"
export default function WithdrawPage() {
  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-6">
        Withdraw cash
      </h1>

      <form aria-label="Cash withdrawal form" className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="agent" className="text-sm font-medium text-[var(--color-text)]">
            Agent
          </label>
          <select
            id="agent"
            name="agent"
            required
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-base text-[var(--color-text)] bg-[var(--color-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
          >
            <option value="">Select a sandbox agent</option>
            <option value="agent-1">Agent Musa — Lagos (sandbox)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="amount" className="text-sm font-medium text-[var(--color-text)]">
            Cash amount (₦)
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

        <div className="flex flex-col gap-1.5">
          <label htmlFor="fee" className="text-sm font-medium text-[var(--color-text)]">
            Agreed fee (₦)
          </label>
          <input
            id="fee"
            name="fee"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            required
            placeholder="100.00"
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-base text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
          />
          <p className="text-xs text-[var(--color-muted)]">
            Sandbox fixture fee: ₦100.00 for cash-out.
          </p>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-primary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]"
        >
          Generate reference
        </button>
      </form>
    </main>
  );
}
