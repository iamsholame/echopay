import React from "react"
import { clsx } from "clsx"

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
  id: string
}

export function TextField({ label, hint, error, id, className, ...props }: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[var(--color-text)]">
        {label}
      </label>
      <input
        {...props}
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? "true" : undefined}
        className={clsx(
          "rounded-lg border px-4 py-2.5 text-base text-[var(--color-text)] bg-[var(--color-surface)]",
          "placeholder:text-[var(--color-muted)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error ? "border-[var(--color-error)]" : "border-[var(--color-border)]",
          className
        )}
      />
      {hint && !error && (
        <p id={hintId} className="text-xs text-[var(--color-muted)]">{hint}</p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-[var(--color-error)]">{error}</p>
      )}
    </div>
  )
}
