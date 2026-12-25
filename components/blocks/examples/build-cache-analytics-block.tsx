"use client"

import * as React from "react"

export default function BuildCacheAnalyticsBlock({ variant = "Default" }: { variant?: string }) {
  const [purged, setPurged] = React.useState(false)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Remote Build Cache</h2>
          <p className="text-xs text-zinc-500">{purged ? "Cache cleared · 0 MB" : "94.2% hit rate · 1.8 GB stored"}</p>
        </div>
        <button type="button" onClick={() => setPurged((p) => !p)} className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium">
          {purged ? "Restore Demo" : "Purge Cache"}
        </button>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-emerald-500 transition-all" style={{ width: purged ? "0%" : "94%" }} />
      </div>
    </section>
  )
}
