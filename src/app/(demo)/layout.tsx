import React from "react"
import Link from "next/link"

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-dvh bg-[var(--color-bg)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3">
        <nav aria-label="Site navigation" className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <Link
            href="/"
            className="font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] rounded"
          >
            HearMyPay
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/customer" className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors">Customer</Link>
            <Link href="/agent" className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors">Agent</Link>
            <Link href="/voice" className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors">Voice</Link>
            <Link href="/evidence" className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors">Evidence</Link>
          </div>
        </nav>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[var(--color-border)] px-6 py-3 text-xs text-[var(--color-muted)] text-center">
        HearMyPay sandbox — no real funds · <Link href="/demo" className="underline">Reset demo</Link>
      </footer>
    </div>
  )
}
