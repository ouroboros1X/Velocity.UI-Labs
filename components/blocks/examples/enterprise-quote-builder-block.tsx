"use client"

import * as React from "react"
import { ShieldCheck } from "lucide-react"

const ADDONS = [
  { id: "sso", label: "SAML / OIDC SSO", price: 150 },
  { id: "soc2", label: "Dedicated SOC2 Audit Pack", price: 200 },
  { id: "sla", label: "99.99% Uptime SLA", price: 250 },
]

export default function EnterpriseQuoteBuilderBlock({ variant = "Default" }: { variant?: string }) {
  const [seats, setSeats] = React.useState(25)
  const [addons, setAddons] = React.useState<string[]>(["sso"])
  const [submitted, setSubmitted] = React.useState(false)

  const addonTotal = ADDONS.filter((a) => addons.includes(a.id)).reduce((s, a) => s + a.price, 0)
  const total = seats * 22 + addonTotal

  const toggle = (id: string) =>
    setAddons((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 grid gap-6 md:grid-cols-2"
    >
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Enterprise Quote Builder</h2>
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span>Licensed Developers</span>
            <span className="font-mono font-semibold">{seats}</span>
          </div>
          <input type="range" min={10} max={250} step={5} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
        </div>
        <div className="space-y-2">
          {ADDONS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => toggle(a.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition ${
                addons.includes(a.id) ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                {a.label}
              </span>
              <span className="font-mono text-zinc-500">+${a.price}/mo</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6">
        <div>
          <span className="text-xs text-zinc-500">Estimated Monthly Contract</span>
          <div className="mt-2 text-3xl font-bold tabular-nums">${total.toLocaleString()}</div>
          <p className="mt-2 text-xs text-zinc-500">Includes private Velocity registry mirror and dedicated solutions engineer.</p>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="mt-6 w-full rounded-xl bg-zinc-900 dark:bg-zinc-100 py-2.5 text-xs font-semibold text-white dark:text-zinc-900"
        >
          {submitted ? "Quote Requested" : "Request Custom Quote"}
        </button>
      </div>
    </section>
  )
}
