"use client"

import * as React from "react"
import { Play, Pause, RotateCcw, RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const SPEEDS = [1, 1.25, 1.5, 2] as const

export interface PodcastPlayerCardProps {
  surface?: VelocityWidgetSurface
  episode?: string
  show?: string
  className?: string
}

export function PodcastPlayerCard({
  surface = "obsidian",
  episode = "Ep. 48 — Clean-Room Component Architecture",
  show = "Velocity Engineering Podcast",
  className,
}: PodcastPlayerCardProps) {
  const [playing, setPlaying] = React.useState(false)
  const [speedIdx, setSpeedIdx] = React.useState(0)
  const [pos, setPos] = React.useState(615)
  const duration = 2400

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setPos((p) => Math.min(duration, p + 1)), Math.round(1000 / SPEEDS[speedIdx]))
    return () => window.clearInterval(id)
  }, [playing, speedIdx])

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
  const pct = Math.round((pos / duration) * 100)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-xs font-bold">{episode}</div>
          <div className="truncate text-[10px] text-zinc-500">{show}</div>
        </div>
        <button type="button" onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}>
          <VelocityWidgetBadge className="font-mono font-bold">{SPEEDS[speedIdx]}x</VelocityWidgetBadge>
        </button>
      </div>

      <div className="my-auto space-y-1.5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div className="h-full rounded-full bg-violet-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex justify-between font-mono text-[10px] text-zinc-500">
          <span>{fmt(pos)}</span>
          <span>-{fmt(duration - pos)}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <VelocityWidgetAction aria-label="Skip back 15s" onClick={() => setPos((p) => Math.max(0, p - 15))} className="h-8 gap-1 px-2.5 font-mono text-[10px]">
          <RotateCcw className="h-3 w-3" /> 15s
        </VelocityWidgetAction>
        <VelocityWidgetAction
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          className="h-9 w-9 bg-violet-500 text-white hover:bg-violet-400 dark:bg-violet-500 dark:text-white"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
        </VelocityWidgetAction>
        <VelocityWidgetAction aria-label="Skip forward 30s" onClick={() => setPos((p) => Math.min(duration, p + 30))} className="h-8 gap-1 px-2.5 font-mono text-[10px]">
          30s <RotateCw className="h-3 w-3" />
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
