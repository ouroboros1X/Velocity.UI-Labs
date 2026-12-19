"use client"

import * as React from "react"

export interface KbdComboBadgeProps {
  keys?: string[]
  label?: string
  className?: string
}

export function KbdComboBadge({
  keys = ["⌘", "Shift", "K"],
  label = "Open Command Palette",
  className = "",
}: KbdComboBadgeProps) {
  const [pressed, setPressed] = React.useState(false)

  return (
    <button
      type="button"
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      className={`inline-flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs shadow-sm transition-transform ${
        pressed ? "scale-95" : ""
      } ${className}`}
    >
      <span className="text-zinc-600 dark:text-zinc-400 font-medium">{label}</span>
      <span className="inline-flex items-center gap-1">
        {keys.map((k) => (
          <kbd
            key={k}
            className="rounded-md border border-b-2 border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-800 dark:text-zinc-200"
          >
            {k}
          </kbd>
        ))}
      </span>
    </button>
  )
}
