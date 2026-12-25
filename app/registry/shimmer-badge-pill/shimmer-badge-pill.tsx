"use client"

import * as React from "react"
import { ArrowRight, Sparkles } from "lucide-react"

export function ShimmerBadgePill() {
  const [clicks, setClicks] = React.useState(0)

  return (
    <button
      type="button"
      onClick={() => setClicks((c) => c + 1)}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-1.5 text-xs font-medium text-zinc-950 dark:text-zinc-50 shadow-sm transition hover:border-emerald-500/50"
    >
      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
      <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
      <span>Velocity UI 2.5 Released {clicks > 0 ? `(${clicks})` : ""}</span>
      <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5" />
    </button>
  )
}
