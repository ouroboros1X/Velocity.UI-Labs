"use client"
import * as React from "react"

const TIERS = [
  { range: "1–10 seats", price: "$19/seat" },
  { range: "11–50 seats", price: "$15/seat" },
  { range: "51+ seats", price: "$12/seat" },
]

export default function SeatVolumeTiersBlock({ variant = "Default" }: { variant?: string }) {
  const [active, setActive] = React.useState(0)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <h2 className="text-base font-bold">Volume Seat Discounts</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {TIERS.map((t, i) => (
          <button key={t.range} type="button" onClick={() => setActive(i)} className={`rounded-2xl border p-4 text-left ${active === i ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
            <div className="text-xs text-zinc-500">{t.range}</div>
            <div className="mt-1 text-lg font-bold font-mono">{t.price}</div>
          </button>
        ))}
      </div>
    </section>
  )
}
