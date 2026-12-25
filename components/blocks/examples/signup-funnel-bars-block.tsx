"use client"
import * as React from "react"

const STEPS = [
  { name: "Visited Docs", pct: 100 },
  { name: "Copied CLI", pct: 64 },
  { name: "Installed Package", pct: 41 },
  { name: "Deployed Prod", pct: 28 },
]

export default function SignupFunnelBarsBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Onboarding Funnel</h2>
      {STEPS.map((s) => (
        <div key={s.name} className="space-y-1 text-xs">
          <div className="flex justify-between"><span>{s.name}</span><span className="font-mono">{s.pct}%</span></div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full bg-sky-500" style={{ width: `${s.pct}%` }} />
          </div>
        </div>
      ))}
    </section>
  )
}
