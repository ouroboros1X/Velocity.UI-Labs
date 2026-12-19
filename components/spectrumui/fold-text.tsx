"use client"

import * as React from "react"

export interface FoldTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  duration?: number
  stagger?: number
  replayKey?: number
}

/** Reveals each line with a restrained, paper-like 3D unfolding motion. */
export function FoldText({
  text,
  duration = 720,
  stagger = 110,
  replayKey = 0,
  className = "",
  ...props
}: FoldTextProps) {
  const root = React.useRef<HTMLSpanElement>(null)
  const [revealed, setRevealed] = React.useState(false)
  const lines = text.split("\n")

  React.useEffect(() => {
    const node = root.current
    if (!node) return
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setRevealed(true)
      return
    }
    setRevealed(false)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        requestAnimationFrame(() => setRevealed(true))
        observer.disconnect()
      }
    }, { threshold: 0.15 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [replayKey])

  return (
    <span {...props} ref={root} data-velocity-fold-text="" className={`block ${className}`} aria-label={text.replaceAll("\n", " ")}>
      <style>{`@media(prefers-reduced-motion:reduce){[data-velocity-fold-text] span{transition:none!important;opacity:1!important;transform:none!important}}`}</style>
      {lines.map((line, index) => (
        <span
          key={`${replayKey}-${index}`}
          aria-hidden="true"
          className="block origin-top"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "perspective(900px) rotateX(0deg) translateY(0)" : "perspective(900px) rotateX(-78deg) translateY(.28em)",
            transformOrigin: "top center",
            transition: `opacity ${duration}ms ease, transform ${duration}ms cubic-bezier(.2,.75,.25,1)`,
            transitionDelay: revealed ? `${index * stagger}ms` : "0ms",
            backfaceVisibility: "hidden",
            whiteSpace: "pre-wrap",
          }}
        >{line || "\u00a0"}</span>
      ))}
    </span>
  )
}
