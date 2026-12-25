"use client"

import * as React from "react"

const REGIONS = {
  "us-east-1": { p50: 14, p95: 38, p99: 64 },
  "eu-west-1": { p50: 19, p95: 46, p99: 79 },
  "ap-south-1": { p50: 24, p95: 55, p99: 92 },
} as const

export default function LatencyPercentilesChartBlock({ variant = "Default" }: { variant?: string }) {
  const [region, setRegion] = React.useState<keyof typeof REGIONS>("us-east-1")
  const data = REGIONS[region]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold">Edge Latency Percentiles</h2>
          <p className="text-xs text-zinc-500">Real-time p50, p95, and p99 response times in milliseconds.</p>
        </div>
        <div className="flex gap-1">
          {(Object.keys(REGIONS) as Array<keyof typeof REGIONS>).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                region === r ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3 text-xs">
        {(["p50", "p95", "p99"] as const).map((pct) => (
          <div key={pct} className="space-y-1">
            <div className="flex justify-between font-mono">
              <span>{pct}</span>
              <span>{data[pct]}ms</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${pct === "p99" ? "bg-amber-500" : pct === "p95" ? "bg-sky-500" : "bg-emerald-500"}`}
                style={{ width: `${Math.min(100, data[pct])}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
