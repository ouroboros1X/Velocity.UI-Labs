"use client"

import * as React from "react"
import { Play, Pause, SkipBack, SkipForward, Disc3 } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TRACKS = [
  { title: "Orbital Midnight", artist: "Velocity Synth", duration: 214 },
  { title: "Obsidian Glass", artist: "Kairo Beats", duration: 186 },
  { title: "Telemetry Drift", artist: "Pulse Lab", duration: 242 },
]

export interface NowPlayingTurntableProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function NowPlayingTurntable({ surface = "obsidian", className }: NowPlayingTurntableProps) {
  const [idx, setIdx] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [pos, setPos] = React.useState(68)
  const track = TRACKS[idx]

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setPos((p) => (p + 1 >= track.duration ? 0 : p + 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [playing, track.duration])

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
  const pct = Math.round((pos / track.duration) * 100)

  const skip = (d: number) => {
    setIdx((i) => (i + d + TRACKS.length) % TRACKS.length)
    setPos(0)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="my-auto flex items-center gap-4">
        <div
          className={cn(
            "relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-zinc-800 bg-gradient-to-br from-emerald-500/30 via-sky-500/20 to-violet-500/30 shadow-inner",
            playing && "animate-spin",
          )}
          style={{ animationDuration: "5s" }}
        >
          <Disc3 className="h-10 w-10 text-emerald-400" />
          <span className="absolute h-4 w-4 rounded-full bg-white dark:bg-[#0B0B0D] border border-white/20" />
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div>
            <div className="truncate text-sm font-bold">{track.title}</div>
            <div className="truncate text-xs text-zinc-500">{track.artist}</div>
          </div>

          <div className="space-y-1">
            <input
              type="range"
              aria-label="Seek track"
              min={0}
              max={track.duration}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="h-1 w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-zinc-500">
              <span>{fmt(pos)}</span>
              <span>{pct}%</span>
              <span>{fmt(track.duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <VelocityWidgetAction aria-label="Previous track" onClick={() => skip(-1)} className="h-7 w-7">
              <SkipBack className="h-3.5 w-3.5" />
            </VelocityWidgetAction>
            <VelocityWidgetAction
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((p) => !p)}
              className="h-8 w-8 border-emerald-500/40 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            </VelocityWidgetAction>
            <VelocityWidgetAction aria-label="Next track" onClick={() => skip(1)} className="h-7 w-7">
              <SkipForward className="h-3.5 w-3.5" />
            </VelocityWidgetAction>
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
