"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface XpLevelProgressProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function XpLevelProgress({ surface = "obsidian", className }: XpLevelProgressProps) {
  const [xp, setXp] = React.useState(18450)
  const cap = 20000
  const pct = Math.min(100, Math.round((xp / cap) * 100))

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-amber-400/15 px-2.5 py-1 font-mono text-xs font-black text-amber-400">
            LVL 42
          </span>
          <span className="text-xs font-bold">Season Pass</span>
        </div>
        <button type="button" onClick={() => setXp((x) => Math.min(cap, x + 350))}>
          <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
            <Star className="h-3 w-3 fill-current" />
            +350 Daily Bonus
          </VelocityWidgetBadge>
        </button>
      </div>

      <div className="my-auto space-y-2 pt-2">
        <div className="flex items-baseline justify-between font-mono">
          <span className="text-xl font-bold">{xp.toLocaleString()} <span className="text-xs font-normal text-zinc-500">/ {cap.toLocaleString()} XP</span></span>
          <span className="text-xs font-bold text-amber-400">{pct}%</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between font-mono text-[10px] text-zinc-500">
        <span>{(cap - xp).toLocaleString()} XP to LVL 43</span>
        <span>Rank Top 4%</span>
      </div>
    </VelocityWidget>
  )
}
