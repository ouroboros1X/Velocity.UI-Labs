"use client"

import * as React from "react"

const OPTIONS = ["SSO & SAML","Audit Logs","Dedicated VPC"]

export default function ComposableAddonsPricingBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(0)
  const [enabled, setEnabled] = React.useState(true)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Pricing
          </span>
          <h2 className="mt-0.5 text-lg font-bold tracking-tight">Composable Addons Pricing Block</h2>
          <p className="text-xs text-zinc-500">Modular pricing builder allowing teams to toggle optional platform add-ons.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEnabled((v) => !v)}
            className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition"
          >
            {enabled ? "Live" : "Paused"}
          </button>
          <span className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 font-mono text-xs text-zinc-500">
            {OPTIONS[selected]}
          </span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {OPTIONS.map((opt, idx) => (
          <button
            key={opt}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-2xl border p-4 text-left text-xs transition ${
              selected === idx
                ? "border-emerald-500 bg-emerald-500/5 font-semibold"
                : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">{opt}</span>
              <span className="text-[10px] font-mono text-zinc-400">0{idx + 1}</span>
            </div>
            <div className="mt-1.5 text-[11px] text-zinc-500">
              Velocity UI · {variant} · {enabled ? "Active" : "Standby"}
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
