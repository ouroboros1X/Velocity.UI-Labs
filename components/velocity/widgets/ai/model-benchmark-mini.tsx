"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const MODELS = [
  { id: "v4-pro", name: "Velocity-4 Pro", tps: 142, ttft: 190 },
  { id: "v4-fast", name: "Velocity-4 Flash", tps: 268, ttft: 95 },
  { id: "v4-mini", name: "Velocity-4 Mini", tps: 390, ttft: 62 },
]

export interface ModelBenchmarkMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ModelBenchmarkMini({ surface = "obsidian", className }: ModelBenchmarkMiniProps) {
  const [metric, setMetric] = React.useState<"tps" | "ttft">("tps")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Model Throughput</span>
          <div className="text-[10px] text-zinc-500">
            {metric === "tps" ? "Output tokens / second (higher is faster)" : "Time to first token in ms (lower is faster)"}
          </div>
        </div>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.1] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setMetric("tps")}
            className={cn("rounded-full px-2.5 py-0.5 font-mono font-semibold", metric === "tps" ? "bg-emerald-500 text-zinc-950" : "text-zinc-500")}
          >
            tok/s
          </button>
          <button
            type="button"
            onClick={() => setMetric("ttft")}
            className={cn("rounded-full px-2.5 py-0.5 font-mono font-semibold", metric === "ttft" ? "bg-sky-500 text-zinc-950" : "text-zinc-500")}
          >
            TTFT
          </button>
        </div>
      </div>

      <div className="my-auto space-y-2.5 pt-2">
        {MODELS.map((m) => {
          const pct = metric === "tps" ? Math.round((m.tps / 400) * 100) : Math.round((m.ttft / 220) * 100)
          return (
            <div key={m.id} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="font-medium">{m.name}</span>
                <span className="font-mono font-bold">
                  {metric === "tps" ? `${m.tps} tok/s` : `${m.ttft} ms`}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                <div
                  className={cn("h-full rounded-full transition-all duration-300", metric === "tps" ? "bg-emerald-500" : "bg-sky-500")}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
