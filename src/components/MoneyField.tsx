import React from "react"
import { clsx } from "clsx"

interface MoneyFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string
  currency?: string
  hint?: string
  error?: string
  id: string
}

export function MoneyField({ label, currency = "₦", hint, error, id, className, ...props }: MoneyFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[var(--color-text)]">
        {label}
      </label>
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="absolute left-3 text-[var(--color-muted)] text-base select-none"
        >
          {currency}
        </span>
        <input
          {...props}
          id={id}
          type="number"
          inputMode="decimal"
          min={props.min ?? "0.01"}
          step={props.step ?? "0.01"}
          aria-describedby={describedBy}
          aria-invalid={error ? "true" : undefined}
          className={clsx(
            "w-full rounded-lg border pl-9 pr-4 py-2.5 text-base text-[var(--color-text)] bg-[var(--color-surface)]",
            "placeholder:text-[var(--color-muted)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error ? "border-[var(--color-error)]" : "border-[var(--color-border)]",
            className
          )}
        />
      </div>
      {hint && !error && (
        <p id={hintId} className="text-xs text-[var(--color-muted)]">{hint}</p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-[var(--color-error)]">{error}</p>
      )}
    </div>
  )
}
