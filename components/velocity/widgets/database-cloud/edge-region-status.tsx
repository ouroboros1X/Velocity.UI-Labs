"use client"

import * as React from "react"
import { Globe } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface EdgeRegionStatusProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function EdgeRegionStatus({ surface = "obsidian", className }: EdgeRegionStatusProps) {
  const [region, setRegion] = React.useState<"iad1" | "bom1" | "fra1">("iad1")
  const ttfb = region === "iad1" ? 19 : region === "bom1" ? 28 : 24

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
          <Globe className="h-3.5 w-3.5" />
          Edge PoPs
        </span>
        <VelocityWidgetBadge className="font-mono">34 / 34</VelocityWidgetBadge>
      </div>

      <div className="my-auto text-center">
        <div className="font-mono text-3xl font-bold tracking-tight">{ttfb}ms</div>
        <div className="mt-0.5 text-[10px] text-zinc-500">Global Avg TTFB</div>
      </div>

      <button
        type="button"
        onClick={() => setRegion((r) => (r === "iad1" ? "bom1" : r === "bom1" ? "fra1" : "iad1"))}
        className="w-full rounded-full border border-black/[0.08] dark:border-white/[0.1] py-1 font-mono text-[10px] font-medium"
      >
        Fastest: <strong className="text-emerald-500">{region}</strong>
      </button>
    </VelocityWidget>
  )
}
