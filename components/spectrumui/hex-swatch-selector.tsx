"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

export interface HexSwatchSelectorProps {
  colors?: string[]
  defaultColor?: string
  onChange?: (color: string) => void
  className?: string
}

const DEFAULT_COLORS = ["#10b981", "#3b82f6", "#6366f1", "#ec4899", "#f59e0b", "#ef4444", "#14b8a6", "#18181b"]

export function HexSwatchSelector({
  colors = DEFAULT_COLORS,
  defaultColor = "#10b981",
  onChange,
  className = "",
}: HexSwatchSelectorProps) {
  const [selected, setSelected] = React.useState(defaultColor)
  const [copied, setCopied] = React.useState(false)

  const pick = (c: string) => {
    setSelected(c)
    onChange?.(c)
  }

  return (
    <div className={`w-full max-w-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-md border border-zinc-200 dark:border-zinc-700" style={{ background: selected }} />
          <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 uppercase">{selected}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(selected)
            setCopied(true)
            setTimeout(() => setCopied(false), 1200)
          }}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="grid grid-cols-8 gap-2" role="radiogroup" aria-label="Color swatches">
        {colors.map((c) => {
          const active = c.toLowerCase() === selected.toLowerCase()
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`Select ${c}`}
              onClick={() => pick(c)}
              className={`h-6 w-6 rounded-full transition-transform ${active ? "scale-110 ring-2 ring-offset-2 ring-zinc-900 dark:ring-zinc-100 dark:ring-offset-zinc-950" : "hover:scale-105"}`}
              style={{ background: c }}
            />
          )
        })}
      </div>
    </div>
  )
}
