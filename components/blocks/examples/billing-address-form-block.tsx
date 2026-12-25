"use client"
import * as React from "react"

export default function BillingAddressFormBlock({ variant = "Default" }: { variant?: string }) {
  const [saved, setSaved] = React.useState(false)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-lg rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3 text-xs">
      <h2 className="text-base font-semibold">Billing Address</h2>
      <input defaultValue="Velocity Labs Inc." aria-label="Company name" className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 outline-none" />
      <input defaultValue="Bengaluru, KA 560001" aria-label="City and postal code" className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 outline-none" />
      <button type="button" onClick={() => setSaved(true)} className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 font-semibold text-white dark:text-zinc-900">
        {saved ? "Address Saved" : "Save Billing Details"}
      </button>
    </section>
  )
}
