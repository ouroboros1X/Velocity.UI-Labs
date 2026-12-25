"use client"
import * as React from "react"

export default function AiGuardrailsPolicyBlock({ variant = "Default" }: { variant?: string }) {
  const [rules, setRules] = React.useState({ piiMasking: true, promptInjection: true, toxicityFilter: true })
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">AI Safety Guardrails</h2>
      {(["piiMasking", "promptInjection", "toxicityFilter"] as const).map((k) => (
        <div key={k} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs">
          <span className="font-mono">{k}</span>
          <button type="button" onClick={() => setRules((r) => ({ ...r, [k]: !r[k] }))} className={`rounded-full px-3 py-1 text-[11px] font-semibold ${rules[k] ? "bg-emerald-500/15 text-emerald-500" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"}`}>
            {rules[k] ? "Enforced" : "Off"}
          </button>
        </div>
      ))}
    </section>
  )
}
