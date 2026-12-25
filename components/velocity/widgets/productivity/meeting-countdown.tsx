"use client"

import * as React from "react"
import { Video, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, useCountdown, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface MeetingCountdownProps {
  surface?: VelocityWidgetSurface
  title?: string
  initialSeconds?: number
  className?: string
}

const ATTENDEES = ["VD", "AK", "SR", "ML"]

export function MeetingCountdown({
  surface = "obsidian",
  title = "Velocity Sprint Demo",
  initialSeconds = 14 * 60 + 22,
  className,
}: MeetingCountdownProps) {
  const timer = useCountdown(initialSeconds)
  const [joined, setJoined] = React.useState(false)

  React.useEffect(() => {
    timer.start()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const mins = Math.floor(timer.remaining / 60)
  const secs = timer.remaining % 60

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{title}</div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Velocity Meet · {joined ? "Connected with audio muted" : "4 teammates waiting"}
          </div>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
          Starts in {mins}m {String(secs).padStart(2, "0")}s
        </VelocityWidgetBadge>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <div className="flex -space-x-2">
          {ATTENDEES.map((initials, i) => (
            <span
              key={initials}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border-2 border-white dark:border-[#0B0B0D] text-[10px] font-bold text-white",
                i === 0 && "bg-emerald-600",
                i === 1 && "bg-sky-600",
                i === 2 && "bg-violet-600",
                i === 3 && "bg-amber-600",
              )}
            >
              {initials}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setJoined((j) => !j)}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition",
            joined
              ? "bg-zinc-900 text-white dark:bg-white/10 dark:text-emerald-400 border border-emerald-500/40"
              : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400",
          )}
        >
          {joined ? <Check className="h-3.5 w-3.5" /> : <Video className="h-3.5 w-3.5" />}
          {joined ? "In Room" : "Join Room"}
        </button>
      </div>
    </VelocityWidget>
  )
}
