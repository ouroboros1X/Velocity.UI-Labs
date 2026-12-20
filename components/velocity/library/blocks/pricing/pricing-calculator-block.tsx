"use client"

import * as React from "react"
import { Check } from "lucide-react"

export type PricingCalculatorBlockVariant = "Interactive" | "Compact"

export interface PricingCalculatorBlockProps {
  variant?: PricingCalculatorBlockVariant
  className?: string
}

/** Dynamic seat-based SaaS pricing calculator with billing interval toggle and live total computation. */
export function PricingCalculatorBlock({ variant = "Interactive", className }: PricingCalculatorBlockProps) {
  const [seats, setSeats] = React.useState(8)
  const [annual, setAnnual] = React.useState(true)

  const rate = annual ? 15 : 19
  const total = seats * rate
  const savings = annual ? seats * 4 * 12 : 0

  return (
    <section
      className={[
        "mx-auto w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">Team Plan Estimator</h3>
          <p className="text-xs text-neutral-500">Adjust seats &amp; billing cadence ({variant})</p>
        </div>
        <button
          type="button"
          onClick={() => setAnnual((a) => !a)}
          className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
        >
          {annual ? "Annual (Save 21%)" : "Monthly Billing"}
        </button>
      </div>

      <div className="mt-5 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-neutral-600 dark:text-neutral-400">Team seats</span>
          <strong className="font-mono text-neutral-900 dark:text-neutral-100">{seats} seats</strong>
        </div>
        <input
          type="range"
          min={1}
          max={50}
          value={seats}
          aria-label="Team seats"
          onChange={(e) => setSeats(Number(e.target.value))}
          className="w-full accent-sky-500"
        />
      </div>

      <div className="mt-5 flex items-baseline justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <span className="font-mono text-2xl font-bold text-neutral-900 dark:text-neutral-100">${total}</span>
          <span className="text-xs text-neutral-500"> / month</span>
        </div>
        {savings > 0 ? (
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            Save ${savings}/yr
          </span>
        ) : null}
      </div>

      <ul className="mt-4 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
        {["Unlimited private registries", "SAML SSO & audit logs", "Priority engineering SLA"].map((feat) => (
          <li key={feat} className="flex items-center gap-2">
            <Check className="size-3.5 text-emerald-500" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
