"use client"

import * as React from "react"
import { Car, Train, Footprints } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const MODES = [
  { id: "Drive", eta: 18, status: "Light Traffic", Icon: Car },
  { id: "Transit", eta: 29, status: "Metro On Time", Icon: Train },
  { id: "Walk", eta: 46, status: "Scenic Route", Icon: Footprints },
] as const

export interface CommuteEtaCardProps {
  surface?: VelocityWidgetSurface
  destination?: string
  className?: string
}

export function CommuteEtaCard({
  surface = "obsidian",
  destination = "Velocity HQ",
  className,
}: CommuteEtaCardProps) {
  const [idx, setIdx] = React.useState(0)
  const m = MODES[idx]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold truncate">{destination}</span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-500">
          {m.status}
        </span>
      </div>

      <div className="my-auto">
        <div className="font-mono text-3xl font-bold tracking-tight">
          {m.eta} <span className="text-sm font-normal text-zinc-500">min</span>
        </div>
        <div className="text-[10px] text-zinc-500">Estimated arrival</div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {MODES.map(({ id, Icon }, i) => (
          <button
            key={id}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "flex items-center justify-center gap-1 rounded-lg py-1 text-[9px] font-semibold transition",
              idx === i ? "bg-emerald-500 text-zinc-950" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            <Icon className="h-3 w-3" />
            {id}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
