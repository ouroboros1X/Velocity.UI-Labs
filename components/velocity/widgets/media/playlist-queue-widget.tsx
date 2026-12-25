"use client"

import * as React from "react"
import { Play, Pause, ListMusic } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const QUEUE = [
  { id: "1", title: "Velocity Theme", artist: "VLOC Collective", duration: "3:42" },
  { id: "2", title: "Glass Specular", artist: "Audio Surface", duration: "4:15" },
  { id: "3", title: "Tabular Dreams", artist: "Subpixel", duration: "2:58" },
  { id: "4", title: "Obsidian Echoes", artist: "Pulse Craft", duration: "5:04" },
  { id: "5", title: "Spring Curves", artist: "Bezier Lab", duration: "3:26" },
]

export interface PlaylistQueueWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PlaylistQueueWidget({ surface = "obsidian", className }: PlaylistQueueWidgetProps) {
  const [activeId, setActiveId] = React.useState("1")
  const [playing, setPlaying] = React.useState(true)

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListMusic className="h-4 w-4 text-emerald-500" />
          <div>
            <h3 className="text-sm font-bold">Up Next Queue</h3>
            <p className="text-[11px] text-zinc-500">{QUEUE.length} tracks · Focus Mix</p>
          </div>
        </div>
        <VelocityWidgetAction
          aria-label={playing ? "Pause queue" : "Play queue"}
          onClick={() => setPlaying((p) => !p)}
          className="h-8 w-8 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
        </VelocityWidgetAction>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {QUEUE.map((track, idx) => {
          const active = track.id === activeId
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => { setActiveId(track.id); setPlaying(true) }}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition",
                active
                  ? "border-emerald-500/45 bg-emerald-500/10"
                  : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-4 font-mono text-[11px] text-zinc-400">
                  {active && playing ? "▶" : `0${idx + 1}`}
                </span>
                <div className="min-w-0">
                  <div className={cn("truncate text-xs font-semibold", active && "text-emerald-500")}>{track.title}</div>
                  <div className="truncate text-[10px] text-zinc-500">{track.artist}</div>
                </div>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{track.duration}</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
