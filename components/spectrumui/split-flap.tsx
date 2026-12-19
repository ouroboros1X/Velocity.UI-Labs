"use client"

import * as React from "react"

export interface SplitFlapProps extends React.HTMLAttributes<HTMLDivElement> {
  messages: string[]
  length?: number
  intervalMs?: number
}

const ALPHABET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-"

/** Mechanical split-flap departure board stepping each tile sequentially through alphabet glyphs. */
export function SplitFlap({
  messages,
  length = 12,
  intervalMs = 3200,
  className,
  ...props
}: SplitFlapProps) {
  const [msgIdx, setMsgIdx] = React.useState(0)
  const target = (messages[msgIdx % Math.max(1, messages.length)] ?? "").toUpperCase().padEnd(length, " ").slice(0, length)
  const [display, setDisplay] = React.useState(target)

  React.useEffect(() => {
    if (messages.length < 2) return
    const timer = window.setInterval(() => setMsgIdx((i) => (i + 1) % messages.length), intervalMs)
    return () => window.clearInterval(timer)
  }, [messages.length, intervalMs])

  React.useEffect(() => {
    let ticks = 0
    const step = window.setInterval(() => {
      ticks += 1
      setDisplay(
        target
          .split("")
          .map((ch, idx) => {
            if (ticks > idx + 5) return ch
            return ALPHABET[(ticks * 5 + idx * 3) % ALPHABET.length]
          })
          .join("")
      )
      if (ticks > length + 6) window.clearInterval(step)
    }, 45)
    return () => window.clearInterval(step)
  }, [target, length])

  return (
    <div
      className={[
        "inline-flex flex-wrap items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-950 p-3 shadow-lg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={target.trim()}
      {...props}
    >
      {display.split("").map((ch, idx) => (
        <div
          key={idx}
          className="relative flex h-10 w-7 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 font-mono text-base font-bold text-amber-300 shadow-inner"
        >
          <span>{ch}</span>
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/60" />
        </div>
      ))}
    </div>
  )
}
