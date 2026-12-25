"use client"

import * as React from "react"
import { Smile, Sparkles } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const MOODS = [
  { id: "energized", label: "Energized", emoji: "⚡", badgeClass: "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" },
  { id: "calm", label: "Calm", emoji: "🌿", badgeClass: "text-sky-400 border-sky-500/25 bg-sky-500/10" },
  { id: "focused", label: "Focused", emoji: "🎯", badgeClass: "text-violet-400 border-violet-500/25 bg-violet-500/10" },
  { id: "tired", label: "Tired", emoji: "🌙", badgeClass: "text-amber-400 border-amber-500/25 bg-amber-500/10" },
]

export interface MoodJournalCheckinProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function MoodJournalCheckin({
  surface = "obsidian",
  className,
}: MoodJournalCheckinProps) {
  const [selected, setSelected] = React.useState("focused")
  const [streak, setStreak] = React.useState(12)
  const active = MOODS.find((m) => m.id === selected) ?? MOODS[0]

  const choose = (id: string) => {
    if (id !== selected) {
      setSelected(id)
    }
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Smile className="size-3.5 text-violet-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Check-in
          </span>
        </div>
        <VelocityWidgetBadge className={active.badgeClass}>
          {active.label}
        </VelocityWidgetBadge>
      </div>

      <div className="grid grid-cols-2 gap-1.5 my-auto">
        {MOODS.map((m) => {
          const isCurrent = m.id === selected
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => choose(m.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-2 py-2 text-left text-[11px] font-medium transition-colors",
                isCurrent
                  ? "border-violet-500/40 bg-violet-500/15 text-neutral-900 dark:text-white"
                  : "border-black/[0.06] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] text-neutral-500 dark:text-neutral-300 hover:bg-black/[0.05] dark:hover:bg-white/[0.06]"
              )}
            >
              <span>{m.emoji}</span>
              <span className="truncate">{m.label}</span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={() => setStreak((s) => s + 1)}
        className="flex items-center justify-between text-[10px] text-neutral-400 hover:text-neutral-200 tabular-nums"
      >
        <span className="inline-flex items-center gap-1">
          <Sparkles className="size-3 text-amber-400" />
          {streak}-day log streak
        </span>
        <span className="text-violet-400">+ Log</span>
      </button>
    </VelocityWidget>
  )
}
