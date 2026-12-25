"use client"

import * as React from "react"
import { CheckCircle2 } from "lucide-react"

const RECORDS = [
  { type: "A", host: "@", value: "76.76.21.21", verified: true },
  { type: "CNAME", host: "www", value: "cname.velocityui.dev", verified: true },
]

export default function DomainDnsRecordsBlock({ variant = "Default" }: { variant?: string }) {
  const [checked, setChecked] = React.useState(false)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Custom Domain DNS</h2>
        <button type="button" onClick={() => setChecked(true)} className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium">
          {checked ? "DNS Verified" : "Re-verify DNS"}
        </button>
      </div>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs font-mono">
        {RECORDS.map((r) => (
          <div key={r.host} className="flex items-center justify-between py-2.5">
            <span>{r.type} · {r.host} → {r.value}</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
        ))}
      </div>
    </section>
  )
}
