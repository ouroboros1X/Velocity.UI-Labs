"use client"

import * as React from "react"

export interface ScrollVelocityProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string
  baseVelocity?: number
  rows?: number
}

/** Kinetic multi-row horizontal ticker whose speed and direction subtly boost in response to page scroll velocity. */
export function ScrollVelocity({
  text,
  baseVelocity = 40,
  rows = 2,
  className,
  ...props
}: ScrollVelocityProps) {
  const trackRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const state = React.useRef({ x: 0, lastScrollY: 0, boost: 0 })

  React.useEffect(() => {
    state.current.lastScrollY = window.scrollY
    let frame = 0
    let last = performance.now()
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    const onScroll = () => {
      const y = window.scrollY
      const dy = y - state.current.lastScrollY
      state.current.lastScrollY = y
      state.current.boost = Math.max(-220, Math.min(220, dy * 6))
    }

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) * 0.001)
      last = now
      state.current.boost *= 0.92
      state.current.x = (state.current.x + (baseVelocity + state.current.boost) * dt) % 50
      trackRefs.current.forEach((el, idx) => {
        if (!el) return
        const dir = idx % 2 === 0 ? -1 : 1
        const shift = ((state.current.x * dir) % 50 + 50) % 50
        el.style.transform = `translate3d(-${shift}%, 0, 0)`
      })
      if (!reduced.matches) frame = requestAnimationFrame(step)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    if (!reduced.matches) frame = requestAnimationFrame(step)
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [baseVelocity])

  return (
    <div
      className={[
        "w-full space-y-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white py-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {Array.from({ length: Math.max(1, Math.min(4, rows)) }, (_, rowIdx) => (
        <div key={rowIdx} className="overflow-hidden whitespace-nowrap">
          <div
            ref={(el) => {
              trackRefs.current[rowIdx] = el
            }}
            className="inline-flex will-change-transform"
          >
            {Array.from({ length: 8 }, (_, k) => (
              <span
                key={k}
                className="mx-4 text-xl font-extrabold uppercase tracking-tight text-neutral-800 dark:text-neutral-200 sm:text-2xl"
              >
                {text} ·
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
