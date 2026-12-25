"use client"

import * as React from "react"
import { ChevronDown, Rocket } from "lucide-react"

const MODES = ["Deploy Production", "Deploy Preview", "Dry Run Build"]

export function SplitDropdownCta() {
  const [open, setOpen] = React.useState(false)
  const [mode, setMode] = React.useState(MODES[0])
  const [ran, setRan] = React.useState<string | null>(null)

  return (
    <div className="relative inline-flex flex-col items-center gap-2">
      <div className="inline-flex rounded-xl shadow-sm">
        <button
          type="button"
          onClick={() => setRan(mode)}
          className="inline-flex items-center gap-2 rounded-l-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900 hover:opacity-90"
        >
          <Rocket className="h-3.5 w-3.5" />
          {mode}
        </button>
        <button
          type="button"
          aria-label="Choose deployment mode"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center rounded-r-xl border-l border-white/20 dark:border-zinc-900/20 bg-zinc-900 dark:bg-zinc-100 px-2.5 text-white dark:text-zinc-900 hover:opacity-90"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
      {open && (
        <div className="w-48 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1 shadow-lg">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m)
                setOpen(false)
              }}
              className="block w-full rounded-lg px-3 py-1.5 text-left text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {m}
            </button>
          ))}
        </div>
      )}
      {ran && <span className="text-[11px] text-zinc-500">Triggered: {ran}</span>}
    </div>
  )
}
