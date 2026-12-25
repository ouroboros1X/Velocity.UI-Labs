"use client"

import * as React from "react"
import { ArrowLeftRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  INR: 83.4,
  GBP: 0.79,
  JPY: 154.2,
}

const CURRENCIES = Object.keys(RATES)

export interface CurrencyPairConverterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CurrencyPairConverter({ surface = "obsidian", className }: CurrencyPairConverterProps) {
  const [from, setFrom] = React.useState("USD")
  const [to, setTo] = React.useState("INR")
  const [amount, setAmount] = React.useState("1000")

  const numeric = Number(amount) || 0
  const converted = (numeric / RATES[from]) * RATES[to]
  const rate = (RATES[to] / RATES[from]).toFixed(4)

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">FX Converter</span>
        <span className="font-mono text-[10px] text-zinc-500">
          1 {from} = {rate} {to}
        </span>
      </div>

      <div className="my-auto flex items-center gap-2.5">
        <div className="flex-1 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-zinc-50/80 dark:bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <select
              aria-label="Source currency"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="bg-transparent font-mono text-xs font-bold outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c} className="bg-white dark:bg-zinc-900">
                  {c}
                </option>
              ))}
            </select>
            <span className="text-[10px] text-zinc-400">Send</span>
          </div>
          <input
            type="number"
            aria-label="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 w-full bg-transparent font-mono text-lg font-bold outline-none"
          />
        </div>

        <VelocityWidgetAction aria-label="Swap currencies" onClick={swap} className="h-9 w-9 shrink-0">
          <ArrowLeftRight className="h-4 w-4" />
        </VelocityWidgetAction>

        <div className="flex-1 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-zinc-50/80 dark:bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <select
              aria-label="Target currency"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="bg-transparent font-mono text-xs font-bold outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c} className="bg-white dark:bg-zinc-900">
                  {c}
                </option>
              ))}
            </select>
            <span className="text-[10px] text-emerald-500">Receive</span>
          </div>
          <div className="mt-1 truncate font-mono text-lg font-bold text-emerald-500">
            {converted.toLocaleString("en-US", { maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Zero FX spread · Velocity Treasury</span>
        <span className="font-mono">Instant settle</span>
      </div>
    </VelocityWidget>
  )
}
