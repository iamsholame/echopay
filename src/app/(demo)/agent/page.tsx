"use client"
export default function AgentPortal() {
  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-2">
        Agent portal
      </h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">
        Sandbox demo — enter a customer reference to submit a cash-out request
      </p>

      <div
        role="note"
        className="mb-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-muted)]"
      >
        Open this page in a separate browser window from the customer view. Use
        the reference code shown on the customer's withdraw screen.
      </div>

      <form
        aria-label="Submit cash-out request"
        className="flex flex-col gap-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="reference" className="text-sm font-medium text-[var(--color-text)]">
            Customer reference code
          </label>
          <input
            id="reference"
            name="reference"
            type="text"
            autoComplete="off"
            required
            placeholder="e.g. ECP-123456"
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-base text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
          />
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
            Fee (₦)
          </label>
          <input
            id="fee"
            name="fee"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            required
            placeholder="0.00"
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-base text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-primary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]"
        >
          Submit request
        </button>
      </form>
    </main>
  );
}
