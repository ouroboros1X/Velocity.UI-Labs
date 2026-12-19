"use client"

import * as React from "react"
import { Check, CreditCard, Lock } from "lucide-react"

export type CheckoutPaymentBlockVariant = "Full" | "Express"

export interface CheckoutPaymentBlockProps {
  variant?: CheckoutPaymentBlockVariant
  className?: string
}

/** Interactive checkout payment card with payment method selector, promo discount validation and live total calculation. */
export function CheckoutPaymentBlock({ variant = "Full", className }: CheckoutPaymentBlockProps) {
  const [method, setMethod] = React.useState<"card" | "wallet">("card")
  const [promo, setPromo] = React.useState("")
  const [applied, setApplied] = React.useState(false)
  const [paid, setPaid] = React.useState(false)

  const subtotal = 149
  const discount = applied ? 30 : 0
  const total = subtotal - discount

  return (
    <section
      className={[
        "mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between pb-4">
        <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Checkout ({variant})</h3>
        <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500">
          <Lock className="size-3" /> TLS Encrypted
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(["card", "wallet"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMethod(m)}
            className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-medium capitalize transition ${
              method === m
                ? "border-sky-500 bg-sky-500/10 text-sky-600 dark:text-sky-300"
                : "border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
            }`}
          >
            <CreditCard className="size-3.5" />
            {m === "card" ? "Credit Card" : "Instant Pay"}
          </button>
        ))}
      </div>

      {variant === "Full" ? (
        <div className="mt-4 flex gap-2">
          <input
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
            placeholder="Promo code (VELOCITY20)"
            className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs outline-none dark:border-neutral-800 dark:bg-neutral-900"
          />
          <button
            type="button"
            onClick={() => setApplied(promo.trim().toUpperCase() === "VELOCITY20" || promo.trim().length > 2)}
            className="rounded-xl border border-neutral-200 px-3 py-2 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
          >
            Apply
          </button>
        </div>
      ) : null}

      <div className="mt-4 space-y-1.5 border-t border-neutral-200 pt-3 text-xs dark:border-neutral-800">
        <div className="flex justify-between text-neutral-500">
          <span>Pro License</span>
          <span className="font-mono">${subtotal}.00</span>
        </div>
        {applied ? (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
            <span>Promo Discount</span>
            <span className="font-mono">-${discount}.00</span>
          </div>
        ) : null}
        <div className="flex justify-between pt-1 text-sm font-bold text-neutral-900 dark:text-neutral-100">
          <span>Total Due</span>
          <span className="font-mono">${total}.00</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaid(true)}
        className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-neutral-900 py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {paid ? <Check className="size-3.5 text-emerald-400" /> : null}
        {paid ? "Payment Confirmed" : `Pay $${total}.00`}
      </button>
    </section>
  )
}
