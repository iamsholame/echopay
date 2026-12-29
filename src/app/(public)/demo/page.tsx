import Link from "next/link";

export default function DemoPage() {
  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold text-[var(--color-text)] mb-4">
        Start a demo session
      </h1>
      <p className="text-[var(--color-muted)] mb-8 leading-relaxed">
        Choose a view below. Open the agent view in a separate browser window to
        simulate the two-party cash-out flow. Each session is fully isolated —
        no data is shared between sessions.
      </p>

      <div
        role="note"
        className="mb-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-muted)]"
      >
        <strong>Reminder:</strong> This is a sandbox. All accounts, balances and
        transactions are fictional.
      </div>

      <div className="flex flex-col gap-4">
        <Link
          href="/customer"
          className="flex flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 hover:border-[var(--color-primary)] transition-colors"
        >
          <span className="font-semibold text-[var(--color-text)]">Customer view</span>
          <span className="text-sm text-[var(--color-muted)] mt-1">
            Check balance, send money, withdraw cash, review and approve transactions.
          </span>
        </Link>

        <Link
          href="/agent"
          className="flex flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 hover:border-[var(--color-primary)] transition-colors"
        >
          <span className="font-semibold text-[var(--color-text)]">Agent view</span>
          <span className="text-sm text-[var(--color-muted)] mt-1">
            Enter a customer reference, submit cash amount and fee. Open in a
            separate window.
          </span>
        </Link>

        <Link
          href="/voice"
          className="flex flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 hover:border-[var(--color-primary)] transition-colors"
        >
          <span className="font-semibold text-[var(--color-text)]">Voice / IVR simulator</span>
          <span className="text-sm text-[var(--color-muted)] mt-1">
            Simulated telephone interface with keypad, transcript and audio
            prompts. Clearly labelled as a simulator.
          </span>
        </Link>
      </div>
    </main>
  );
}
