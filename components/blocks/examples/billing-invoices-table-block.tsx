"use client"

import * as React from "react"
import { Download } from "lucide-react"

const INVOICES = [
  { id: "INV-2026-12", date: "Dec 01, 2026", amount: "$79.00", status: "Paid" },
  { id: "INV-2026-11", date: "Nov 01, 2026", amount: "$79.00", status: "Paid" },
  { id: "INV-2026-10", date: "Oct 01, 2026", amount: "$49.00", status: "Paid" },
]

export default function BillingInvoicesTableBlock({ variant = "Default" }: { variant?: string }) {
  const [downloaded, setDownloaded] = React.useState<string | null>(null)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <h2 className="text-base font-semibold">Billing Invoices</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
        {INVOICES.map((inv) => (
          <div key={inv.id} className="flex items-center justify-between py-3">
            <div>
              <div className="font-mono font-semibold">{inv.id}</div>
              <div className="text-zinc-500">{inv.date}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono font-semibold">{inv.amount}</span>
              <button type="button" onClick={() => setDownloaded(inv.id)} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] hover:bg-zinc-100 dark:hover:bg-zinc-900">
                <Download className="h-3 w-3" />
                {downloaded === inv.id ? "Saved" : "PDF"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
