import React from "react"
import { clsx } from "clsx"

type Variant = "primary" | "secondary" | "danger" | "ghost"
type Size = "sm" | "md" | "lg"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  busy?: boolean
  busyLabel?: string
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] focus-visible:ring-[var(--color-focus)]",
  secondary:
    "border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-border)] focus-visible:ring-[var(--color-focus)]",
  danger:
    "border border-[var(--color-error)] text-[var(--color-error)] hover:bg-red-50 focus-visible:ring-[var(--color-error)]",
  ghost:
    "text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-border)] focus-visible:ring-[var(--color-focus)]",
}

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm min-h-[36px]",
  md: "px-5 py-2.5 text-base min-h-[44px]",
  lg: "px-6 py-3 text-lg min-h-[52px]",
}

export function Button({
  variant = "primary",
  size = "md",
  busy = false,
  busyLabel,
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || busy

  return (
    <button
      {...props}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={busy}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {busy && (
        <span aria-hidden="true" className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
      )}
      <span>{busy && busyLabel ? busyLabel : children}</span>
    </button>
  )
}
