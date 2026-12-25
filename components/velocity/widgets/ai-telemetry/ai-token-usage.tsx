"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TIERS = {
  "Velocity Pro": { used: "1.42M", cap: "2M", pct: 71, cost: "$18.40" },
  "Velocity Fast": { used: "1.84M", cap: "5M", pct: 37, cost: "$6.20" },
}

export interface AiTokenUsageProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AiTokenUsage({ surface = "obsidian", className }: AiTokenUsageProps) {
  const [model, setModel] = React.useState<keyof typeof TIERS>("Velocity Pro")
  const d = TIERS[model]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          AI Token Quota
        </span>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          {(Object.keys(TIERS) as (keyof typeof TIERS)[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModel(m)}
              className={cn(
                "rounded-full px-2.5 py-0.5 font-medium transition",
                model === m ? "bg-violet-500 text-white" : "text-zinc-500",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto space-y-2.5">
        <div className="flex items-baseline justify-between font-mono">
          <div>
            <span className="text-3xl font-bold tracking-tight">{d.used}</span>
            <span className="ml-1.5 text-xs text-zinc-500">/ {d.cap} tokens</span>
          </div>
          <span className="text-sm font-bold text-emerald-500">{d.cost}</span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400 transition-all duration-300" style={{ width: `${d.pct}%` }} />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>{d.pct}% monthly budget used</span>
        <span>Estimated invoice</span>
      </div>
    </VelocityWidget>
  )
}
