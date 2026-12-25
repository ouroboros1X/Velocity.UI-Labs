"use client"
import * as React from "react"

export default function NonprofitDiscountCardBlock({ variant = "Default" }: { variant?: string }) {
  const [requested, setRequested] = React.useState(false)
  return (
    <section data-variant={variant} className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50">
      <div>
        <h2 className="text-base font-bold">Open-Source & Education</h2>
        <p className="text-xs text-zinc-500">50% off Velocity Pro for verified nonprofits and universities.</p>
      </div>
      <button type="button" onClick={() => setRequested(true)} className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900">
        {requested ? "Verification Sent" : "Verify Eligibility"}
      </button>
    </section>
  )
}
