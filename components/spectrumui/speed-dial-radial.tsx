"use client"

import * as React from "react"
import { Copy, Download, Plus, Share2, X } from "lucide-react"

export interface SpeedDialRadialProps {
  onAction?: (action: string) => void
  className?: string
}

const ACTIONS = [
  { id: "copy", label: "Copy link", icon: Copy },
  { id: "share", label: "Share", icon: Share2 },
  { id: "export", label: "Export JSON", icon: Download },
]

export function SpeedDialRadial({ onAction, className = "" }: SpeedDialRadialProps) {
  const [open, setOpen] = React.useState(false)
  const [last, setLast] = React.useState<string | null>(null)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className={`relative inline-flex flex-col items-end gap-2 p-4 ${className}`}>
      {open && (
        <div className="flex flex-col items-end gap-2 mb-1" role="menu" aria-label="Quick actions">
          {ACTIONS.map((a) => {
            const Icon = a.icon
            return (
              <button
                key={a.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLast(a.label)
                  onAction?.(a.id)
                  setOpen(false)
                }}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 shadow-sm hover:border-emerald-500 transition-all"
              >
                <span>{a.label}</span>
                <Icon className="w-3.5 h-3.5" />
              </button>
            )
          })}
        </div>
      )}
      <div className="flex items-center gap-3">
        {last && <span className="text-xs text-zinc-500 dark:text-zinc-400">Triggered: {last}</span>}
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close quick actions" : "Open quick actions"}
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-md hover:scale-105 transition-transform"
        >
          {open ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>
    </div>
  )
}
