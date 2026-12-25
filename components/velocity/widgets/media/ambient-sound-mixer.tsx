"use client"

import * as React from "react"
import { CloudRain, Waves, Coffee, Trees, VolumeX } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const INITIAL_CHANNELS = [
  { id: "rain", label: "Soft Rain", value: 72, color: "accent-sky-500", Icon: CloudRain },
  { id: "noise", label: "Pink Noise", value: 45, color: "accent-violet-500", Icon: Waves },
  { id: "cafe", label: "Quiet Cafe", value: 28, color: "accent-amber-500", Icon: Coffee },
  { id: "forest", label: "Night Woods", value: 60, color: "accent-emerald-500", Icon: Trees },
]

export interface AmbientSoundMixerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AmbientSoundMixer({ surface = "obsidian", className }: AmbientSoundMixerProps) {
  const [levels, setLevels] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(INITIAL_CHANNELS.map((c) => [c.id, c.value])),
  )
  const [muted, setMuted] = React.useState(false)

  return (
    <VelocityWidget size="lg" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Ambient Soundscape</h3>
          <p className="text-[11px] text-zinc-500">Blend layered focus environments</p>
        </div>
        <VelocityWidgetAction
          aria-label={muted ? "Unmute mixer" : "Mute mixer"}
          onClick={() => setMuted((m) => !m)}
          className="h-8 gap-1.5 px-3 text-[11px] font-medium"
        >
          <VolumeX className="h-3.5 w-3.5" />
          {muted ? "Muted" : "Mute All"}
        </VelocityWidgetAction>
      </div>

      <div className="my-auto space-y-3">
        {INITIAL_CHANNELS.map(({ id, label, color, Icon }) => {
          const val = muted ? 0 : levels[id]
          return (
            <div
              key={id}
              className="rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] p-3.5"
            >
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Icon className="h-4 w-4 text-zinc-500" />
                  {label}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">{val}%</span>
              </div>
              <input
                type="range"
                aria-label={`${label} volume`}
                min={0}
                max={100}
                value={val}
                onChange={(e) => {
                  setMuted(false)
                  setLevels((prev) => ({ ...prev, [id]: Number(e.target.value) }))
                }}
                className={`h-1.5 w-full cursor-pointer ${color}`}
              />
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>Active mix: {Object.values(levels).filter((v) => v > 0).length} channels</span>
        <button
          type="button"
          onClick={() => {
            setMuted(false)
            setLevels(Object.fromEntries(INITIAL_CHANNELS.map((c) => [c.id, c.value])))
          }}
          className="font-medium text-emerald-500 hover:underline"
        >
          Reset Mix
        </button>
      </div>
    </VelocityWidget>
  )
}
