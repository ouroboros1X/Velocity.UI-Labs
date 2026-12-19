"use client"

import * as React from "react"
import { CheckCircle2, RotateCcw } from "lucide-react"

const STAGES = [
  { name: "Build & Typecheck", duration: "34s", status: "Passed" },
  { name: "Registry Validation", duration: "11s", status: "Passed" },
  { name: "Edge Rollout (100%)", duration: "18s", status: "Live" },
]

export default function DeploymentPipelineStatusBlock({ variant = "Default" }: { variant?: string }) {
  const [rolledBack, setRolledBack] = React.useState(false)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold">Release v2.14.0 · main</h2>
          <p className="text-xs text-zinc-500">
            {rolledBack ? "Rolled back to v2.13.9" : "All deployment gates verified"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRolledBack((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <RotateCcw className="w-3.5 h-3.5" /> {rolledBack ? "Re-deploy v2.14.0" : "Rollback"}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {STAGES.map((stage) => (
          <div key={stage.name} className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
            <div className="flex items-center justify-between text-xs mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="font-mono text-zinc-500">{stage.duration}</span>
            </div>
            <div className="text-xs font-semibold">{stage.name}</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">
              {rolledBack ? "Superseded" : stage.status}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
