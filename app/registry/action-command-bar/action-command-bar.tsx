"use client"

import * as React from "react"
import { Archive, CheckSquare, Trash2, X } from "lucide-react"

export function ActionCommandBar() {
  const [selected, setSelected] = React.useState(3)
  const [lastAction, setLastAction] = React.useState<string | null>(null)

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 text-xs text-white dark:text-zinc-900 shadow-lg">
        <span className="inline-flex items-center gap-2 font-semibold">
          <CheckSquare className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
          {selected} selected
        </span>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setLastAction("Archived")} className="inline-flex items-center gap-1 rounded-lg bg-white/10 dark:bg-zinc-900/10 px-2.5 py-1 hover:opacity-80">
            <Archive className="h-3 w-3" /> Archive
          </button>
          <button type="button" onClick={() => setLastAction("Deleted")} className="inline-flex items-center gap-1 rounded-lg bg-rose-500 px-2.5 py-1 text-white hover:opacity-90">
            <Trash2 className="h-3 w-3" /> Delete
          </button>
          <button type="button" aria-label="Reset selection" onClick={() => setSelected((s) => (s === 0 ? 3 : 0))} className="p-1 opacity-70 hover:opacity-100">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      {lastAction && <p className="text-center text-[11px] text-zinc-500">{lastAction} {selected} items</p>}
    </div>
  )
}
