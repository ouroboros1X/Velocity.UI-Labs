"use client"
import * as React from "react"

const MODULES = [
  { id: "mcp", name: "Private MCP Mirror", price: 29 },
  { id: "audit", name: "Audit Log Export", price: 39 },
]

export default function AddonModulesPricingBlock({ variant = "Default" }: { variant?: string }) {
  const [picked, setPicked] = React.useState<string[]>(["mcp"])
  const total = MODULES.filter((m) => picked.includes(m.id)).reduce((s, m) => s + m.price, 0)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex justify-between">
        <h2 className="text-base font-bold">Optional Add-ons</h2>
        <span className="font-mono text-sm font-bold">+${total}/mo</span>
      </div>
      {MODULES.map((m) => (
        <button key={m.id} type="button" onClick={() => setPicked((p) => (p.includes(m.id) ? p.filter((x) => x !== m.id) : [...p, m.id]))} className={`flex w-full justify-between rounded-xl border px-4 py-3 text-xs ${picked.includes(m.id) ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
          <span className="font-semibold">{m.name}</span>
          <span className="font-mono">${m.price}/mo</span>
        </button>
      ))}
    </section>
  )
}
