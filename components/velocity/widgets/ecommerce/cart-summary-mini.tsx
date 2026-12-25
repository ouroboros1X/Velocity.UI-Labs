"use client"

import * as React from "react"
import { ShoppingBag, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface CartSummaryMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CartSummaryMini({ surface = "obsidian", className }: CartSummaryMiniProps) {
  const [checkedOut, setCheckedOut] = React.useState(false)
  const items = 3
  const subtotal = 248.0
  const freeGoal = 250

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold">
          <ShoppingBag className="h-3.5 w-3.5 text-emerald-500" />
          Bag
        </span>
        <VelocityWidgetBadge className="font-mono">{items} items</VelocityWidgetBadge>
      </div>

      <div className="my-auto">
        <div className="font-mono text-2xl font-bold tracking-tight">${subtotal.toFixed(2)}</div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(100, (subtotal / freeGoal) * 100)}%` }} />
        </div>
        <div className="mt-1 text-[9px] text-zinc-500">$2 away from free shipping</div>
      </div>

      <button
        type="button"
        onClick={() => setCheckedOut((c) => !c)}
        className={cn(
          "flex w-full items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-semibold transition",
          checkedOut ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-500" : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400",
        )}
      >
        {checkedOut && <Check className="h-3 w-3" />}
        {checkedOut ? "Processing..." : "Checkout"}
      </button>
    </VelocityWidget>
  )
}
