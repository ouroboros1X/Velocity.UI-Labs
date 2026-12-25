"use client"
import * as React from "react"

const METHODS = [
  { id: "std", name: "Standard Delivery", eta: "4–6 business days", cost: "Free" },
  { id: "exp", name: "Express Priority", eta: "1–2 business days", cost: "$15" },
]

export default function ShippingMethodsPickerBlock({ variant = "Default" }: { variant?: string }) {
  const [picked, setPicked] = React.useState("std")
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-md rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3 text-xs">
      <h2 className="text-base font-semibold">Delivery Method</h2>
      {METHODS.map((m) => (
        <button key={m.id} type="button" onClick={() => setPicked(m.id)} className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left ${picked === m.id ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
          <div><div className="font-semibold">{m.name}</div><div className="text-zinc-500">{m.eta}</div></div>
          <span className="font-mono font-semibold">{m.cost}</span>
        </button>
      ))}
    </section>
  )
}
