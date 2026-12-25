"use client"

import * as React from "react"

export function PulseStatusPill() {
  const [healthy, setHealthy] = React.useState(true)

  return (
    <button
      type="button"
      onClick={() => setHealthy((h) => !h)}
      className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-950 dark:text-zinc-50"
    >
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${healthy ? "bg-emerald-400" : "bg-amber-400"}`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${healthy ? "bg-emerald-500" : "bg-amber-500"}`} />
      </span>
      {healthy ? "Operational · 18ms" : "Degraded · 142ms"}
    </button>
  )
}
