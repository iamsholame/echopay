export default function VoiceSimulator() {
  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-2">
        Telephone simulator
      </h1>

      <div
        role="note"
        className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
      >
        <strong>Simulation only.</strong> This is not a real phone call. No
        telephony provider is used. The keypad interacts with the same sandbox
        backend as the web app.
      </div>

      {/* Transcript */}
      <section aria-labelledby="transcript-heading" className="mb-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 min-h-32">
        <h2 id="transcript-heading" className="sr-only">Call transcript</h2>
        <div
          aria-live="polite"
          aria-atomic="false"
          className="text-sm text-[var(--color-muted)] space-y-2"
        >
          <p>
            <span className="font-medium text-[var(--color-text)]">System:</span>{" "}
            Welcome to HearMyPay. Press 1 for transfer, 2 to withdraw cash, 3
            for balance, 4 to repeat, 0 to exit.
          </p>
        </div>
      </section>

      {/* Keypad */}
      <section aria-labelledby="keypad-heading">
        <h2 id="keypad-heading" className="text-sm font-medium text-[var(--color-muted)] mb-3">
          Keypad
        </h2>
        <div
          role="group"
          aria-label="Telephone keypad"
          className="grid grid-cols-3 gap-3 max-w-xs"
        >
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key) => (
            <button
              key={key}
              aria-label={`Key ${key}`}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 text-lg font-semibold text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
            >
              {key}
            </button>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <button
            aria-label="Repeat last prompt"
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-border)] transition-colors"
          >
            Repeat
          </button>
          <button
            aria-label="Cancel and exit"
            className="rounded-lg border border-[var(--color-error)] px-4 py-2.5 text-sm font-medium text-[var(--color-error)] hover:bg-red-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </section>
    </main>
  );
}
