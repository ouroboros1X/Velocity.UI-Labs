"use client"

import * as React from "react"
import { Wallet } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PRESETS = [10, 50, 100, 500] as const

export interface CurrencyTravelWalletProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CurrencyTravelWallet({ surface = "obsidian", className }: CurrencyTravelWalletProps) {
  const [inr, setInr] = React.useState(1000)
  const usd = (inr * 0.01185).toFixed(2)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
          <Wallet className="h-3.5 w-3.5" />
          Travel FX
        </span>
        <span className="font-mono text-zinc-500">INR → USD</span>
      </div>

      <div className="my-auto">
        <div className="font-mono text-xs text-zinc-500">₹{inr.toLocaleString()} =</div>
        <div className="mt-1 font-mono text-3xl font-bold tracking-tight text-emerald-500">${usd}</div>
      </div>

      <div className="grid grid-cols-4 gap-1">
        {PRESETS.map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => setInr(amt)}
            className={cn(
              "rounded-lg py-1 font-mono text-[9px] font-semibold transition",
              inr === amt ? "bg-emerald-500 text-zinc-950" : "border border-black/[0.06] dark:border-white/[0.08] text-zinc-500",
            )}
          >
            {amt}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
