"use client"

import * as React from "react"

export default function PlanUpgradeModalBlock({ variant = "Default" }: { variant?: string }) {
  const [plan, setPlan] = React.useState<"Pro" | "Enterprise">("Pro")
  const [upgraded, setUpgraded] = React.useState(false)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-md rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <h2 className="text-base font-bold">Upgrade Workspace</h2>
      <div className="grid grid-cols-2 gap-2 text-xs">
        {(["Pro", "Enterprise"] as const).map((p) => (
          <button key={p} type="button" onClick={() => setPlan(p)} className={`rounded-2xl border p-4 text-left ${plan === p ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
            <div className="font-semibold">{p}</div>
            <div className="mt-1 font-mono text-zinc-500">{p === "Pro" ? "$24/mo" : "$79/mo"}</div>
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setUpgraded(true)} className="w-full rounded-xl bg-zinc-900 dark:bg-zinc-100 py-2.5 text-xs font-semibold text-white dark:text-zinc-900">
        {upgraded ? `Upgraded to ${plan}` : `Confirm ${plan} Plan`}
      </button>
    </section>
  )
}
