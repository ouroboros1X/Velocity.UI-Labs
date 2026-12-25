"use client"
import * as React from "react"
export function AudioLevelMeter() {
  const [level, setLevel] = React.useState(7)
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs">
      <div className="flex h-6 items-end gap-1">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={`flex-1 rounded-sm ${i < level ? (i > 9 ? "bg-rose-500" : "bg-emerald-500") : "bg-zinc-200 dark:bg-zinc-800"}`} style={{ height: `${30 + i * 6}%` }} />
        ))}
      </div>
      <input type="range" min={1} max={12} value={level} aria-label="Audio level" onChange={(e) => setLevel(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
    </div>
  )
}
