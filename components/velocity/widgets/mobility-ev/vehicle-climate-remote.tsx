"use client"

import * as React from "react"
import { Fan, Snowflake, Flame, Armchair, Minus, Plus } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

export interface VehicleClimateRemoteProps {
  surface?: VelocityWidgetSurface
  className?: string
  initialTemp?: number
}

export function VehicleClimateRemote({
  surface = "obsidian",
  className,
  initialTemp = 21,
}: VehicleClimateRemoteProps) {
  const [temp, setTemp] = React.useState(initialTemp)
  const [defrost, setDefrost] = React.useState(false)
  const [seatHeat, setSeatHeat] = React.useState(true)
  const [fanActive, setFanActive] = React.useState(true)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Fan
            className={cn(
              "size-3.5 text-sky-400",
              fanActive && "animate-spin"
            )}
            style={fanActive ? { animationDuration: "3.5s" } : undefined}
          />
          <span className="text-[11px] font-medium text-neutral-400">Cabin</span>
        </div>
        <button
          type="button"
          onClick={() => setFanActive((f) => !f)}
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors",
            fanActive
              ? "bg-sky-500/20 text-sky-400"
              : "bg-black/[0.06] dark:bg-white/10 text-neutral-400"
          )}
        >
          {fanActive ? "ON" : "OFF"}
        </button>
      </div>

      <div className="flex items-center justify-between gap-2 my-auto">
        <VelocityWidgetAction
          aria-label="Decrease cabin temperature"
          className="size-7"
          onClick={() => setTemp((t) => Math.max(16, t - 1))}
        >
          <Minus className="size-3.5" />
        </VelocityWidgetAction>
        <div className="text-center tabular-nums">
          <div className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {temp}°C
          </div>
          <div className="text-[10px] text-neutral-400">Target</div>
        </div>
        <VelocityWidgetAction
          aria-label="Increase cabin temperature"
          className="size-7"
          onClick={() => setTemp((t) => Math.min(28, t + 1))}
        >
          <Plus className="size-3.5" />
        </VelocityWidgetAction>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => setDefrost((d) => !d)}
          className={cn(
            "flex items-center justify-center gap-1 rounded-lg border py-1.5 text-[10px] font-medium transition-colors",
            defrost
              ? "border-sky-500/40 bg-sky-500/15 text-sky-400"
              : "border-black/[0.07] dark:border-white/10 text-neutral-500 dark:text-neutral-300"
          )}
        >
          <Snowflake className="size-3" />
          Defrost
        </button>
        <button
          type="button"
          onClick={() => setSeatHeat((s) => !s)}
          className={cn(
            "flex items-center justify-center gap-1 rounded-lg border py-1.5 text-[10px] font-medium transition-colors",
            seatHeat
              ? "border-amber-500/40 bg-amber-500/15 text-amber-400"
              : "border-black/[0.07] dark:border-white/10 text-neutral-500 dark:text-neutral-300"
          )}
        >
          {seatHeat ? <Flame className="size-3" /> : <Armchair className="size-3" />}
          Seat
        </button>
      </div>
    </VelocityWidget>
  )
}
