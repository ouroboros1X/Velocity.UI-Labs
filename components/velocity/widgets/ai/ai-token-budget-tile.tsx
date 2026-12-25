"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const MODELS = [
  { name: "Vel-4", used: 68, cap: "128k" },
  { name: "Flash", used: 34, cap: "256k" },
  { name: "Reason", used: 82, cap: "64k" },
]

export interface AiTokenBudgetTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AiTokenBudgetTile({ surface = "obsidian", className }: AiTokenBudgetTileProps) {
  const [idx, setIdx] = React.useState(0)
  const m = MODELS[idx]
  const radius = 32
  const circ = 2 * Math.PI * radius
  const offset = circ * (1 - m.used / 100)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Sparkles className="h-3 w-3 text-violet-400" />
          Token Cap
        </span>
        <span className="font-mono text-zinc-500">{m.cap} ctx</span>
      </div>

      <div className="relative mx-auto my-auto flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6.5" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="#a855f7"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute text-center">
          <div className="font-mono text-lg font-bold">{m.used}%</div>
          <div className="text-[9px] text-zinc-500">used</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {MODELS.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-lg py-1 font-mono text-[9px] font-semibold transition",
              idx === i ? "bg-violet-500 text-white" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
