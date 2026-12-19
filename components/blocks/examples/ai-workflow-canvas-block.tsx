"use client"

import * as React from "react"
import { Play, Sparkles } from "lucide-react"

export default function AiWorkflowCanvasBlock({ variant = "Compact" }: { variant?: string }) {
  const [model, setModel] = React.useState("velocity-sonnet-4")
  const [temp, setTemp] = React.useState(0.3)
  const [prompt, setPrompt] = React.useState("Generate a responsive billing table with annual toggle.")
  const [ran, setRan] = React.useState(false)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="w-4 h-4 text-emerald-500" />
          AI Workflow Composer
        </div>
        <div className="flex items-center gap-3 text-xs">
          <select
            aria-label="Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5"
          >
            <option value="velocity-sonnet-4">velocity-sonnet-4</option>
            <option value="velocity-flash-2">velocity-flash-2</option>
          </select>
          <label className="flex items-center gap-2">
            Temp: <span className="font-mono">{temp}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              className="w-20 accent-emerald-500"
            />
          </label>
        </div>
      </div>
      <div className="mt-4 grid gap-3">
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-500">
            {ran ? `Executed on ${model} (temp ${temp}) · 142 tokens` : "Ready to run via Velocity MCP"}
          </span>
          <button
            type="button"
            onClick={() => setRan(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            <Play className="w-3.5 h-3.5" /> Run Workflow
          </button>
        </div>
      </div>
    </section>
  )
}
