"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"

export default function StartupCreditBannerBlock({ variant = "Default" }: { variant?: string }) {
  const [applied, setApplied] = React.useState(false)

  return (
    <section data-variant={variant} className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 text-zinc-950 dark:text-zinc-50">
      <div className="space-y-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <Sparkles className="h-3.5 w-3.5" />
          Velocity for Startups
        </span>
        <h2 className="text-base font-bold">Claim $1,000 in Velocity Pro & MCP credits</h2>
        <p className="text-xs text-zinc-500">Available for seed-stage teams under 10 developers.</p>
      </div>
      <button type="button" onClick={() => setApplied(true)} className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900">
        {applied ? "Application Received" : "Apply for Credits"}
      </button>
    </section>
  )
}
