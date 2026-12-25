"use client"

import * as React from "react"
import { Lock } from "lucide-react"

export default function SubscriptionCheckoutBlock({ variant = "Default" }: { variant?: string }) {
  const [promo, setPromo] = React.useState("")
  const [discount, setDiscount] = React.useState(0)
  const [paid, setPaid] = React.useState(false)

  const subtotal = 48
  const total = Math.max(0, subtotal - discount)

  return (
    <section
      data-variant={variant}
      className="mx-auto grid w-full max-w-4xl gap-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 md:grid-cols-2"
    >
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Upgrade to Velocity Pro</h2>
        <div className="space-y-2.5 text-xs">
          <input placeholder="team@velocityui.dev" aria-label="Billing email" className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 outline-none" />
          <div className="flex gap-2">
            <input
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Promo code (try VELOCITY20)"
              aria-label="Promo code"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 outline-none"
            />
            <button
              type="button"
              onClick={() => setDiscount(promo.trim().toUpperCase() === "VELOCITY20" ? 10 : 0)}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              Apply
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaid(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 py-2.5 text-xs font-semibold text-white dark:text-zinc-900"
        >
          <Lock className="h-3.5 w-3.5" />
          {paid ? "Subscription Activated" : `Pay $${total}.00 / mo`}
        </button>
      </div>
      <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-5 text-xs">
        <div className="space-y-2">
          <div className="font-semibold">Order Summary</div>
          <div className="flex justify-between text-zinc-500"><span>Velocity Pro (2 seats)</span><span>$48.00</span></div>
          {discount > 0 && <div className="flex justify-between text-emerald-600 dark:text-emerald-400"><span>Promo discount</span><span>-${discount}.00</span></div>}
        </div>
        <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3 text-sm font-bold">
          <span>Total due today</span>
          <span>${total}.00</span>
        </div>
      </div>
    </section>
  )
}
