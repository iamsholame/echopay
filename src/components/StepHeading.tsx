import React from "react"

interface StepHeadingProps {
  step?: number | string
  title: string
  description?: string
  id?: string
}

export function StepHeading({ step, title, description, id }: StepHeadingProps) {
  return (
    <header className="mb-6">
      {step !== undefined && (
        <p aria-hidden="true" className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-1">
          Step {step}
        </p>
      )}
      <h1 id={id} className="text-2xl font-semibold text-[var(--color-text)]">
        {title}
      </h1>
      {description && (
        <p className="text-sm text-[var(--color-muted)] mt-1">{description}</p>
      )}
    </header>
  )
}
