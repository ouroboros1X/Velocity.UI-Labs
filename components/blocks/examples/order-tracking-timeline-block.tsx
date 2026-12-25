"use client"

import * as React from "react"

const STAGES = ["Order Placed", "Packed", "In Transit", "Delivered"]

export default function OrderTrackingTimelineBlock({ variant = "Default" }: { variant?: string }) {
  const [step, setStep] = React.useState(2)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Order #VEL-9041</h2>
        <span className="text-xs font-medium text-emerald-500">{STAGES[step]}</span>
      </div>
      <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
        {STAGES.map((label, idx) => (
          <button key={label} type="button" onClick={() => setStep(idx)} className="space-y-2">
            <div className={`h-1.5 rounded-full ${idx <= step ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
            <span className={idx <= step ? "font-semibold" : "text-zinc-500"}>{label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
