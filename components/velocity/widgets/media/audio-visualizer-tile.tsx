"use client"

import * as React from "react"
import { Play, Pause } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const BASE = [32, 68, 90, 54, 82, 46, 74, 58, 86, 40]

export interface AudioVisualizerTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AudioVisualizerTile({ surface = "obsidian", className }: AudioVisualizerTileProps) {
  const [playing, setPlaying] = React.useState(false)
  const [tick, setTick] = React.useState(0)

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setTick((t) => t + 1), 220)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Spectrum</span>
        <span className="font-mono text-emerald-500">{playing ? "LIVE" : "IDLE"}</span>
      </div>

      <div className="my-auto flex h-24 items-end justify-center gap-1.5 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-100/70 dark:bg-white/[0.03] p-3">
        {BASE.map((val, idx) => {
          const h = playing ? 20 + ((val + tick * 19 + idx * 13) % 78) : val
          return (
            <span
              key={idx}
              className={cn(
                "w-2 rounded-full transition-all duration-200",
                playing ? "bg-gradient-to-t from-emerald-500 to-sky-400 shadow-[0_0_10px_rgba(16,185,129,0.45)]" : "bg-zinc-400/50 dark:bg-white/20",
              )}
              style={{ height: `${h}%` }}
            />
          )
        })}
      </div>

      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-zinc-500">44.1 kHz</span>
        <VelocityWidgetAction
          aria-label={playing ? "Pause visualizer" : "Play visualizer"}
          onClick={() => setPlaying((p) => !p)}
          className="h-7 w-7 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
