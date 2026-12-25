"use client"

import * as React from "react"

const DEPLOYS = [
  { id: "dpl_882", branch: "main", commit: "5f7439a", status: "Ready", duration: "41s" },
  { id: "dpl_881", branch: "feat/3d", commit: "e4eb12c", status: "Ready", duration: "38s" },
  { id: "dpl_880", branch: "fix/audit", commit: "08da432", status: "Ready", duration: "44s" },
]

export default function DeploymentsHistoryTableBlock({ variant = "Default" }: { variant?: string }) {
  const [branch, setBranch] = React.useState("All")
  const visible = DEPLOYS.filter((d) => branch === "All" || d.branch === branch)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Deployments History</h2>
        <div className="flex gap-1">
          {["All", "main", "feat/3d"].map((b) => (
            <button key={b} type="button" onClick={() => setBranch(b)} className={`rounded-lg px-2.5 py-1 text-xs ${branch === b ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"}`}>
              {b}
            </button>
          ))}
        </div>
      </div>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
        {visible.map((d) => (
          <div key={d.id} className="flex items-center justify-between py-3 font-mono">
            <span>{d.id} · {d.branch} ({d.commit})</span>
            <span className="text-emerald-500">{d.status} · {d.duration}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
