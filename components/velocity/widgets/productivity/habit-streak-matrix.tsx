"use client"

import * as React from "react"
import { Flame, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PRESET_DAYS = [
  1, 2, 3, 2, 3, 1, 0,
  2, 3, 3, 2, 1, 2, 1,
  3, 2, 3, 3, 2, 3, 2,
  1, 2, 3, 2, 3, 3, 2,
  3, 3, 2, 3, 3, 3, 0,
]

export interface HabitStreakMatrixProps {
  surface?: VelocityWidgetSurface
  habitName?: string
  className?: string
}

export function HabitStreakMatrix({
  surface = "obsidian",
  habitName = "Ship Deep Work",
  className,
}: HabitStreakMatrixProps) {
  const [days, setDays] = React.useState<number[]>(PRESET_DAYS)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const checkedToday = days[days.length - 1] > 0

  const streak = 14 + (checkedToday ? 1 : 0)

  const toggleToday = () => {
    setDays((prev) => {
      const next = [...prev]
      next[next.length - 1] = next[next.length - 1] > 0 ? 0 : 3
      return next
    })
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-xs font-semibold">{habitName}</div>
          <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
            {hovered !== null ? `Day ${hovered + 1}: ${days[hovered] || 0} sessions` : "35-day consistency"}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <VelocityWidgetBadge className="border-amber-500/30 bg-amber-500/10 text-amber-500">
            <Flame className="h-3 w-3 fill-current" />
            {streak}d streak
          </VelocityWidgetBadge>
          <VelocityWidgetAction
            onClick={toggleToday}
            className={cn(
              "h-7 gap-1 px-2.5 text-[10px] font-semibold",
              checkedToday && "border-emerald-500/50 bg-emerald-500/15 text-emerald-500",
            )}
          >
            <Check className="h-3 w-3" />
            {checkedToday ? "Checked" : "Check in"}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 py-1">
        {days.map((level, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Day ${idx + 1} activity level ${level}`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            onClick={() =>
              setDays((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 4 : v)))
            }
            className={cn(
              "h-4 rounded-[4px] border border-black/[0.04] dark:border-white/[0.05] transition",
              level === 0 && "bg-zinc-200/70 dark:bg-white/[0.05]",
              level === 1 && "bg-emerald-500/30",
              level === 2 && "bg-emerald-500/65",
              level >= 3 && "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.45)]",
            )}
          />
        ))}
      </div>
    </VelocityWidget>
  )
}
