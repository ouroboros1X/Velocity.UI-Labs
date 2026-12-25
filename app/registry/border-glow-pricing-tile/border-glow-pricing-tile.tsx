"use client"

import * as React from "react"
import { Check } from "lucide-react"

export function BorderGlowPricingTile() {
  const [annual, setAnnual] = React.useState(true)

  return (
    <div className="group relative w-full max-w-xs rounded-2xl p-[1px] bg-gradient-to-br from-emerald-500/60 via-sky-500/40 to-zinc-300 dark:to-zinc-800">
      <div className="rounded-[15px] bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">Velocity Pro</span>
          <button
            type="button"
            onClick={() => setAnnual((a) => !a)}
            className="rounded-full border border-zinc-200 dark:border-zinc-800 px-2.5 py-0.5 text-[11px]"
          >
            {annual ? "Annual" : "Monthly"}
          </button>
        </div>
        <div className="text-3xl font-bold tabular-nums">
          ${annual ? 19 : 24}
          <span className="text-xs font-normal text-zinc-500">/mo</span>
        </div>
        <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          {["900+ Velocity components", "450+ production blocks", "Velocity MCP server"].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
