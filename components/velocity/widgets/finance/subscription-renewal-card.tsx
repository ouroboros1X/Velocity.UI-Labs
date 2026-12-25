"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const RENEWALS = [
  { name: "Velocity Cloud Pro", days: 3, cost: 24, seat: "Team (5)" },
  { name: "Figma Organization", days: 9, cost: 45, seat: "Design (3)" },
  { name: "Linear Workspace", days: 14, cost: 16, seat: "Core (8)" },
]

export interface SubscriptionRenewalCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SubscriptionRenewalCard({ surface = "obsidian", className }: SubscriptionRenewalCardProps) {
  const [selected, setSelected] = React.useState(0)
  const monthlyTotal = RENEWALS.reduce((s, r) => s + r.cost, 0)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Upcoming Renewals</span>
        <VelocityWidgetBadge className="font-mono font-bold text-emerald-500">
          ${monthlyTotal}/mo total
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {RENEWALS.map((r, idx) => (
          <button
            key={r.name}
            type="button"
            onClick={() => setSelected(idx)}
            className={cn(
              "flex w-full items-center justify-between rounded-xl border px-3 py-1.5 text-left text-xs transition",
              selected === idx
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
            )}
          >
            <div className="min-w-0">
              <div className="truncate font-semibold">{r.name}</div>
              <div className="text-[10px] text-zinc-500">{r.seat}</div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0 font-mono">
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-500">
                {r.days}d
              </span>
              <span className="font-bold">${r.cost}</span>
            </div>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
