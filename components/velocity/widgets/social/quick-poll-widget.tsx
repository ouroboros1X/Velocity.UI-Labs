"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const OPTIONS = [
  { id: "obsidian", label: "Obsidian Matte", baseVotes: 64 },
  { id: "glass", label: "Frosted Glass", baseVotes: 48 },
  { id: "elevated", label: "Elevated Surface", baseVotes: 32 },
]

export interface QuickPollWidgetProps {
  surface?: VelocityWidgetSurface
  question?: string
  className?: string
}

export function QuickPollWidget({
  surface = "obsidian",
  question = "Preferred default widget surface?",
  className,
}: QuickPollWidgetProps) {
  const [voted, setVoted] = React.useState<string | null>("obsidian")
  const totalVotes = OPTIONS.reduce((s, o) => s + o.baseVotes, 0) + (voted ? 1 : 0)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="truncate text-xs font-bold">{question}</span>
        <span className="font-mono text-[10px] text-zinc-500">{totalVotes} votes</span>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {OPTIONS.map((opt) => {
          const votes = opt.baseVotes + (voted === opt.id ? 1 : 0)
          const pct = Math.round((votes / totalVotes) * 100)
          const active = voted === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setVoted(opt.id)}
              className={cn(
                "relative flex w-full items-center justify-between overflow-hidden rounded-xl border px-3 py-1.5 text-left text-xs transition",
                active ? "border-emerald-500/50 font-semibold" : "border-black/[0.06] dark:border-white/[0.07]",
              )}
            >
              <div
                className={cn("absolute inset-y-0 left-0 transition-all duration-300", active ? "bg-emerald-500/20" : "bg-zinc-500/10")}
                style={{ width: `${pct}%` }}
              />
              <span className="relative z-10">{opt.label}</span>
              <span className="relative z-10 font-mono text-[11px] font-bold">{pct}%</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
