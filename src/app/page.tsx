import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-dvh bg-[var(--color-bg)]">
      {/* ── Header ── */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-4">
        <span className="font-semibold text-[var(--color-primary)] text-lg tracking-tight">
          HearMyPay
        </span>
      </header>

      <main id="main-content" className="flex-1 px-6 py-16 max-w-2xl mx-auto w-full">
        {/* ── Demo notice ── */}
        <div
          role="note"
          className="mb-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-muted)]"
        >
          <strong>Sandbox demo only.</strong> No real funds, bank accounts, or
          personal data are used. All transactions are simulated.
        </div>

        {/* ── Hero ── */}
        <h1 className="text-4xl font-semibold leading-tight text-[var(--color-text)] mb-4">
          Independent, accessible payments
        </h1>
        <p className="text-lg text-[var(--color-muted)] mb-10 leading-relaxed">
          HearMyPay lets blind and low-vision people independently initiate,
          review, and authorize transactions — by voice, keyboard, or screen
          reader — without sharing credentials with a third party.
        </p>

        {/* ── CTA ── */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/demo"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--color-primary-dark)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]"
          >
            Start demo
          </Link>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] px-6 py-3 text-base font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-border)]"
          >
            How it works
          </a>
        </div>

        {/* ── How it works ── */}
        <section aria-labelledby="how-heading" id="how-it-works" className="mt-20">
          <h2 id="how-heading" className="text-2xl font-semibold text-[var(--color-text)] mb-6">
            How it works
          </h2>
          <ol className="flex flex-col gap-6 list-none p-0">
            {[
              {
                step: "1",
                title: "Start a private session",
                desc: "An isolated sandbox is created with synthetic accounts. No sign-up required.",
              },
              {
                step: "2",
                title: "Initiate a transfer or cash withdrawal",
                desc: "Choose a seeded recipient or agent, enter an amount, and hear or read the fee quote.",
              },
              {
                step: "3",
                title: "Review exact details",
                desc: "The app reads back the amount, fee, total, and recipient. Nothing executes without explicit confirmation.",
              },
              {
                step: "4",
                title: "Approve and receive a receipt",
                desc: "One atomic sandbox debit and credit. Receipt comes only from the committed ledger — never from agent input.",
              },
            ].map(({ step, title, desc }) => (
              <li key={step} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-sm font-bold"
                >
                  {step}
                </span>
                <div>
                  <h3 className="font-semibold text-[var(--color-text)]">{title}</h3>
                  <p className="text-[var(--color-muted)] text-sm mt-1">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-[var(--color-border)] px-6 py-4 text-sm text-[var(--color-muted)] text-center">
        HearMyPay — sandbox prototype · no real banking services
      </footer>
    </div>
  );
}
