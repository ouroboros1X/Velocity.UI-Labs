"use client"

import * as React from "react"

const PROMPTS = [
  { id: "ui", name: "UI Architect", system: "Build accessible React + Tailwind components using Velocity UI design tokens." },
  { id: "qa", name: "Accessibility Auditor", system: "Verify keyboard navigation, focus rings, and contrast ratios." },
]

export default function AiSystemPromptsBlock({ variant = "Default" }: { variant?: string }) {
  const [active, setActive] = React.useState(PROMPTS[0].id)
  const current = PROMPTS.find((p) => p.id === active) ?? PROMPTS[0]

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">System Prompt Templates</h2>
        <div className="flex gap-1.5">
          {PROMPTS.map((p) => (
            <button key={p.id} type="button" onClick={() => setActive(p.id)} className={`rounded-lg px-3 py-1 text-xs ${active === p.id ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"}`}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4 font-mono text-xs text-zinc-600 dark:text-zinc-300">
        {current.system}
      </div>
    </section>
  )
}
