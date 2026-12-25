"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const ENVS = [
  { name: "Production", hash: "dpl_9a8f12c", healthy: true, region: "Global Edge" },
  { name: "Preview", hash: "dpl_4e7b09a", healthy: true, region: "pr-142" },
  { name: "Staging", hash: "dpl_2c1a88e", healthy: false, region: "us-east-1" },
] as const

export interface EnvStatusSwitcherProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function EnvStatusSwitcher({ surface = "obsidian", className }: EnvStatusSwitcherProps) {
  const [idx, setIdx] = React.useState(0)
  const env = ENVS[idx]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-zinc-500">Environment</span>
        <span
          className={cn(
            "inline-flex items-center gap-1 font-mono font-semibold",
            env.healthy ? "text-emerald-500" : "text-amber-500",
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", env.healthy ? "bg-emerald-500" : "bg-amber-500")} />
          {env.healthy ? "Healthy" : "Syncing"}
        </span>
      </div>

      <div className="my-auto">
        <div className="text-lg font-bold tracking-tight">{env.name}</div>
        <div className="mt-1 font-mono text-xs text-zinc-500">{env.hash}</div>
        <div className="text-[10px] text-zinc-400">{env.region}</div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {ENVS.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-lg py-1 text-[9px] font-semibold transition",
              idx === i ? "bg-emerald-500 text-zinc-950" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {item.name.slice(0, 4)}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
