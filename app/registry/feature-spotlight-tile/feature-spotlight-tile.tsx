"use client"

import * as React from "react"
import { Zap } from "lucide-react"

export function FeatureSpotlightTile() {
  const [active, setActive] = React.useState(false)

  return (
    <button
      type="button"
      onClick={() => setActive((a) => !a)}
      className={`w-full max-w-xs rounded-2xl border p-5 text-left transition ${
        active ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
      }`}
    >
      <div className="flex items-center justify-between">
        <Zap className="h-4 w-4 text-emerald-500" />
        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">New</span>
      </div>
      <div className="mt-3 text-sm font-semibold text-zinc-950 dark:text-zinc-50">Instant Edge Sync</div>
      <p className="mt-1 text-xs text-zinc-500">Zero-downtime registry updates across 30+ regions.</p>
    </button>
  )
}
