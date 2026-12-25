"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, useLiveClock, useCountdown, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface UpNextCardProps {
  surface?: VelocityWidgetSurface
  eventTitle?: string
  location?: string
  startsInSeconds?: number
  className?: string
}

export function UpNextCard({
  surface = "obsidian",
  eventTitle = "Velocity Design Sync",
  location = "Room 4B · Meet",
  startsInSeconds = 840,
  className,
}: UpNextCardProps) {
  const clock = useLiveClock()
  const countdown = useCountdown(startsInSeconds)
  const [ack, setAck] = React.useState(false)

  React.useEffect(() => {
    countdown.start()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const mins = Math.ceil(countdown.remaining / 60)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-rose-500">{clock.weekdayLong}</div>
          <div className="text-3xl font-bold leading-tight tracking-tight">{clock.dayNumber}</div>
        </div>
        <VelocityWidgetBadge className="text-emerald-600 dark:text-emerald-400">
          in {mins}m
        </VelocityWidgetBadge>
      </div>

      <div className="space-y-1.5">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Up Next</div>
        <button
          type="button"
          onClick={() => setAck((v) => !v)}
          className={cn(
            "w-full rounded-xl border p-2.5 text-left transition flex items-start gap-2",
            ack
              ? "border-emerald-500/40 bg-emerald-500/10"
              : "border-black/[0.06] dark:border-white/[0.08] bg-zinc-100/70 dark:bg-white/[0.04] hover:border-emerald-500/30",
          )}
        >
          <span className="mt-0.5 h-7 w-1 shrink-0 rounded-full bg-sky-500" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold">{eventTitle}</div>
            <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">{ack ? "RSVP Confirmed" : location}</div>
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
        </button>
      </div>
    </VelocityWidget>
  )
}
