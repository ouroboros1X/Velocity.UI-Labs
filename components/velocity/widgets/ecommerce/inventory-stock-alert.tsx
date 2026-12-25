"use client"

import * as React from "react"
import { AlertTriangle, RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface InventoryStockAlertProps {
  surface?: VelocityWidgetSurface
  sku?: string
  className?: string
}

export function InventoryStockAlert({
  surface = "obsidian",
  sku = "Velocity Mechanical Keycap",
  className,
}: InventoryStockAlertProps) {
  const [stock, setStock] = React.useState(4)
  const low = stock <= 10

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className={cn("inline-flex items-center gap-1 font-semibold", low ? "text-amber-500" : "text-emerald-500")}>
          <AlertTriangle className="h-3 w-3" />
          {low ? "Low Stock" : "In Stock"}
        </span>
        <span className="font-mono font-bold">{stock} left</span>
      </div>

      <div className="my-auto space-y-2">
        <div className="line-clamp-2 text-xs font-bold leading-snug">{sku}</div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div
            className={cn("h-full rounded-full transition-all duration-300", low ? "bg-amber-500" : "bg-emerald-500")}
            style={{ width: `${Math.min(100, (stock / 40) * 100)}%` }}
          />
        </div>
        <div className="text-[9px] text-zinc-500">Reorder threshold: 10 units</div>
      </div>

      <VelocityWidgetAction
        onClick={() => setStock((s) => (s <= 10 ? 36 : 4))}
        className="w-full gap-1.5 py-1.5 text-[10px] font-semibold"
      >
        <RotateCw className="h-3 w-3" />
        {low ? "Restock +32" : "Simulate Low"}
      </VelocityWidgetAction>
    </VelocityWidget>
  )
}
