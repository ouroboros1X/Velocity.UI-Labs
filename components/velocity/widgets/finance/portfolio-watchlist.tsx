"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const ASSETS = [
  { symbol: "BTC", name: "Bitcoin", price: "$94,210", change: "+3.18%", up: true, pts: [20, 28, 25, 36, 42, 52] },
  { symbol: "ETH", name: "Ethereum", price: "$3,480", change: "+2.04%", up: true, pts: [22, 24, 30, 34, 39, 46] },
  { symbol: "NVDA", name: "NVIDIA Corp", price: "$142.80", change: "+4.65%", up: true, pts: [18, 26, 33, 41, 49, 58] },
  { symbol: "AAPL", name: "Apple Inc", price: "$238.15", change: "-0.42%", up: false, pts: [48, 45, 47, 42, 40, 38] },
]

export interface PortfolioWatchlistProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PortfolioWatchlist({ surface = "obsidian", className }: PortfolioWatchlistProps) {
  const [mode, setMode] = React.useState<"price" | "pct">("price")

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Watchlist</h3>
          <p className="text-[11px] text-zinc-500">Multi-asset live portfolio</p>
        </div>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setMode("price")}
            className={cn("rounded-full px-2.5 py-0.5 font-medium", mode === "price" ? "bg-emerald-500 text-zinc-950 font-semibold" : "text-zinc-500")}
          >
            Price
          </button>
          <button
            type="button"
            onClick={() => setMode("pct")}
            className={cn("rounded-full px-2.5 py-0.5 font-medium", mode === "pct" ? "bg-emerald-500 text-zinc-950 font-semibold" : "text-zinc-500")}
          >
            % Change
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        {ASSETS.map((a) => {
          const path = a.pts.map((y, i) => `${i === 0 ? "M" : "L"} ${i * 16} ${64 - y}`).join(" ")
          return (
            <button
              key={a.symbol}
              type="button"
              onClick={() => setMode((m) => (m === "price" ? "pct" : "price"))}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3.5 py-3 text-left hover:border-black/15 dark:hover:border-white/15 transition"
            >
              <div className="w-24 min-w-0">
                <div className="font-mono text-xs font-bold">{a.symbol}</div>
                <div className="truncate text-[10px] text-zinc-500">{a.name}</div>
              </div>

              <svg viewBox="0 0 80 42" className="h-7 w-20 overflow-visible">
                <path d={path} fill="none" stroke={a.up ? "#10b981" : "#f43f5e"} strokeWidth="2" strokeLinecap="round" />
              </svg>

              <div className="w-24 text-right font-mono">
                <div className="text-xs font-bold">{mode === "price" ? a.price : a.change}</div>
                <div className={cn("text-[10px] font-semibold", a.up ? "text-emerald-500" : "text-rose-500")}>
                  {mode === "price" ? a.change : a.price}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
