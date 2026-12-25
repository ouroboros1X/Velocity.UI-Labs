"use client"
import * as React from "react"
import { Cpu, Globe, Layers, ShieldCheck } from "lucide-react"

const ITEMS = [
  { title: "950+ Components", desc: "Accessible React + TSX primitives.", icon: Layers },
  { title: "530+ Blocks", desc: "Full sections ready to drop in.", icon: Globe },
  { title: "Velocity MCP", desc: "5-tool stdio server for agents.", icon: Cpu },
  { title: "Token Parity", desc: "Crisp light and dark themes.", icon: ShieldCheck },
]

export default function BentoCapabilitiesBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(0)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold">Core Capabilities</h2>
        <span className="text-xs text-zinc-500">{ITEMS[selected].title}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((it, i) => {
          const Icon = it.icon
          return (
            <button key={it.title} type="button" onClick={() => setSelected(i)} className={`rounded-2xl border p-4 text-left transition ${selected === i ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
              <Icon className="h-4 w-4 text-emerald-500 mb-2" />
              <div className="text-sm font-semibold">{it.title}</div>
              <div className="mt-1 text-xs text-zinc-500">{it.desc}</div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
