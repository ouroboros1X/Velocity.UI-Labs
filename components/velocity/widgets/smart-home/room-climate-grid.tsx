"use client"

import * as React from "react"
import { Fan, Snowflake } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const INITIAL_ROOMS = [
  { name: "Studio", temp: 22, humidity: 44, ac: true },
  { name: "Living", temp: 24, humidity: 48, ac: false },
  { name: "Bedroom", temp: 20, humidity: 42, ac: true },
  { name: "Office", temp: 21, humidity: 45, ac: true },
]

export interface RoomClimateGridProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function RoomClimateGrid({ surface = "obsidian", className }: RoomClimateGridProps) {
  const [rooms, setRooms] = React.useState(INITIAL_ROOMS)

  const toggle = (name: string) => {
    setRooms((prev) => prev.map((r) => (r.name === name ? { ...r, ac: !r.ac } : r)))
  }

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Room Climate</h3>
          <p className="text-[11px] text-zinc-500">{rooms.filter((r) => r.ac).length} zones actively cooling</p>
        </div>
        <span className="font-mono text-xs text-emerald-500 font-semibold">Auto Balance</span>
      </div>

      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3">
        {rooms.map((r) => (
          <button
            key={r.name}
            type="button"
            onClick={() => toggle(r.name)}
            className={cn(
              "flex flex-col justify-between rounded-2xl border p-4 text-left transition",
              r.ac
                ? "border-sky-500/40 bg-sky-500/10"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{r.name}</span>
              {r.ac ? <Snowflake className="h-4 w-4 text-sky-400" /> : <Fan className="h-4 w-4 text-zinc-400" />}
            </div>

            <div className="my-auto">
              <div className="font-mono text-3xl font-bold tracking-tight">{r.temp}°C</div>
              <div className="text-[10px] text-zinc-500">Humidity {r.humidity}%</div>
            </div>

            <div className="font-mono text-[10px] font-semibold">
              {r.ac ? <span className="text-sky-400">AC ON</span> : <span className="text-zinc-500">Fan Standby</span>}
            </div>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
