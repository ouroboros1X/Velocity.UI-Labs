"use client"

import * as React from "react"

export type WordFlipperMode = "flip" | "typewriter" | "generate"

export interface WordFlipperProps extends React.HTMLAttributes<HTMLSpanElement> {
  words: string[]
  mode?: WordFlipperMode
  intervalMs?: number
}

/** Multi-mode phrase switcher supporting vertical flip transitions, typewriter cadence and staggered word generation. */
export function WordFlipper({
  words,
  mode = "flip",
  intervalMs = 2200,
  className,
  ...props
}: WordFlipperProps) {
  const [idx, setIdx] = React.useState(0)
  const [typedLen, setTypedLen] = React.useState(0)
  const current = words[idx % Math.max(1, words.length)] ?? ""

  React.useEffect(() => {
    if (mode !== "flip" || words.length < 2) return
    const timer = window.setInterval(() => setIdx((i) => (i + 1) % words.length), intervalMs)
    return () => window.clearInterval(timer)
  }, [mode, words.length, intervalMs])

  React.useEffect(() => {
    if (mode !== "typewriter") return
    setTypedLen(0)
    let pos = 0
    const step = window.setInterval(() => {
      pos += 1
      setTypedLen(pos)
      if (pos >= current.length) {
        window.clearInterval(step)
        window.setTimeout(() => setIdx((i) => (i + 1) % words.length), 1100)
      }
    }, 65)
    return () => window.clearInterval(step)
  }, [mode, current, words.length])

  if (mode === "generate") {
    return (
      <span className={["inline-flex flex-wrap gap-1.5 font-semibold", className].filter(Boolean).join(" ")} {...props}>
        {current.split(" ").map((w, i) => (
          <span
            key={`${current}-${i}`}
            className="inline-block animate-pulse text-sky-600 dark:text-sky-400"
            style={{ animationDelay: `${i * 120}ms`, animationIterationCount: 1 }}
          >
            {w}
          </span>
        ))}
      </span>
    )
  }

  return (
    <span
      key={mode === "flip" ? current : "tw"}
      className={["inline-flex items-center font-semibold text-sky-600 dark:text-sky-400", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {mode === "typewriter" ? (
        <>
          <span>{current.slice(0, typedLen)}</span>
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-current" />
        </>
      ) : (
        <span className="inline-block transition-all duration-300">{current}</span>
      )}
    </span>
  )
}
