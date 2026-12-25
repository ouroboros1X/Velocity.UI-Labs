"use client"
import * as React from "react"
export function HotkeyHintBadge({ keys = ["⌘", "⇧", "P"] }: { keys?: string[] }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-950 dark:text-zinc-50">
      {keys.map((k) => <kbd key={k} className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-[11px]">{k}</kbd>)}
    </span>
  )
}
