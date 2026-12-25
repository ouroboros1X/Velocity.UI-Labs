"use client"
import * as React from "react"

const RULES = [
  { from: "/reference", to: "/docs/guide/introduction", code: 308 },
  { from: "/components", to: "/#components", code: 307 },
]

export default function EdgeRedirectsRulesBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Edge Redirect Rules</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 font-mono text-xs">
        {RULES.map((r) => (
          <div key={r.from} className="flex justify-between py-2.5">
            <span>{r.from} → {r.to}</span>
            <span className="text-emerald-500">{r.code}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
