"use client"
import * as React from "react"

const TOOLS = ["Next.js", "Vite", "Astro", "Remix", "Tailwind CSS", "TypeScript"]

export default function IntegrationsGridBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState("Next.js")
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Works with your stack</h2>
        <span className="font-mono text-xs text-emerald-500">{selected} ready</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TOOLS.map((t) => (
          <button key={t} type="button" onClick={() => setSelected(t)} className={`rounded-2xl border p-3.5 text-xs font-semibold transition ${selected === t ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
            {t}
          </button>
        ))}
      </div>
    </section>
  )
}
