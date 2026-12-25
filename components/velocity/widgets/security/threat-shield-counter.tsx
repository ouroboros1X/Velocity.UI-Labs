"use client"

import * as React from "react"
import { ShieldCheck } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const SPIKES = [24, 38, 62, 41, 88, 52, 34, 48, 29, 36]

export interface ThreatShieldCounterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreatShieldCounter({ surface = "obsidian", className }: ThreatShieldCounterProps) {
  const [blocked, setBlocked] = React.useState(14209)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
          <ShieldCheck className="h-3.5 w-3.5" />
          WAF Shield
        </span>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
          Low Risk
        </VelocityWidgetBadge>
      </div>

      <button
        type="button"
        onClick={() => setBlocked((b) => b + 12)}
        className="my-auto text-left"
      >
        <div className="font-mono text-3xl font-bold tracking-tight">{blocked.toLocaleString()}</div>
        <div className="text-[10px] text-zinc-500">blocked threats today</div>
      </button>

      <div className="flex h-9 items-end gap-1">
        {SPIKES.map((v, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${v > 75 ? "bg-amber-400" : "bg-emerald-500/75"}`}
            style={{ height: `${v}%` }}
          />
        ))}
      </div>
    </VelocityWidget>
  )
}
