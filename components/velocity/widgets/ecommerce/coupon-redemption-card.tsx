"use client"

import * as React from "react"
import { Ticket } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const INITIAL_CODES = [
  { code: "LAUNCH20", uses: 412, revenue: "$8,240", active: true },
  { code: "PRO50", uses: 118, revenue: "$5,900", active: true },
  { code: "VIP10", uses: 84, revenue: "$1,680", active: false },
]

export interface CouponRedemptionCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CouponRedemptionCard({ surface = "obsidian", className }: CouponRedemptionCardProps) {
  const [codes, setCodes] = React.useState(INITIAL_CODES)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Ticket className="h-3.5 w-3.5 text-emerald-500" />
          Promo Codes
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          {codes.filter((c) => c.active).length} active
        </span>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {codes.map((c) => (
          <div
            key={c.code}
            className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-bold">{c.code}</span>
              <span className="font-mono text-[10px] text-zinc-500">{c.uses} uses</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-semibold text-emerald-500">{c.revenue}</span>
              <button
                type="button"
                onClick={() =>
                  setCodes((prev) => prev.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)))
                }
                className={cn(
                  "rounded-full px-2 py-0.5 text-[9px] font-bold transition",
                  c.active ? "bg-emerald-500/20 text-emerald-500" : "bg-zinc-200 dark:bg-white/10 text-zinc-500",
                )}
              >
                {c.active ? "Active" : "Paused"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
