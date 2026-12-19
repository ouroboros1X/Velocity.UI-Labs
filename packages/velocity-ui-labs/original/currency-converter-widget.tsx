"use client"

import * as React from "react"
import { ArrowLeftRight } from "lucide-react"

export interface CurrencyConverterWidgetProps extends React.HTMLAttributes<HTMLDivElement> {}

const RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 84.1,
  JPY: 152.4,
}

/** Interactive multi-currency converter with instant currency swapping and tabular rate display. */
export function CurrencyConverterWidget({ className, ...props }: CurrencyConverterWidgetProps) {
  const [amount, setAmount] = React.useState(250)
  const [from, setFrom] = React.useState("USD")
  const [to, setTo] = React.useState("EUR")

  const converted = ((amount / (RATES[from] ?? 1)) * (RATES[to] ?? 1)).toFixed(2)
  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <div
      className={[
        "mx-auto w-full max-w-sm space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between text-xs font-semibold">
        <span>Currency Converter</span>
        <span className="font-mono text-[11px] text-neutral-500">
          1 {from} = {((RATES[to] ?? 1) / (RATES[from] ?? 1)).toFixed(3)} {to}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          value={amount}
          onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
          className="w-28 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 font-mono text-xs outline-none dark:border-neutral-800 dark:bg-neutral-900"
        />
        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="rounded-xl border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-xs font-semibold dark:border-neutral-800 dark:bg-neutral-900"
        >
          {Object.keys(RATES).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          type="button"
          aria-label="Swap currencies"
          onClick={swap}
          className="rounded-lg border border-neutral-200 p-2 hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
        >
          <ArrowLeftRight className="size-3.5" />
        </button>
        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="rounded-xl border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-xs font-semibold dark:border-neutral-800 dark:bg-neutral-900"
        >
          {Object.keys(RATES).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-right font-mono text-lg font-bold text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
        {converted} {to}
      </div>
    </div>
  )
}
