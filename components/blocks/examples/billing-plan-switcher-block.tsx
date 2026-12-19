"use client"

import * as React from "react"
import { Check } from "lucide-react"

const PLANS = [
  { name: "Starter", monthly: 0, annual: 0, features: ["100 components", "CLI install", "Community support"] },
  { name: "Pro", monthly: 29, annual: 22, featured: true, features: ["All 650+ components", "Velocity MCP access", "Priority updates"] },
  { name: "Enterprise", monthly: 89, annual: 69, features: ["Custom design tokens", "SSO & audit logs", "Dedicated support"] },
]

export default function BillingPlanSwitcherBlock({ variant = "Monthly" }: { variant?: string }) {
  const [annual, setAnnual] = React.useState(variant === "Annual")
  const [seats, setSeats] = React.useState(5)

  return (
    <section className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold">Transparent team pricing</h2>
          <p className="text-xs text-zinc-500 mt-1">Scale seats as your engineering team grows.</p>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs font-medium">
            Seats: <span className="font-mono font-bold">{seats}</span>
            <input
              type="range"
              min={1}
              max={25}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-24 accent-emerald-600"
            />
          </label>
          <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 text-xs">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-3 py-1 font-medium ${!annual ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-lg px-3 py-1 font-medium ${annual ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"}`}
            >
              Annual (-24%)
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLANS.map((plan) => {
          const unit = annual ? plan.annual : plan.monthly
          const total = unit * seats
          return (
            <div
              key={plan.name}
              className={`rounded-2xl border p-5 flex flex-col justify-between ${
                plan.featured
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold tabular-nums">${total}</span>
                  <span className="text-xs text-zinc-500">/mo for {seats} seats</span>
                </div>
                <ul className="mt-4 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className="mt-5 w-full rounded-xl bg-zinc-900 dark:bg-zinc-100 py-2 text-xs font-semibold text-white dark:text-zinc-900 hover:opacity-90"
              >
                Choose {plan.name}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
