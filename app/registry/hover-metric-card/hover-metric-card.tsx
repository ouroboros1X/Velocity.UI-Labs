"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

export function HoverMetricCard() {
  const [pos, setPos] = React.useState({ x: 50, y: 50 })

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
      }}
      className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(180px circle at ${pos.x}% ${pos.y}%, rgba(16,185,129,0.14), transparent 70%)` }}
      />
      <div className="relative z-10 flex items-center justify-between text-xs text-zinc-500">
        <span>Active Edge POPs</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </div>
      <div className="relative z-10 mt-2 text-2xl font-bold tabular-nums">38 / 38</div>
      <div className="relative z-10 mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">100% healthy</div>
    </div>
  )
}
