"use client"

import * as React from "react"

export interface TrueFocusProps extends React.HTMLAttributes<HTMLDivElement> {
  sentence?: string
  borderColor?: string
  intervalMs?: number
}

/** Word-by-word focal framing display that sharpens the active token with corner brackets while softening neighbors. */
export function TrueFocus({
  sentence = "Design Systems At Scale",
  borderColor = "#38bdf8",
  intervalMs = 1700,
  className,
  ...props
}: TrueFocusProps) {
  const words = sentence.split(" ").filter(Boolean)
  const [active, setActive] = React.useState(0)
  const [hovered, setHovered] = React.useState<number | null>(null)

  React.useEffect(() => {
    if (hovered !== null || words.length < 2) return
    const timer = window.setInterval(() => setActive((i) => (i + 1) % words.length), intervalMs)
    return () => window.clearInterval(timer)
  }, [hovered, words.length, intervalMs])

  const current = hovered ?? active

  return (
    <div
      className={["flex flex-wrap items-center justify-center gap-3 p-4 select-none", className].filter(Boolean).join(" ")}
      {...props}
    >
      {words.map((word, idx) => {
        const focused = idx === current
        return (
          <span
            key={`${word}-${idx}`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className="relative cursor-pointer px-2 py-1 text-xl font-extrabold tracking-tight transition-all duration-300 sm:text-2xl"
            style={{
              filter: focused ? "blur(0px)" : "blur(2.5px)",
              opacity: focused ? 1 : 0.45,
            }}
          >
            {word}
            {focused ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-md border-2"
                style={{ borderColor }}
              />
            ) : null}
          </span>
        )
      })}
    </div>
  )
}
