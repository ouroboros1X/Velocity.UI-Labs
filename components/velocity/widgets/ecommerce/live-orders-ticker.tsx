"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const ORDERS = [
  { id: 4921, amount: "$89.00", city: "Mumbai", item: "Velocity Keycap Set" },
  { id: 4920, amount: "$149.00", city: "Bengaluru", item: "Velocity Studio Pro" },
  { id: 4919, amount: "$54.00", city: "London", item: "Desk Mat Obsidian" },
]

export interface LiveOrdersTickerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function LiveOrdersTicker({ surface = "obsidian", className }: LiveOrdersTickerProps) {
  const [idx, setIdx] = React.useState(0)

  React.useEffect(() => {
    const id = window.setInterval(() => setIdx((i) => (i + 1) % ORDERS.length), 2800)
    return () => window.clearInterval(id)
  }, [])

  const order = ORDERS[idx]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          Live Orders
        </span>
        <VelocityWidgetBadge className="text-emerald-500 font-mono">$12,480 today</VelocityWidgetBadge>
      </div>

      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % ORDERS.length)}
        className="my-auto flex items-center justify-between rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] px-4 py-3 text-left transition hover:border-emerald-500/40"
      >
        <div className="min-w-0">
          <div className="font-mono text-xs font-bold">
            New order #{order.id} — <span className="text-emerald-500">{order.amount}</span> · {order.city}
          </div>
          <div className="mt-0.5 text-[10px] text-zinc-500">{order.item}</div>
        </div>
        <span className="font-mono text-[10px] text-zinc-400">Just now</span>
      </button>

      <div className="flex justify-between font-mono text-[10px] text-zinc-500">
        <span>142 orders today</span>
        <span>Avg $87.80</span>
      </div>
    </VelocityWidget>
  )
}
