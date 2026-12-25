"use client"

import * as React from "react"

const DAYS = Array.from({ length: 24 }, (_, i) => ({
  day: `Dec ${i + 1}`,
  ok: i !== 14,
}))

export function UptimeBarsStrip() {
  const [hovered, setHovered] = React.useState<(typeof DAYS)[number] | null>(null)

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold">Registry API</span>
        <span className="font-mono text-[11px] text-emerald-500">
          {hovered ? `${hovered.day}: ${hovered.ok ? "100%" : "99.4%"}` : "99.98% uptime"}
        </span>
      </div>
      <div className="flex h-7 items-center gap-1">
        {DAYS.map((d) => (
          <button
            key={d.day}
            type="button"
            aria-label={`${d.day} status`}
            onMouseEnter={() => setHovered(d)}
            onMouseLeave={() => setHovered(null)}
            className={`h-full flex-1 rounded-sm transition hover:scale-y-110 ${d.ok ? "bg-emerald-500" : "bg-amber-500"}`}
          />
        ))}
      </div>
    </div>
  )
}
