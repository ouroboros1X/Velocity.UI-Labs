"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

const FAQS = [
  { q: "Can I use Velocity UI in commercial projects?", a: "Yes. All Velocity UI components and blocks are ready for commercial SaaS and client work." },
  { q: "How does seat-based billing work?", a: "You only pay for active developers committing to your repository; CI runners are free." },
  { q: "Can I switch plans at any time?", a: "Yes, upgrades and downgrades prorate automatically at the end of your billing cycle." },
]

export default function PricingBillingFaqBlock({ variant = "Default" }: { variant?: string }) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0)

  return (
    <section data-variant={variant} className="mx-auto grid w-full max-w-4xl gap-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 md:grid-cols-3">
      <div>
        <h2 className="text-lg font-bold">Billing FAQ</h2>
        <p className="mt-1 text-xs text-zinc-500">Answers to common licensing and workspace billing questions.</p>
      </div>
      <div className="md:col-span-2 space-y-2">
        {FAQS.map((item, idx) => (
          <div key={item.q} className="rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold"
            >
              {item.q}
              <ChevronDown className={`h-4 w-4 transition-transform ${openIdx === idx ? "rotate-180" : ""}`} />
            </button>
            {openIdx === idx && <p className="border-t border-zinc-200 dark:border-zinc-800 px-4 py-3 text-xs text-zinc-500">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
