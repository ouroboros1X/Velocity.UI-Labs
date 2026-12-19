"use client"

import * as React from "react"

export interface PixelTransitionProps extends React.HTMLAttributes<HTMLDivElement> {
  firstContent: React.ReactNode
  secondContent: React.ReactNode
  gridSize?: number
  pixelColor?: string
}

/** Staggered pixel-block mosaic transition swapping between two content panels on click or hover. */
export function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 6,
  pixelColor = "#38bdf8",
  className,
  ...props
}: PixelTransitionProps) {
  const [swapped, setSwapped] = React.useState(false)
  const [animating, setAnimating] = React.useState(false)
  const cells = gridSize * gridSize

  const toggle = () => {
    setAnimating(true)
    window.setTimeout(() => setSwapped((s) => !s), 220)
    window.setTimeout(() => setAnimating(false), 520)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          toggle()
        }
      }}
      className={[
        "relative mx-auto h-52 w-full max-w-md cursor-pointer select-none overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="h-full w-full">{swapped ? secondContent : firstContent}</div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)`, gridTemplateRows: `repeat(${gridSize}, 1fr)` }}
      >
        {Array.from({ length: cells }, (_, i) => (
          <div
            key={i}
            className="transition-opacity duration-200"
            style={{
              backgroundColor: pixelColor,
              transitionDelay: `${((i * 19) % cells) * 6}ms`,
              opacity: animating ? 1 : 0,
            }}
          />
        ))}
      </div>
    </div>
  )
}
