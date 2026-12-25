"use client"

import * as React from "react"
import { Play, Pause, RotateCcw, RotateCw, Headphones } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const SPEEDS = [1, 1.25, 1.5, 2] as const
const CHAPTERS = ["01 · Bento Engine", "02 · Tabular Typography", "03 · MCP Publishing"]

export interface PodcastChapterPlayerProps {
  surface?: VelocityWidgetSurface
  showTitle?: string
  className?: string
}

export function PodcastChapterPlayer({
  surface = "obsidian",
  showTitle = "Velocity Systems Radio · Ep. 42",
  className,
}: PodcastChapterPlayerProps) {
  const [playing, setPlaying] = React.useState(false)
  const [speedIdx, setSpeedIdx] = React.useState(0)
  const [sec, setSec] = React.useState(412)
  const duration = 1800

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setSec((s) => Math.min(duration, s + 1))
    }, Math.round(1000 / SPEEDS[speedIdx]))
    return () => window.clearInterval(id)
  }, [playing, speedIdx])

  const chapterIdx = sec < 600 ? 0 : sec < 1200 ? 1 : 2
  const fmt = (v: number) => `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-xs font-bold">{showTitle}</div>
          <div className="truncate text-[10px] text-emerald-500 font-medium">{CHAPTERS[chapterIdx]}</div>
        </div>
        <button type="button" onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}>
          <VelocityWidgetBadge className="font-mono font-bold">{SPEEDS[speedIdx]}x</VelocityWidgetBadge>
        </button>
      </div>

      <div className="my-auto space-y-1.5">
        <div className="flex gap-1">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch}
              type="button"
              onClick={() => setSec(idx * 600)}
              aria-label={`Jump to ${ch}`}
              className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]"
            >
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{
                  width: `${Math.max(0, Math.min(100, ((sec - idx * 600) / 600) * 100))}%`,
                }}
              />
            </button>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[10px] text-zinc-500">
          <span>{fmt(sec)}</span>
          <span>-{fmt(duration - sec)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] text-zinc-500">
          <Headphones className="h-3.5 w-3.5" />
          3 Chapters
        </span>
        <div className="flex items-center gap-2">
          <VelocityWidgetAction aria-label="Rewind 15s" onClick={() => setSec((s) => Math.max(0, s - 15))} className="h-8 px-2.5 gap-1 text-[10px] font-mono">
            <RotateCcw className="h-3 w-3" /> 15
          </VelocityWidgetAction>
          <VelocityWidgetAction
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}
            className="h-8 w-8 border-emerald-500/40 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Forward 15s" onClick={() => setSec((s) => Math.min(duration, s + 15))} className="h-8 px-2.5 gap-1 text-[10px] font-mono">
            15 <RotateCw className="h-3 w-3" />
          </VelocityWidgetAction>
        </div>
      </div>
    </VelocityWidget>
  )
}
