"use client"
import * as React from "react"
const MODELS = ["Velocity-Pro", "Velocity-Fast", "Velocity-Reasoner"]
export function AiModelSwitcher() {
  const [active, setActive] = React.useState(MODELS[0])
  return (
    <div className="inline-flex gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1 text-xs">
      {MODELS.map((m) => (
        <button key={m} type="button" onClick={() => setActive(m)} className={`rounded-lg px-3 py-1.5 font-medium ${active === m ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"}`}>{m}</button>
      ))}
    </div>
  )
}
