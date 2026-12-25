"use client"
import * as React from "react"

export default function PromptDiffCompareBlock({ variant = "Default" }: { variant?: string }) {
  const [mode, setMode] = React.useState<"split" | "unified">("split")
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex justify-between">
        <h2 className="text-base font-semibold">Prompt Version Diff</h2>
        <button type="button" onClick={() => setMode((m) => (m === "split" ? "unified" : "split"))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs">{mode}</button>
      </div>
      <div className={`grid gap-3 font-mono text-xs ${mode === "split" ? "sm:grid-cols-2" : "grid-cols-1"}`}>
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-3">- Return plain HTML markup.</div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">+ Return accessible React TSX using Velocity UI tokens.</div>
      </div>
    </section>
  )
}
