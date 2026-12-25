"use client"

import * as React from "react"
import { FileCheck2 } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface InvoiceSummaryTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function InvoiceSummaryTile({ surface = "obsidian", className }: InvoiceSummaryTileProps) {
  const [view, setView] = React.useState<"paid" | "pending">("paid")
  const paid = { amount: "$18,450", count: 14, color: "text-emerald-500", dot: "bg-emerald-500" }
  const pending = { amount: "$3,290", count: 3, color: "text-amber-500", dot: "bg-amber-500" }
  const active = view === "paid" ? paid : pending

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
          <FileCheck2 className="h-3.5 w-3.5 text-zinc-400" />
          Invoices
        </span>
        <span className={cn("inline-flex items-center gap-1 text-[10px] font-semibold", active.color)}>
          <span className={cn("h-1.5 w-1.5 rounded-full", active.dot)} />
          {view === "paid" ? "Paid" : "Pending"}
        </span>
      </div>

      <div className="my-auto">
        <div className="font-mono text-2xl font-bold tracking-tight">{active.amount}</div>
        <div className="mt-1 text-[10px] text-zinc-500">{active.count} invoices this cycle</div>
      </div>

      <div className="grid grid-cols-2 gap-1">
        {(["paid", "pending"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setView(k)}
            className={cn(
              "rounded-lg py-1 text-[10px] font-semibold capitalize transition",
              view === k ? "bg-zinc-900 text-white dark:bg-white/15 dark:text-white" : "text-zinc-500",
            )}
          >
            {k}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
