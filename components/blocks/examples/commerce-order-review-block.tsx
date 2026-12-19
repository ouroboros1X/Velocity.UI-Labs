"use client"

import * as React from "react"
import { Minus, Plus, Tag } from "lucide-react"

export default function CommerceOrderReviewBlock({ variant = "Default" }: { variant?: string }) {
  const [qty, setQty] = React.useState(2)
  const [promo, setPromo] = React.useState("")
  const [discountApplied, setDiscountApplied] = React.useState(false)

  const subtotal = qty * 49
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0
  const total = subtotal - discount + 8

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50"
    >
      <h2 className="text-base font-bold mb-4">Order Summary</h2>
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="text-xs font-semibold">Velocity UI Pro License</div>
          <div className="text-[11px] text-zinc-500">$49.00 per seat</div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1">
          <button type="button" aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <Minus className="w-3 h-3" />
          </button>
          <span className="font-mono text-xs w-4 text-center">{qty}</span>
          <button type="button" aria-label="Increase" onClick={() => setQty((q) => q + 1)}>
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>
      <div className="flex gap-2 py-3">
        <div className="relative flex-1">
          <Tag className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
            placeholder="Promo code (VELOCITY20)"
            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-2.5 py-1.5 text-xs"
          />
        </div>
        <button
          type="button"
          onClick={() => setDiscountApplied(true)}
          className="rounded-lg border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium"
        >
          Apply
        </button>
      </div>
      <dl className="space-y-1.5 text-xs pt-2 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex justify-between text-zinc-500">
          <dt>Subtotal</dt>
          <dd>${subtotal}.00</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-emerald-500">
            <dt>Promo (-20%)</dt>
            <dd>-${discount}.00</dd>
          </div>
        )}
        <div className="flex justify-between text-zinc-500">
          <dt>Processing</dt>
          <dd>$8.00</dd>
        </div>
        <div className="flex justify-between text-sm font-bold pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <dt>Total</dt>
          <dd>${total}.00</dd>
        </div>
      </dl>
    </section>
  )
}
