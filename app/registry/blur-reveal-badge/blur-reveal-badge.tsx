"use client"

import * as React from "react"

export function BlurRevealBadge() {
  const [clear, setClear] = React.useState(true)

  return (
    <button
      type="button"
      onClick={() => setClear((c) => !c)}
      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-5 py-3 text-xs font-semibold text-zinc-950 dark:text-zinc-50"
    >
      <span className={`inline-block transition-all duration-500 ${clear ? "blur-0 opacity-100" : "blur-sm opacity-50"}`}>
        Velocity UI · Click to toggle focus
      </span>
    </button>
  )
}
