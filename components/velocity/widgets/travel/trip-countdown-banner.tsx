"use client"

import * as React from "react"
import { MapPin } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, useLiveClock, type VelocityWidgetSurface } from "../_core"

export interface TripCountdownBannerProps {
  surface?: VelocityWidgetSurface
  destination?: string
  daysLeft?: number
  className?: string
}

export function TripCountdownBanner({
  surface = "obsidian",
  destination = "Tokyo, JP",
  daysLeft = 16,
  className,
}: TripCountdownBannerProps) {
  const tokyoClock = useLiveClock("Asia/Tokyo", false)
  const [packed, setPacked] = React.useState(8)
  const totalItems = 12
  const pct = Math.round((packed / totalItems) * 100)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <VelocityWidgetBadge className="text-rose-500 border-rose-500/30 bg-rose-500/10">
          <MapPin className="h-3 w-3" />
          {destination}
        </VelocityWidgetBadge>
        <span className="font-mono text-[11px] text-zinc-500">
          Local: {String(tokyoClock.hours).padStart(2, "0")}:{String(tokyoClock.minutes).padStart(2, "0")} {tokyoClock.ampm}
        </span>
      </div>

      <div className="my-auto flex items-baseline justify-between">
        <div>
          <div className="font-mono text-3xl font-bold tracking-tight">
            {daysLeft}d 06h
          </div>
          <div className="text-[10px] text-zinc-500">Until departure</div>
        </div>
        <button
          type="button"
          onClick={() => setPacked((p) => (p >= totalItems ? 6 : p + 1))}
          className="rounded-xl border border-black/[0.08] dark:border-white/[0.1] px-3 py-1.5 text-[11px] font-semibold hover:border-emerald-500/40"
        >
          +1 Pack ({packed}/{totalItems})
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-zinc-500">
          <span>Packing checklist</span>
          <span className="font-mono">{pct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div className="h-full rounded-full bg-emerald-500 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </VelocityWidget>
  )
}
