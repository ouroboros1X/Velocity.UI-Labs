"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

const STATS = [
  { label: "Components", value: "930+" },
  { label: "Blocks", value: "500+" },
  { label: "Categories", value: "52" },
]

export default function HeroSplitMetricsBlock({ variant = "Default" }: { variant?: string }) {
  const [region, setRegion] = React.useState("Global")

  return (
    <section data-variant={variant} className="mx-auto grid w-full max-w-5xl gap-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-10 text-zinc-950 dark:text-zinc-50 md:grid-cols-2 items-center">
      <div className="space-y-4">
        <span className="inline-flex rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          Velocity UI · {region}
        </span>
        <h1 className="text-3xl font-bold tracking-tight">Ship production interfaces in half the time.</h1>
        <p className="text-xs leading-relaxed text-zinc-500">Accessible React primitives, 3D WebGL scenes, and 500+ ready-to-drop blocks.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => setRegion(region === "Global" ? "Edge" : "Global")} className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900">
            Explore Library <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4 text-center">
            <div className="text-xl font-bold tabular-nums">{s.value}</div>
            <div className="mt-1 text-[11px] text-zinc-500">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
