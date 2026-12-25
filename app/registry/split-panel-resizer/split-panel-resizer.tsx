"use client"

import * as React from "react"

export function SplitPanelResizer() {
  const [pct, setPct] = React.useState(45)

  return (
    <div className="w-full max-w-md space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex h-24 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs">
        <div style={{ width: `${pct}%` }} className="flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 font-mono">
          {pct}%
        </div>
        <div className="w-1 bg-zinc-300 dark:bg-zinc-700" />
        <div style={{ width: `${100 - pct}%` }} className="flex items-center justify-center font-mono">
          {100 - pct}%
        </div>
      </div>
      <input
        type="range"
        min={20}
        max={80}
        value={pct}
        aria-label="Split ratio"
        onChange={(e) => setPct(Number(e.target.value))}
        className="w-full accent-zinc-900 dark:accent-zinc-100"
      />
    </div>
  )
}
