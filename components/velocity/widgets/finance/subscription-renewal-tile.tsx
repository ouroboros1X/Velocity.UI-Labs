"use client"

import * as React from "react"
import { CreditCard } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface SubscriptionRenewalTileProps {
  surface?: VelocityWidgetSurface
  plan?: string
  amount?: string
  daysUntil?: number
  className?: string
}

export function SubscriptionRenewalTile({
  surface = "obsidian",
  plan = "Velocity Pro",
  amount = "$24.00",
  daysUntil = 9,
  className,
}: SubscriptionRenewalTileProps) {
  const [autoRenew, setAutoRenew] = React.useState(true)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
          <CreditCard className="h-3.5 w-3.5" />
        </span>
        <span className="font-mono text-[10px] text-zinc-500">in {daysUntil}d</span>
      </div>

      <div className="my-auto">
        <div className="text-xs font-semibold">{plan}</div>
        <div className="mt-1 font-mono text-2xl font-bold tracking-tight">
          {amount}
          <span className="text-xs font-normal text-zinc-500">/mo</span>
        </div>
        <div className="mt-1 text-[10px] text-zinc-500">Visa •••• 4242</div>
      </div>

      <button
        type="button"
        onClick={() => setAutoRenew((r) => !r)}
        className="flex w-full items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.08] px-2.5 py-1.5 text-[10px] font-medium"
      >
        <span>Auto-renew</span>
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold",
            autoRenew ? "bg-emerald-500/20 text-emerald-500" : "bg-zinc-200 dark:bg-white/10 text-zinc-500",
          )}
        >
          {autoRenew ? "ON" : "PAUSED"}
        </span>
      </button>
    </VelocityWidget>
  )
}
