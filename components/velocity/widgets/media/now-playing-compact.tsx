"use client"

import * as React from "react"
import { Play, Pause, SkipBack, SkipForward, Music2 } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TRACKS = [
  { title: "Neon Horizon", artist: "Velocity Synth", duration: 218 },
  { title: "Midnight Compiler", artist: "Kairo Loops", duration: 192 },
  { title: "Obsidian Drift", artist: "Studio Four", duration: 244 },
]

export interface NowPlayingCompactProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function NowPlayingCompact({ surface = "obsidian", className }: NowPlayingCompactProps) {
  const [idx, setIdx] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [pos, setPos] = React.useState(76)
  const track = TRACKS[idx]

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setPos((p) => (p + 1 >= track.duration ? 0 : p + 1)), 1000)
    return () => window.clearInterval(id)
  }, [playing, track.duration])

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="my-auto flex items-center gap-4">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-emerald-500/35 via-sky-500/25 to-violet-500/35">
          <Music2 className="h-9 w-9 text-emerald-400" />
          {playing && (
            <div className="absolute bottom-2 flex items-end gap-0.5 h-4">
              {[60, 100, 45, 85].map((h, i) => (
                <span key={i} className="w-1 rounded-full bg-emerald-400 animate-pulse" style={{ height: `${h}%` }} />
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div>
            <div className="truncate text-sm font-bold">{track.title}</div>
            <div className="truncate text-xs text-zinc-500">{track.artist}</div>
          </div>

          <div className="space-y-1">
            <input
              type="range"
              aria-label="Track scrubber"
              min={0}
              max={track.duration}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="h-1 w-full cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between font-mono text-[10px] text-zinc-500">
              <span>{fmt(pos)}</span>
              <span>{fmt(track.duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <VelocityWidgetAction aria-label="Previous" onClick={() => { setIdx((i) => (i + 2) % 3); setPos(0) }} className="h-7 w-7">
              <SkipBack className="h-3.5 w-3.5" />
            </VelocityWidgetAction>
            <VelocityWidgetAction
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((p) => !p)}
              className="h-8 w-8 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            </VelocityWidgetAction>
            <VelocityWidgetAction aria-label="Next" onClick={() => { setIdx((i) => (i + 1) % 3); setPos(0) }} className="h-7 w-7">
              <SkipForward className="h-3.5 w-3.5" />
            </VelocityWidgetAction>
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
