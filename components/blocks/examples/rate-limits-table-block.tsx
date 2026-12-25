"use client"
import * as React from "react"

const LIMITS = [
  { route: "/api/r/*", limit: "1,000 req/min", used: "14%" },
  { route: "/api/mcp/*", limit: "300 req/min", used: "42%" },
]

export default function RateLimitsTableBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">API Rate Limits</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs font-mono">
        {LIMITS.map((l) => (
          <div key={l.route} className="flex items-center justify-between py-3">
            <span>{l.route}</span>
            <span className="text-zinc-500">{l.limit} · {l.used} used</span>
          </div>
        ))}
      </div>
    </section>
  )
}
