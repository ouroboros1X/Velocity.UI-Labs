"use client"

import * as React from "react"
import { Mic, Square, RotateCcw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const BARS = [24, 56, 82, 42, 92, 65, 38, 76, 88, 52, 68, 34]

export interface VoiceMemoRecorderProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function VoiceMemoRecorder({ surface = "obsidian", className }: VoiceMemoRecorderProps) {
  const [recording, setRecording] = React.useState(false)
  const [seconds, setSeconds] = React.useState(14)

  React.useEffect(() => {
    if (!recording) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [recording])

  const fmt = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <span className={cn("h-2 w-2 rounded-full", recording ? "bg-rose-500 animate-ping" : "bg-zinc-400")} />
          {recording ? "Recording" : "Voice Memo"}
        </span>
        <span className="font-mono text-zinc-500">{fmt}</span>
      </div>

      <div className="my-auto flex h-16 items-center justify-center gap-1">
        {BARS.map((h, idx) => {
          const dynamic = recording ? ((h + seconds * 13 + idx * 7) % 78) + 18 : h
          return (
            <span
              key={idx}
              className={cn(
                "w-1.5 rounded-full transition-all duration-200",
                recording ? "bg-rose-500" : "bg-zinc-400/60 dark:bg-white/25",
              )}
              style={{ height: `${dynamic}%` }}
            />
          )
        })}
      </div>

      <div className="flex items-center justify-between">
        <VelocityWidgetAction aria-label="Reset recording" onClick={() => { setRecording(false); setSeconds(0) }} className="h-7 w-7">
          <RotateCcw className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
        <VelocityWidgetAction
          aria-label={recording ? "Stop recording" : "Start recording"}
          onClick={() => setRecording((r) => !r)}
          className={cn(
            "h-8 w-8",
            recording
              ? "border-rose-500/40 bg-rose-500 text-white hover:bg-rose-400 dark:bg-rose-500 dark:text-white"
              : "border-rose-500/30 bg-rose-500/15 text-rose-500",
          )}
        >
          {recording ? <Square className="h-3 w-3 fill-current" /> : <Mic className="h-3.5 w-3.5" />}
        </VelocityWidgetAction>
        <span className="text-[10px] font-mono text-zinc-500">48kHz</span>
      </div>
    </VelocityWidget>
  )
}
