"use client"

import * as React from "react"
import { Sun, Moon } from "lucide-react"
import { VelocityWidget, useLiveClock, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface WorldClockCity {
  city: string
  timezone: string
  offset: string
}

const CITIES: WorldClockCity[] = [
  { city: "Nagpur", timezone: "Asia/Kolkata", offset: "UTC+5:30" },
  { city: "London", timezone: "Europe/London", offset: "UTC+0" },
  { city: "New York", timezone: "America/New_York", offset: "UTC-5" },
  { city: "Tokyo", timezone: "Asia/Tokyo", offset: "UTC+9" },
]

function CityRow({ city, timezone, offset, use24h }: WorldClockCity & { use24h: boolean }) {
  const snap = useLiveClock(timezone, false)
  const isDay = snap.hours24 >= 6 && snap.hours24 < 19

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] p-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold truncate">{city}</span>
        {isDay ? (
          <Sun className="h-3 w-3 text-amber-500 shrink-0" />
        ) : (
          <Moon className="h-3 w-3 text-indigo-400 shrink-0" />
        )}
      </div>
      <div className="my-1.5 font-mono text-sm font-bold tracking-tight">
        {use24h
          ? `${String(snap.hours24).padStart(2, "0")}:${String(snap.minutes).padStart(2, "0")}`
          : `${String(snap.hours).padStart(2, "0")}:${String(snap.minutes).padStart(2, "0")}`}
        {!use24h && <span className="ml-0.5 text-[9px] font-normal text-zinc-400">{snap.ampm}</span>}
      </div>
      <div className="text-[9px] font-mono text-zinc-500">{offset}</div>
    </div>
  )
}

export interface WorldClockStripProps {
  surface?: VelocityWidgetSurface
  cities?: WorldClockCity[]
  className?: string
}

export function WorldClockStrip({ surface = "obsidian", cities = CITIES, className }: WorldClockStripProps) {
  const [use24h, setUse24h] = React.useState(false)

  return (
    <VelocityWidget size="md" surface={surface} className={cn("gap-3", className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold">World Clocks</span>
        <button
          type="button"
          onClick={() => setUse24h((v) => !v)}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 text-[10px] font-medium hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition"
        >
          {use24h ? "24H" : "12H"}
        </button>
      </div>

      <div className="grid flex-1 grid-cols-4 gap-2">
        {cities.slice(0, 4).map((c) => (
          <CityRow key={c.city} {...c} use24h={use24h} />
        ))}
      </div>
    </VelocityWidget>
  )
}
