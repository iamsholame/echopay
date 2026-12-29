import Link from "next/link";

export default function CustomerDashboard() {
  return (
    <main id="main-content" className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-2">
        Your account
      </h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">Sandbox demo — fictional balance</p>

      {/* Balance */}
      <section aria-labelledby="balance-heading" className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-5 mb-8">
        <h2 id="balance-heading" className="text-sm font-medium text-[var(--color-muted)] mb-1">
          Available balance
        </h2>
        <p className="text-3xl font-bold text-[var(--color-text)] tabular-nums">
          ₦45,500.00
        </p>
        <p className="text-xs text-[var(--color-muted)] mt-1">NGN · Sandbox account</p>
      </section>

      {/* Actions */}
      <nav aria-label="Account actions">
        <ul className="flex flex-col gap-3 list-none p-0 m-0">
          {[
            { href: "/customer/send", label: "Send money", desc: "Transfer to a saved recipient" },
            { href: "/customer/withdraw", label: "Withdraw cash", desc: "Create a reference for an agent" },
            { href: "/customer/history", label: "Transaction history", desc: "View receipts and status" },
            { href: "/voice", label: "Voice / phone", desc: "Use the IVR telephone simulator" },
            { href: "/evidence", label: "Evidence & audit", desc: "View your session timeline" },
          ].map(({ href, label, desc }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 hover:border-[var(--color-primary)] transition-colors"
              >
                <span className="font-semibold text-[var(--color-text)]">{label}</span>
                <span className="text-sm text-[var(--color-muted)] mt-0.5">{desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
