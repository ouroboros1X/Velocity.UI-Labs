"use client"

import * as React from "react"
import { Minus, Plus, ShoppingBag } from "lucide-react"

export default function CartUpsellDrawerBlock({ variant = "Default" }: { variant?: string }) {
  const [qty, setQty] = React.useState(1)
  const [upsell, setUpsell] = React.useState(false)

  const total = qty * 49 + (upsell ? 19 : 0)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-md rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <ShoppingBag className="h-4 w-4" />
          Your Cart
        </h2>
        <span className="font-mono text-xs text-zinc-500">{qty + (upsell ? 1 : 0)} items</span>
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-xs">
        <div>
          <div className="font-semibold">Velocity Pro License</div>
          <div className="text-zinc-500">$49.00 each</div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-1">
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-4 text-center font-mono">{qty}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-1">
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setUpsell((u) => !u)}
        className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left text-xs transition ${
          upsell ? "border-emerald-500 bg-emerald-500/5" : "border-dashed border-zinc-300 dark:border-zinc-700"
        }`}
      >
        <div>
          <div className="font-semibold">+ Figma Design Token Sync</div>
          <div className="text-zinc-500">One-click variable export</div>
        </div>
        <span className="font-mono font-semibold">{upsell ? "Added" : "+$19"}</span>
      </button>
      <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3 text-sm font-bold">
        <span>Subtotal</span>
        <span className="tabular-nums">${total}.00</span>
      </div>
    </section>
  )
}
