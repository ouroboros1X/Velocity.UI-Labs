"use client"

import * as React from "react"

export interface EchoTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  echoes?: number
  distance?: number
  duration?: number
  color?: string
  replayKey?: number
}

/** Staggers translucent word echoes inward until they resolve into one title. */
export function EchoText({ text, echoes = 5, distance = 0.42, duration = 850, color = "#f97316", replayKey = 0, className = "", ...props }: EchoTextProps) {
  const [settled, setSettled] = React.useState(false)
  const count = Math.max(1, Math.min(8, echoes))
  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) { setSettled(true); return }
    setSettled(false)
    const frame = requestAnimationFrame(() => setSettled(true))
    return () => cancelAnimationFrame(frame)
  }, [replayKey])
  return <span {...props} data-velocity-echo-text="" className={`relative inline-grid ${className}`} aria-label={text}>
    <style>{`@media(prefers-reduced-motion:reduce){[data-velocity-echo-text] span{transition:none!important}}`}</style>
    {Array.from({ length: count }, (_, index) => {
      const layer = count - index
      const direction = index % 2 === 0 ? 1 : -1
      return <span key={`${replayKey}-${index}`} aria-hidden="true" className="col-start-1 row-start-1" style={{
        color: index === 0 ? "currentColor" : color,
        opacity: settled ? (index === 0 ? 1 : 0) : (1 - index / (count + 1)) * 0.52,
        transform: settled ? "translate3d(0,0,0) scale(1)" : `translate3d(${direction * layer * distance}em,${(index % 3 - 1) * layer * distance * 0.55}em,0) scale(${1 + layer * 0.025})`,
        filter: settled ? "blur(0)" : `blur(${Math.min(10, layer * 1.6)}px)`,
        transition: `opacity ${duration}ms ease, transform ${duration}ms cubic-bezier(.16,.72,.28,1), filter ${duration}ms ease`,
        transitionDelay: settled ? `${index * 48}ms` : "0ms",
        whiteSpace: "pre-wrap",
        pointerEvents: "none",
      }}>{text}</span>
    })}
  </span>
}
