"use client"

import * as React from "react"
import { Sparkles, Clapperboard, BedDouble, DoorClosed } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SCENES = [
  { name: "Focus", watts: 142, Icon: Sparkles },
  { name: "Cinema", watts: 86, Icon: Clapperboard },
  { name: "Sleep", watts: 14, Icon: BedDouble },
  { name: "Away", watts: 4, Icon: DoorClosed },
]

export interface SmartPlugScenesProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SmartPlugScenes({ surface = "obsidian", className }: SmartPlugScenesProps) {
  const [active, setActive] = React.useState(0)
  const scene = SCENES[active]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Scenes</span>
        <span className="font-mono text-emerald-500 font-bold">{scene.watts}W</span>
      </div>

      <div className="my-auto grid grid-cols-2 grid-rows-2 gap-2">
        {SCENES.map(({ name, Icon }, idx) => (
          <button
            key={name}
            type="button"
            onClick={() => setActive(idx)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-2xl border py-2.5 text-[11px] font-semibold transition",
              active === idx
                ? "border-emerald-500 bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] text-zinc-500",
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{name}</span>
          </button>
        ))}
      </div>

      <div className="text-center text-[10px] text-zinc-500">{scene.name} active</div>
    </VelocityWidget>
  )
}
