"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

export function SplitWordReveal({ text = "Craft interfaces at full velocity" }: { text?: string }) {
  const [run, setRun] = React.useState(0)
  const words = text.split(" ")

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50">
      <div key={run} className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-lg font-bold tracking-tight">
        {words.map((word, idx) => (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 90}ms` }}
            className="inline-block animate-[fadeIn_350ms_ease-out_both]"
          >
            {word}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
      >
        <RotateCcw className="h-3 w-3" />
        Replay
      </button>
    </div>
  )
}
