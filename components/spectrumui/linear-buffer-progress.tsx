"use client"

import * as React from "react"

export interface LinearBufferProgressProps {
  label?: string
  className?: string
}

export function LinearBufferProgress({
  label = "Streaming Bundle Sync",
  className = "",
}: LinearBufferProgressProps) {
  const [progress, setProgress] = React.useState(48)
  const buffer = Math.min(100, progress + 24)

  return (
    <div className={`w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">{label}</span>
        <span className="font-mono text-zinc-500">
          {progress}% / {buffer}% buf
        </span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-emerald-500/30 transition-all duration-300"
          style={{ width: `${buffer}%` }}
        />
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setProgress((p) => (p >= 90 ? 15 : p + 15))}
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          Advance +15%
        </button>
      </div>
    </div>
  )
}
