"use client"

import * as React from "react"
import { Rocket } from "lucide-react"

export default function EmptyDeploymentsCtaBlock({ variant = "Default" }: { variant?: string }) {
  const [queued, setQueued] = React.useState(false)

  return (
    <section data-variant={variant} className="mx-auto flex w-full max-w-lg flex-col items-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-8 text-center text-zinc-950 dark:text-zinc-50">
      <Rocket className="h-7 w-7 text-emerald-500 mb-3" />
      <h2 className="text-base font-semibold">Ready for your first deployment</h2>
      <p className="mt-1 text-xs text-zinc-500">Push to main or trigger a manual Velocity preview build.</p>
      <button type="button" onClick={() => setQueued(true)} className="mt-4 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900">
        {queued ? "Build Queued" : "Trigger Build"}
      </button>
    </section>
  )
}
