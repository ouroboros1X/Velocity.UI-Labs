"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface LiveMatchScoreboardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function LiveMatchScoreboard({ surface = "obsidian", className }: LiveMatchScoreboardProps) {
  const [tab, setTab] = React.useState<"score" | "rounds">("score")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <VelocityWidgetBadge className="border-rose-500/40 bg-rose-500/15 text-rose-500 font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
          LIVE · Map 3 Ascent
        </VelocityWidgetBadge>
        <div className="flex gap-1 text-[10px]">
          {(["score", "rounds"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-2 py-0.5 capitalize font-medium",
                tab === t ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-semibold" : "text-zinc-500",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "score" ? (
        <div className="my-auto flex items-center justify-between px-4">
          <div className="text-center">
            <div className="text-lg font-black tracking-wider text-emerald-500">VEL</div>
            <div className="text-[10px] text-zinc-500">Velocity</div>
          </div>
          <div className="flex items-center gap-3 font-mono text-4xl font-bold">
            <span>2</span>
            <span className="text-zinc-400">—</span>
            <span>1</span>
          </div>
          <div className="text-center">
            <div className="text-lg font-black tracking-wider text-sky-400">ARC</div>
            <div className="text-[10px] text-zinc-500">Arcadia</div>
          </div>
        </div>
      ) : (
        <div className="my-auto grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] p-2">
            <div className="text-[9px] text-zinc-500">Map 1</div>
            <div className="font-bold text-emerald-500">13 - 9</div>
          </div>
          <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] p-2">
            <div className="text-[9px] text-zinc-500">Map 2</div>
            <div className="font-bold text-sky-400">10 - 13</div>
          </div>
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2">
            <div className="text-[9px] text-emerald-500">Map 3</div>
            <div className="font-bold">11 - 7</div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Velocity Champions Quarterfinal</span>
        <span className="font-mono">Q4 · 01:42</span>
      </div>
    </VelocityWidget>
  )
}
