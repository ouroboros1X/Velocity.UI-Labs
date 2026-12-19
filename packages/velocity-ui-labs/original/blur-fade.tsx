"use client"

import * as React from "react"

export interface BlurFadeProps extends React.HTMLAttributes<HTMLDivElement> {
  delayMs?: number
  durationMs?: number
  offsetY?: number
  blurPx?: number
  inViewOnly?: boolean
  children: React.ReactNode
}

/** Intersection-observed blur, opacity and vertical translation entrance wrapper respecting reduced-motion preferences. */
export function BlurFade({
  delayMs = 0,
  durationMs = 500,
  offsetY = 12,
  blurPx = 8,
  inViewOnly = true,
  className,
  style,
  children,
  ...props
}: BlurFadeProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(!inViewOnly)

  React.useEffect(() => {
    if (!inViewOnly || !ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [inViewOnly])

  return (
    <div
      ref={ref}
      className={["transition-all ease-out", className].filter(Boolean).join(" ")}
      style={{
        transitionDuration: `${durationMs}ms`,
        transitionDelay: `${delayMs}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : `translateY(${offsetY}px)`,
        filter: visible ? "blur(0px)" : `blur(${blurPx}px)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}
