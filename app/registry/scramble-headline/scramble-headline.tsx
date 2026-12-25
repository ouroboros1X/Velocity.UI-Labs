"use client"

import * as React from "react"

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%"

export function ScrambleHeadline({ text = "SHIP FASTER WITH VELOCITY" }: { text?: string }) {
  const [display, setDisplay] = React.useState(text)

  const trigger = () => {
    let iter = 0
    const id = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " "
            if (i < iter) return text[i]
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join("")
      )
      iter += 0.6
      if (iter >= text.length) {
        clearInterval(id)
        setDisplay(text)
      }
    }, 28)
  }

  return (
    <button
      type="button"
      onMouseEnter={trigger}
      onClick={trigger}
      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-4 font-mono text-base font-bold tracking-wider text-zinc-950 dark:text-zinc-50 hover:border-emerald-500/50 transition"
    >
      {display}
    </button>
  )
}
