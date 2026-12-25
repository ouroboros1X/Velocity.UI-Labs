"use client"
import * as React from "react"
export function GlassStatCard() {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-white/20 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60 p-5 backdrop-blur-md shadow-sm text-zinc-950 dark:text-zinc-50">
      <div className="text-xs text-zinc-500">Monthly Active Agents</div>
      <div className="mt-1 text-2xl font-bold tabular-nums">42,890</div>
      <div className="mt-2 text-[11px] text-emerald-500">+18.4% vs last 30d</div>
    </div>
  )
}
