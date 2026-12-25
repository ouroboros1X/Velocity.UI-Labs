"use client"

import * as React from "react"
import { Wifi } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SERVERS = [
  { name: "Mumbai", ms: 18 },
  { name: "Singapore", ms: 42 },
  { name: "Tokyo", ms: 96 },
  { name: "Frankfurt", ms: 118 },
]

export interface ServerPingGridProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ServerPingGrid({ surface = "obsidian", className }: ServerPingGridProps) {
  const [selected, setSelected] = React.useState(0)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Wifi className="h-3 w-3 text-emerald-500" />
          Game Ping
        </span>
        <span className="font-mono text-emerald-500">{SERVERS[selected].name}</span>
      </div>

      <div className="my-auto space-y-2">
        {SERVERS.map((s, idx) => {
          const color = s.ms < 45 ? "bg-emerald-500" : s.ms < 100 ? "bg-amber-400" : "bg-rose-500"
          const txt = s.ms < 45 ? "text-emerald-500" : s.ms < 100 ? "text-amber-400" : "text-rose-500"
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => setSelected(idx)}
              className="flex w-full items-center gap-2 text-left text-[10px]"
            >
              <span className="w-16 truncate font-medium">{s.name}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                <div className={cn("h-full rounded-full", color)} style={{ width: `${Math.min(100, s.ms * 0.75)}%` }} />
              </div>
              <span className={cn("w-10 text-right font-mono font-bold", txt)}>{s.ms}ms</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
