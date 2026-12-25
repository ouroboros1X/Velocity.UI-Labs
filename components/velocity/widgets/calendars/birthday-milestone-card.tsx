"use client"

import * as React from "react"
import { Cake, PartyPopper } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface BirthdayMilestoneCardProps {
  surface?: VelocityWidgetSurface
  person?: string
  dateLabel?: string
  daysLeft?: number
  milestoneAge?: number
  className?: string
}

export function BirthdayMilestoneCard({
  surface = "obsidian",
  person = "Velocity Studio",
  dateLabel = "May 14",
  daysLeft = 19,
  milestoneAge = 3,
  className,
}: BirthdayMilestoneCardProps) {
  const [celebrated, setCelebrated] = React.useState(false)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="flex h-8 w-8 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
          <Cake className="h-4 w-4" />
        </span>
        <VelocityWidgetBadge className="border-rose-500/30 bg-rose-500/10 text-rose-500">
          {dateLabel}
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto">
        <div className="text-[10px] uppercase tracking-wider text-zinc-500">Upcoming Milestone</div>
        <div className="mt-0.5 truncate text-sm font-bold">{person}</div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="font-mono text-3xl font-bold">{daysLeft}</span>
          <span className="text-xs text-zinc-500">days left · Yr {milestoneAge}</span>
        </div>
      </div>

      <VelocityWidgetAction
        onClick={() => setCelebrated((c) => !c)}
        className="w-full gap-1.5 py-1.5 text-[11px] font-medium"
      >
        <PartyPopper className="h-3.5 w-3.5 text-amber-500" />
        {celebrated ? "Reminder Queued!" : "Queue Wish"}
      </VelocityWidgetAction>
    </VelocityWidget>
  )
}
