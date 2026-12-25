"use client"
import * as React from "react"

export default function StatusUptimeFooterBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <footer data-variant={variant} className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-5 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center gap-2 font-semibold">
        Velocity UI
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 99.99% Uptime
        </span>
      </div>
      <span className="text-zinc-500">© 2026 Velocity UI. Designed and developed by Vinayak Dhemare.</span>
    </footer>
  )
}
