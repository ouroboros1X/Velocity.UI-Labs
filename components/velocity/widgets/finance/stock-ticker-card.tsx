"use client"

import * as React from "react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TICKERS = [
  { symbol: "VLOC", name: "Velocity Inc", price: "$184.62", delta: "+2.84%", up: true, pts: [28, 34, 31, 42, 48, 56, 65] },
  { symbol: "EDGE", name: "Edge Compute", price: "$92.18", delta: "-0.74%", up: false, pts: [60, 56, 59, 52, 48, 46, 42] },
]

export interface StockTickerCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function StockTickerCard({ surface = "obsidian", className }: StockTickerCardProps) {
  const [idx, setIdx] = React.useState(0)
  const t = TICKERS[idx]
  const color = t.up ? "#10b981" : "#f43f5e"
  const path = t.pts.map((y, i) => `${i === 0 ? "M" : "L"} ${i * 28} ${70 - y}`).join(" ")

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-start justify-between">
        <button type="button" onClick={() => setIdx((i) => (i + 1) % TICKERS.length)} className="text-left">
          <div className="font-mono text-xs font-bold">{t.symbol}</div>
          <div className="text-[10px] text-zinc-500">{t.name}</div>
        </button>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold",
            t.up ? "bg-emerald-500/15 text-emerald-500" : "bg-rose-500/15 text-rose-500",
          )}
        >
          {t.up ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
          {t.delta}
        </span>
      </div>

      <div className="my-auto">
        <div className="font-mono text-2xl font-bold tracking-tight">{t.price}</div>
        <svg viewBox="0 0 168 48" className="mt-2 h-12 w-full overflow-visible">
          <path d={path} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>NASDAQ</span>
        <span className="font-mono">Vol 4.2M</span>
      </div>
    </VelocityWidget>
  )
}
