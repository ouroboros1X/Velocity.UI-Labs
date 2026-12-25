"use client"

import * as React from "react"
import { RefreshCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface CoinItem {
  symbol: string
  name: string
  price: number
  change: number
  bars: number[]
}

const COINS: CoinItem[] = [
  { symbol: "BTC", name: "Bitcoin", price: 94210, change: 3.18, bars: [45, 52, 48, 61, 66, 72] },
  { symbol: "ETH", name: "Ethereum", price: 3480, change: 2.04, bars: [50, 46, 54, 58, 62, 69] },
  { symbol: "SOL", name: "Solana", price: 214.5, change: -1.12, bars: [68, 64, 59, 62, 54, 51] },
  { symbol: "AVAX", name: "Avalanche", price: 42.8, change: 4.92, bars: [32, 38, 44, 50, 61, 70] },
]

export interface CryptoWatchlistTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CryptoWatchlistTile({ surface = "obsidian", className }: CryptoWatchlistTileProps) {
  const [sortBy, setSortBy] = React.useState<"default" | "gainers">("default")
  const [tick, setTick] = React.useState(0)

  const list = React.useMemo(() => {
    const items = COINS.map((c, idx) => ({
      ...c,
      price: Number((c.price * (1 + ((tick + idx) % 3 === 0 ? 0.002 : -0.001))).toFixed(c.price > 100 ? 0 : 2)),
    }))
    return sortBy === "gainers" ? [...items].sort((a, b) => b.change - a.change) : items
  }, [sortBy, tick])

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Market Watchlist</h3>
          <p className="text-[11px] text-zinc-500">Live simulated index · Refresh tick #{tick + 1}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSortBy((s) => (s === "default" ? "gainers" : "default"))}
            className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-1 text-[10px] font-medium"
          >
            {sortBy === "gainers" ? "Top Gainers" : "Default"}
          </button>
          <VelocityWidgetAction aria-label="Refresh prices" onClick={() => setTick((t) => t + 1)} className="h-7 w-7">
            <RefreshCw className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        {list.map((coin) => {
          const up = coin.change >= 0
          return (
            <div
              key={coin.symbol}
              className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3.5 py-3"
            >
              <div className="min-w-0 w-24">
                <div className="font-mono text-xs font-bold">{coin.symbol}</div>
                <div className="truncate text-[10px] text-zinc-500">{coin.name}</div>
              </div>

              <div className="flex h-6 items-end gap-1">
                {coin.bars.map((h, i) => (
                  <span
                    key={i}
                    className={cn("w-1 rounded-full", up ? "bg-emerald-500/80" : "bg-rose-500/80")}
                    style={{ height: `${Math.max(20, h)}%` }}
                  />
                ))}
              </div>

              <div className="text-right font-mono">
                <div className="text-xs font-bold">${coin.price.toLocaleString()}</div>
                <div className={cn("text-[10px] font-semibold", up ? "text-emerald-500" : "text-rose-500")}>
                  {up ? "+" : ""}
                  {coin.change}%
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
