"use client"

import * as React from "react"
import { Volume2, VolumeX } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

export interface VolumeEqControlProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function VolumeEqControl({ surface = "obsidian", className }: VolumeEqControlProps) {
  const [volume, setVolume] = React.useState(74)
  const [muted, setMuted] = React.useState(false)
  const shown = muted ? 0 : volume

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Output Level</span>
        <span className="font-mono font-bold text-emerald-500">{shown}%</span>
      </div>

      <div className="my-auto flex items-center justify-center gap-4">
        <div
          role="slider"
          aria-label="Volume level"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={shown}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const pct = Math.max(0, Math.min(100, Math.round(((rect.bottom - e.clientY) / rect.height) * 100)))
            setMuted(false)
            setVolume(pct)
          }}
          className="relative flex h-28 w-12 cursor-pointer items-end overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-200/70 dark:bg-white/[0.05] p-1"
        >
          <div
            className="w-full rounded-xl bg-gradient-to-t from-emerald-500 to-sky-400 transition-all duration-150"
            style={{ height: `${shown}%` }}
          />
        </div>

        <div className="flex flex-col gap-1.5 font-mono text-[10px]">
          {[100, 75, 50, 25].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => { setMuted(false); setVolume(preset) }}
              className="rounded-lg border border-black/[0.06] dark:border-white/[0.08] px-2 py-0.5 hover:border-emerald-500/40"
            >
              {preset}%
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[10px] text-zinc-500">Studio Monitor</span>
        <VelocityWidgetAction aria-label="Toggle mute" onClick={() => setMuted((m) => !m)} className="h-7 w-7">
          {muted ? <VolumeX className="h-3.5 w-3.5 text-rose-500" /> : <Volume2 className="h-3.5 w-3.5 text-emerald-500" />}
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
