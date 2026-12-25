"use client"

import * as React from "react"
import { ArrowUp, Sparkles } from "lucide-react"

const PRESETS = [
  "Generate a responsive pricing table",
  "Audit accessibility & ARIA labels",
  "Scaffold a 3D hero section",
]

export function AiPromptPresetsBar() {
  const [prompt, setPrompt] = React.useState("")
  const [model, setModel] = React.useState("Velocity-Pro")
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  const estTokens = Math.max(1, Math.ceil(prompt.length / 4))

  return (
    <div className="w-full max-w-md space-y-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 text-zinc-950 dark:text-zinc-50">
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPrompt(p)}
            className="inline-flex items-center gap-1 rounded-full border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            <Sparkles className="h-3 w-3 text-emerald-500" />
            {p}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Velocity AI to build a UI..."
          aria-label="AI prompt input"
          className="w-full bg-transparent text-xs outline-none placeholder:text-zinc-400"
        />
        <button
          type="button"
          onClick={() => setSubmitted(prompt || PRESETS[0])}
          aria-label="Send prompt"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <button
          type="button"
          onClick={() => setModel((m) => (m === "Velocity-Pro" ? "Velocity-Fast" : "Velocity-Pro"))}
          className="rounded border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 font-mono text-[10px]"
        >
          {model}
        </button>
        <span>{submitted ? `Queued: ${submitted.slice(0, 26)}...` : `~${estTokens} tokens`}</span>
      </div>
    </div>
  )
}
