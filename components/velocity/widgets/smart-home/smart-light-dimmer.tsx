"use client"

import * as React from "react"
import { Lightbulb, Power } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TONES = [
  { name: "Warm", hex: "#fbbf24" },
  { name: "Neutral", hex: "#fde68a" },
  { name: "Cool", hex: "#bae6fd" },
  { name: "Studio", hex: "#e0e7ff" },
]

export interface SmartLightDimmerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SmartLightDimmer({ surface = "obsidian", className }: SmartLightDimmerProps) {
  const [on, setOn] = React.useState(true)
  const [level, setLevel] = React.useState(78)
  const [toneIdx, setToneIdx] = React.useState(0)
  const tone = TONES[toneIdx]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Lightbulb className="h-3.5 w-3.5" style={{ color: on ? tone.hex : undefined }} />
          Desk Lamp
        </span>
        <VelocityWidgetAction
          aria-label="Toggle light"
          onClick={() => setOn((v) => !v)}
          className={cn("h-6 w-6", on && "border-amber-400/50 bg-amber-400/20 text-amber-400")}
        >
          <Power className="h-3 w-3" />
        </VelocityWidgetAction>
      </div>

      <div className="my-auto flex items-center justify-center gap-4">
        <div
          role="slider"
          aria-label="Brightness slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={on ? level : 0}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const pct = Math.max(5, Math.min(100, Math.round(((rect.bottom - e.clientY) / rect.height) * 100)))
            setOn(true)
            setLevel(pct)
          }}
          className="relative flex h-24 w-11 cursor-pointer items-end overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-200/70 dark:bg-white/[0.05] p-1"
        >
          <div
            className="w-full rounded-xl transition-all duration-150"
            style={{
              height: `${on ? level : 0}%`,
              background: tone.hex,
              opacity: on ? 0.85 : 0.2,
            }}
          />
        </div>

        <div className="space-y-1.5">
          <div className="font-mono text-2xl font-bold">{on ? `${level}%` : "OFF"}</div>
          <div className="text-[10px] text-zinc-500">{tone.name}</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {TONES.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            aria-label={t.name}
            onClick={() => { setToneIdx(idx); setOn(true) }}
            className={cn(
              "h-5 w-5 rounded-full border-2 transition",
              toneIdx === idx ? "border-emerald-500 scale-110" : "border-transparent",
            )}
            style={{ background: t.hex }}
          />
        ))}
      </div>
    </VelocityWidget>
  )
}
