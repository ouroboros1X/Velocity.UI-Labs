"use client"

import * as React from "react"
import { X } from "lucide-react"

export interface ChipFilterBarProps {
  options?: string[]
  className?: string
}

const DEFAULT_OPTIONS = ["React 19", "TypeScript", "Tailwind CSS", "Accessible", "Dark Mode"]

export function ChipFilterBar({ options = DEFAULT_OPTIONS, className = "" }: ChipFilterBarProps) {
  const [selected, setSelected] = React.useState<string[]>(["React 19", "TypeScript"])

  const toggle = (item: string) => {
    setSelected((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))
  }

  return (
    <div className={`w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 shadow-sm ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        {options.map((opt) => {
          const active = selected.includes(opt)
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                active
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400"
              }`}
            >
              <span>{opt}</span>
              {active && <X className="w-3 h-3" />}
            </button>
          )
        })}
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => setSelected([])}
            className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 px-1.5"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
