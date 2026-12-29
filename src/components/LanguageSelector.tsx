"use client"
import React from "react"

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ha", label: "Hausa" },
]

interface LanguageSelectorProps {
  value: string
  onChange: (lang: string) => void
}

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="lang-select" className="text-sm text-[var(--color-muted)]">
        Language
      </label>
      <select
        id="lang-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
      >
        {LANGUAGES.map(({ code, label }) => (
          <option key={code} value={code}>{label}</option>
        ))}
      </select>
    </div>
  )
}
