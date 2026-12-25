"use client"

import * as React from "react"
import { Check } from "lucide-react"

export default function UsageTierCalculatorBlock({ variant = "Default" }: { variant?: string }) {
  const [seats, setSeats] = React.useState(8)
  const [requestsM, setRequestsM] = React.useState(25)
  const [annual, setAnnual] = React.useState(true)

  const base = seats * 14 + requestsM * 2
  const monthlyTotal = annual ? Math.round(base * 0.8) : base

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Estimate Your Velocity Plan</h2>
          <p className="text-xs text-zinc-500">Scale team seats and monthly edge invocations transparently.</p>
        </div>
        <button
          type="button"
          onClick={() => setAnnual((a) => !a)}
          className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3.5 py-1.5 text-xs font-medium"
        >
          Billing: {annual ? "Annual (20% off)" : "Monthly"}
        </button>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
          <div>
            <div className="flex justify-between text-xs font-medium mb-2">
              <span>Team Seats</span>
              <span className="font-mono">{seats} seats</span>
            </div>
            <input type="range" min={1} max={50} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium mb-2">
              <span>Monthly Edge Requests</span>
              <span className="font-mono">{requestsM}M</span>
            </div>
            <input type="range" min={5} max={200} step={5} value={requestsM} onChange={(e) => setRequestsM(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
          </div>
          <ul className="grid grid-cols-2 gap-2 pt-2 text-xs text-zinc-600 dark:text-zinc-400">
            {["Unlimited components", "Velocity MCP access", "Priority support", "SOC2 audit logs"].map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between rounded-2xl bg-zinc-900 dark:bg-zinc-100 p-5 text-white dark:text-zinc-900">
          <div>
            <span className="text-xs opacity-75">Estimated Total</span>
            <div className="mt-2 text-3xl font-bold tabular-nums">${monthlyTotal}</div>
            <span className="text-xs opacity-75">per month</span>
          </div>
          <button type="button" className="mt-6 w-full rounded-xl bg-white dark:bg-zinc-900 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white">
            Start Workspace
          </button>
        </div>
      </div>
    </section>
  )
}
