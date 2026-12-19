"use client"

import * as React from "react"

export interface DecipherTextBadgeProps {
  text?: string
  className?: string
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

export function DecipherTextBadge({
  text = "VELOCITY_READY",
  className = "",
}: DecipherTextBadgeProps) {
  const [display, setDisplay] = React.useState(text)

  const scramble = () => {
    let step = 0
    const id = setInterval(() => {
      step++
      setDisplay(
        text
          .split("")
          .map((ch, idx) => (idx < step ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join(""),
      )
      if (step >= text.length) clearInterval(id)
    }, 35)
  }

  return (
    <button
      type="button"
      onMouseEnter={scramble}
      onClick={scramble}
      className={`inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-emerald-400 shadow-sm ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      <span>{display}</span>
    </button>
  )
}
