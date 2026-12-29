"use client"
import React, { useEffect, useRef } from "react"
import { clsx } from "clsx"

interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  className?: string
}

export function Dialog({ open, onClose, title, children, className }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    if (open) {
      if (!el.open) el.showModal()
    } else {
      if (el.open) el.close()
    }
  }, [open])

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const handler = () => onClose()
    el.addEventListener("close", handler)
    return () => el.removeEventListener("close", handler)
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dialog-title"
      className={clsx(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-0 shadow-lg",
        "max-w-md w-full backdrop:bg-black/40",
        className
      )}
      onCancel={(e) => { e.preventDefault(); onClose() }}
    >
      <div className="px-6 py-5">
        <h2 id="dialog-title" className="text-lg font-semibold text-[var(--color-text)] mb-4">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  )
}
