"use client"
import * as React from "react"

export default function GiftCardRedeemBlock({ variant = "Default" }: { variant?: string }) {
  const [code, setCode] = React.useState("")
  const [redeemed, setRedeemed] = React.useState(false)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-md rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3 text-xs">
      <h2 className="text-base font-semibold">Redeem Velocity Credit</h2>
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="VEL-GIFT-2026" aria-label="Gift code" className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 font-mono outline-none" />
        <button type="button" onClick={() => setRedeemed(true)} className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 font-semibold text-white dark:text-zinc-900">
          {redeemed ? "Applied" : "Redeem"}
        </button>
      </div>
    </section>
  )
}
