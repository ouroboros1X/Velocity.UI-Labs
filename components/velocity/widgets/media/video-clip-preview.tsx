"use client"

import * as React from "react"
import { Play, Pause, Volume2, VolumeX, Repeat } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface VideoClipPreviewProps {
  surface?: VelocityWidgetSurface
  clipName?: string
  className?: string
}

export function VideoClipPreview({
  surface = "obsidian",
  clipName = "velocity-hero-reel.mp4",
  className,
}: VideoClipPreviewProps) {
  const [playing, setPlaying] = React.useState(false)
  const [muted, setMuted] = React.useState(true)
  const [loop, setLoop] = React.useState(true)
  const [trimEnd, setTrimEnd] = React.useState(82)
  const [cursor, setCursor] = React.useState(24)

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setCursor((c) => (c >= trimEnd ? (loop ? 0 : (setPlaying(false), trimEnd)) : c + 2))
    }, 150)
    return () => window.clearInterval(id)
  }, [playing, trimEnd, loop])

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="truncate text-xs font-semibold">{clipName}</span>
        <div className="flex items-center gap-1.5">
          <VelocityWidgetAction
            aria-label="Toggle loop"
            onClick={() => setLoop((l) => !l)}
            className={cn("h-6 w-6", loop && "text-emerald-500 border-emerald-500/40")}
          >
            <Repeat className="h-3 w-3" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Toggle audio" onClick={() => setMuted((m) => !m)} className="h-6 w-6">
            {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3 text-emerald-500" />}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="my-auto flex items-center gap-3">
        <div className="relative flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-zinc-900 via-emerald-950 to-zinc-900">
          <span className="font-mono text-[10px] font-semibold text-emerald-400">60 FPS · {cursor}%</span>
        </div>

        <div className="flex-1 space-y-2">
          <div className="relative h-8 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/70 dark:bg-white/[0.04] p-1">
            <div className="h-full rounded-lg bg-emerald-500/20" style={{ width: `${trimEnd}%` }} />
            <div
              className="absolute inset-y-0.5 w-0.5 rounded-full bg-emerald-400 transition-all"
              style={{ left: `${cursor}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="font-mono text-zinc-500">Out: 00:{String(Math.round(trimEnd * 0.3)).padStart(2, "0")}</span>
            <input
              type="range"
              aria-label="Trim end point"
              min={30}
              max={100}
              value={trimEnd}
              onChange={(e) => setTrimEnd(Number(e.target.value))}
              className="h-1 flex-1 accent-emerald-500"
            />
            <VelocityWidgetAction
              aria-label={playing ? "Pause clip" : "Play clip"}
              onClick={() => setPlaying((p) => !p)}
              className="h-6 w-6 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
            </VelocityWidgetAction>
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
