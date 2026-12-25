"use client"

import * as React from "react"

export default function CouponPromoManagerBlock({ variant = "Default" }: { variant?: string }) {
  const [codes, setCodes] = React.useState([
    { code: "VELOCITY20", off: "20% off", active: true },
    { code: "LAUNCH50", off: "$50 credit", active: false },
  ])

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Promo Codes</h2>
      {codes.map((c, idx) => (
        <div key={c.code} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs">
          <div>
            <span className="font-mono font-bold">{c.code}</span>
            <span className="ml-2 text-zinc-500">{c.off}</span>
          </div>
          <button
            type="button"
            onClick={() => setCodes((p) => p.map((x, i) => (i === idx ? { ...x, active: !x.active } : x)))}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${c.active ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"}`}
          >
            {c.active ? "Active" : "Paused"}
          </button>
        </div>
      ))}
    </section>
  )
}
