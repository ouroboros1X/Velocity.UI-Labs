"use client"

import * as React from "react"
import { CloudRain, Flame, Waves, Volume2, Play, Pause } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

export interface WhiteNoiseMixerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function WhiteNoiseMixer({
  surface = "obsidian",
  className,
}: WhiteNoiseMixerProps) {
  const [playing, setPlaying] = React.useState(true)
  const [levels, setLevels] = React.useState({
    rain: 72,
    fire: 45,
    waves: 30,
  })

  const channels = [
    { key: "rain" as const, label: "Rain", icon: CloudRain, color: "accent-sky-400" },
    { key: "fire" as const, label: "Fireplace", icon: Flame, color: "accent-amber-400" },
    { key: "waves" as const, label: "Ocean", icon: Waves, color: "accent-emerald-400" },
  ]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Volume2 className="size-3.5 text-sky-400" />
          <span>Ambient Mixer</span>
        </div>
        <VelocityWidgetAction
          aria-label={playing ? "Mute ambient mix" : "Play ambient mix"}
          className="size-6"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </VelocityWidgetAction>
      </div>

      <div className="space-y-2.5 my-auto">
        {channels.map((ch) => {
          const Icon = ch.icon
          const val = levels[ch.key]
          return (
            <div key={ch.key} className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 w-24 shrink-0 text-xs text-neutral-700 dark:text-neutral-200">
                <Icon className="size-3.5 text-neutral-400" />
                <span>{ch.label}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                onChange={(e) =>
                  setLevels((prev) => ({
                    ...prev,
                    [ch.key]: Number(e.target.value),
                  }))
                }
                aria-label={`${ch.label} volume`}
                className={cn("flex-1 cursor-pointer", ch.color)}
              />
              <span className="w-8 text-right text-[11px] tabular-nums text-neutral-400">
                {playing ? `${val}%` : "Muted"}
              </span>
            </div>
          )
        })}
      </div>

      <div className="text-[10px] text-neutral-400">
        {playing ? "Spatial mix active · 48kHz stereo" : "Mix paused"}
      </div>
    </VelocityWidget>
  )
}
