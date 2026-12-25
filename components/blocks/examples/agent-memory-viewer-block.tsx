"use client"
import * as React from "react"

const MEMORIES = [
  { key: "framework", value: "Next.js 16 + React 19 + Tailwind CSS" },
  { key: "registry_target", value: "https://velocity-ui-labs.vercel.app/r" },
]

export default function AgentMemoryViewerBlock({ variant = "Default" }: { variant?: string }) {
  const [items, setItems] = React.useState(MEMORIES)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Agent Session Memory</h2>
      <div className="space-y-2 text-xs font-mono">
        {items.map((m) => (
          <div key={m.key} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5">
            <span><strong>{m.key}:</strong> {m.value}</span>
            <button type="button" onClick={() => setItems((p) => p.filter((x) => x.key !== m.key))} className="text-rose-500">Clear</button>
          </div>
        ))}
      </div>
    </section>
  )
}
