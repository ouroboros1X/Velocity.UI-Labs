"use client"

import * as React from "react"

export interface FuzzyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  intensity?: number
}

/** Static-interference fuzzy typography with subtle horizontal jitter and chromatic blur on hover. */
export function FuzzyText({ text, intensity = 2, className, ...props }: FuzzyTextProps) {
  const [hover, setHover] = React.useState(false)

  return (
    <span
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={[
        "inline-block cursor-default font-mono text-2xl font-black tracking-tight text-neutral-900 transition-all duration-150 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        filter: hover ? `blur(${Math.max(0.5, intensity * 0.5)}px)` : "blur(0.4px)",
        textShadow: hover
          ? `${intensity}px 0 0 rgba(56,189,248,0.65), -${intensity}px 0 0 rgba(244,63,94,0.65)`
          : "1px 0 0 rgba(56,189,248,0.3)",
      }}
      {...props}
    >
      {text}
    </span>
  )
}
