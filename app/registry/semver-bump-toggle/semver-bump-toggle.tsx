"use client"

import * as React from "react"

export function SemverBumpToggle() {
  const [bump, setBump] = React.useState<"patch" | "minor" | "major">("minor")
  const preview = bump === "major" ? "v3.0.0" : bump === "minor" ? "v2.5.0" : "v2.4.2"

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between text-xs">
        <span className="text-zinc-500">Next Release</span>
        <span className="font-mono font-bold text-emerald-500">{preview}</span>
      </div>
      <div className="grid grid-cols-3 gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 text-xs">
        {(["patch", "minor", "major"] as const).map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBump(b)}
            className={`rounded-lg py-1 capitalize font-medium ${bump === b ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"}`}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  )
}
