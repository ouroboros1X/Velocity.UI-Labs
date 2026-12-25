"use client"

import * as React from "react"

export function SkeletonProfileCard() {
  const [loading, setLoading] = React.useState(true)

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-zinc-500">{loading ? "Hydrating..." : "Loaded"}</span>
        <button
          type="button"
          onClick={() => setLoading((l) => !l)}
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          {loading ? "Show Data" : "Show Skeleton"}
        </button>
      </div>
      {loading ? (
        <div className="flex items-center gap-3 animate-pulse">
          <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-2.5 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            VD
          </div>
          <div>
            <div className="text-xs font-semibold">Vinayak Dhemare</div>
            <div className="text-[11px] text-zinc-500">Design Systems Architect</div>
          </div>
        </div>
      )}
    </div>
  )
}
