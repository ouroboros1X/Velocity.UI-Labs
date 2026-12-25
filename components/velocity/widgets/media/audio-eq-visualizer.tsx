"use client"

import * as React from "react"
import { Volume2 } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PRESETS: Record<string, number[]> = {
  Acoustic: [55, 72, 68, 60, 78],
  Bass: [92, 84, 52, 46, 58],
  Vocal: [38, 64, 88, 82, 54],
}

export interface AudioEqVisualizerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AudioEqVisualizer({ surface = "obsidian", className }: AudioEqVisualizerProps) {
  const [preset, setPreset] = React.useState<keyof typeof PRESETS>("Acoustic")
  const [bands, setBands] = React.useState<number[]>(PRESETS.Acoustic)

  const pickPreset = (p: keyof typeof PRESETS) => {
    setPreset(p)
    setBands(PRESETS[p])
  }

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Volume2 className="h-3 w-3 text-emerald-500" />
          Studio EQ
        </span>
        <span className="font-mono text-zinc-500">{preset}</span>
      </div>

      <div className="my-auto grid h-24 grid-cols-5 items-end gap-2 px-1">
        {bands.map((val, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Band ${idx + 1} gain ${val}%`}
            onClick={() =>
              setBands((prev) => prev.map((v, i) => (i === idx ? ((v + 18) % 85) + 15 : v)))
            }
            className="flex h-full flex-col justify-end rounded-full bg-zinc-200/70 dark:bg-white/[0.06] p-0.5 cursor-pointer"
          >
            <div
              className="w-full rounded-full bg-gradient-to-t from-emerald-500 to-sky-400 transition-all duration-300"
              style={{ height: `${val}%` }}
            />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-1">
        {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => pickPreset(name)}
            className={cn(
              "rounded-lg py-1 text-[9px] font-semibold transition",
              preset === name
                ? "bg-emerald-500 text-zinc-950"
                : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {name}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
