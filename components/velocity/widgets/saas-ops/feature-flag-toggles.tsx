"use client"

import * as React from "react"
import { Flag } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const INITIAL_FLAGS = [
  { id: "ai-search", name: "AI Search", rollout: "100%", on: true },
  { id: "edge-cache", name: "Edge Cache", rollout: "50%", on: true },
  { id: "beta-widgets", name: "Beta Widgets", rollout: "10%", on: false },
]

export interface FeatureFlagTogglesProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function FeatureFlagToggles({ surface = "obsidian", className }: FeatureFlagTogglesProps) {
  const [flags, setFlags] = React.useState(INITIAL_FLAGS)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Flag className="h-3.5 w-3.5 text-emerald-500" />
          Feature Flags
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          {flags.filter((f) => f.on).length}/{flags.length} enabled
        </span>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {flags.map((flag) => (
          <div
            key={flag.id}
            className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs"
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">{flag.name}</span>
              <span className="rounded-full bg-zinc-200 dark:bg-white/10 px-2 py-0.5 font-mono text-[9px] text-zinc-600 dark:text-zinc-300">
                {flag.rollout}
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={flag.on}
              aria-label={`Toggle ${flag.name}`}
              onClick={() =>
                setFlags((prev) => prev.map((x) => (x.id === flag.id ? { ...x, on: !x.on } : x)))
              }
              className={cn(
                "flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
                flag.on ? "bg-emerald-500 justify-end" : "bg-zinc-300 dark:bg-zinc-700 justify-start",
              )}
            >
              <span className="h-4 w-4 rounded-full bg-white shadow" />
            </button>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
