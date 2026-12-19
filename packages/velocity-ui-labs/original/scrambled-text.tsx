"use client"

import * as React from "react"

export interface ScrambledTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  text: string
  charset?: string
}

/** Interactive text line that scrambles hovered characters before resolving back cleanly. */
export function ScrambledText({
  text,
  charset = "!@#$%^&*0123456789ABCDEF",
  className,
  ...props
}: ScrambledTextProps) {
  const [rendered, setRendered] = React.useState(text)
  const timerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    setRendered(text)
  }, [text])

  const trigger = () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    let tick = 0
    timerRef.current = window.setInterval(() => {
      tick += 0.6
      setRendered(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < tick ? ch : charset[(i * 7 + Math.floor(tick * 5)) % charset.length]))
          .join("")
      )
      if (tick >= text.length && timerRef.current) {
        window.clearInterval(timerRef.current)
        setRendered(text)
      }
    }, 28)
  }

  return (
    <p
      onMouseEnter={trigger}
      onFocus={trigger}
      tabIndex={0}
      className={[
        "cursor-pointer font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {rendered}
    </p>
  )
}
