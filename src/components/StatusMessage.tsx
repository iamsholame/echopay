import React from "react"
import { clsx } from "clsx"

type StatusKind = "info" | "success" | "warning" | "error"

interface StatusMessageProps {
  kind?: StatusKind
  children: React.ReactNode
  live?: "polite" | "assertive" | "off"
  className?: string
}

const kindClasses: Record<StatusKind, string> = {
  info: "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]",
  success: "border-green-200 bg-green-50 text-green-800",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  error: "border-[var(--color-error)] bg-red-50 text-[var(--color-error)]",
}

export function StatusMessage({ kind = "info", children, live = "polite", className }: StatusMessageProps) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      aria-live={live}
      aria-atomic="true"
      className={clsx(
        "rounded-lg border px-4 py-3 text-sm",
        kindClasses[kind],
        className
      )}
    >
      {children}
    </div>
  )
}
