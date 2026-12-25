"use client"

import * as React from "react"

export function ToastProgressPill() {
  const [undone, setUndone] = React.useState(false)

  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs text-zinc-950 dark:text-zinc-50 shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2.5">
        <span>{undone ? "Restored item" : "Archived deployment"}</span>
        <button type="button" onClick={() => setUndone((u) => !u)} className="font-semibold text-emerald-500 hover:underline">
          {undone ? "Reset" : "Undo"}
        </button>
      </div>
      <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full w-2/3 bg-emerald-500" />
      </div>
    </div>
  )
}
