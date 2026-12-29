"use client"
import React from "react"
import { clsx } from "clsx"

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"] as const
type KeyValue = typeof KEYS[number]

interface KeypadProps {
  onKey: (key: KeyValue) => void
  disabled?: boolean
}

export function Keypad({ onKey, disabled = false }: KeypadProps) {
  return (
    <div
      role="group"
      aria-label="Telephone keypad"
      className="grid grid-cols-3 gap-3 max-w-xs"
    >
      {KEYS.map((key) => (
        <button
          key={key}
          type="button"
          disabled={disabled}
          aria-label={`Key ${key}`}
          onClick={() => onKey(key)}
          className={clsx(
            "rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]",
            "px-4 py-4 text-lg font-semibold text-[var(--color-text)]",
            "hover:bg-[var(--color-bg)] transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          {key}
        </button>
      ))}
    </div>
  )
}
