"use client"

import * as React from "react"
import { Activity } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const REGIONS = {
  iad1: { p50: 14, p95: 38, p99: 64 },
  fra1: { p50: 19, p95: 44, p99: 78 },
  bom1: { p50: 22, p95: 51, p99: 88 },
}

export interface ApiLatencyGaugeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ApiLatencyGauge({ surface = "obsidian", className }: ApiLatencyGaugeProps) {
  const [region, setRegion] = React.useState<keyof typeof REGIONS>("iad1")
  const [quantile, setQuantile] = React.useState<"p50" | "p95" | "p99">("p95")
  const ms = REGIONS[region][quantile]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Activity className="h-3 w-3 text-sky-500" />
          Latency
        </span>
        <button
          type="button"
          onClick={() => {
            const keys = Object.keys(REGIONS) as (keyof typeof REGIONS)[]
            setRegion(keys[(keys.indexOf(region) + 1) % keys.length])
          }}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2 py-0.5 font-mono text-[9px] font-bold"
        >
          {region}
        </button>
      </div>

      <div className="my-auto text-center">
        <div className="font-mono text-3xl font-bold tracking-tight">
          {ms}
          <span className="ml-0.5 text-sm font-normal text-zinc-500">ms</span>
        </div>
        <div className="mt-1 text-[10px] text-emerald-500 font-medium">
          {ms < 50 ? "Ultra-fast edge path" : "Within SLO threshold"}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {(["p50", "p95", "p99"] as const).map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setQuantile(q)}
            className={cn(
              "rounded-lg py-1 font-mono text-[10px] font-medium transition",
              quantile === q ? "bg-sky-500 text-zinc-950 font-bold" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {q}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
