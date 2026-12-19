"use client"

import * as React from "react"

export interface BorderBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  duration?: number
  delay?: number
  colorFrom?: string
  colorTo?: string
  borderWidth?: number
  reverse?: boolean
  paused?: boolean
}

/** Animated luminous light beam tracing smoothly around the rounded border of its parent container. */
export function BorderBeam({
  duration = 6,
  delay = 0,
  colorFrom = "#38bdf8",
  colorTo = "#a855f7",
  borderWidth = 1.5,
  reverse = false,
  paused = false,
  className,
  style,
  ...props
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 rounded-[inherit]", className].filter(Boolean).join(" ")}
      style={{
        padding: borderWidth,
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        ...style,
      }}
      {...props}
    >
      <div
        className="vui-border-beam-rotor absolute -inset-[100%]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 260deg, ${colorFrom} 310deg, ${colorTo} 345deg, transparent 360deg)`,
          animationDuration: `${Math.max(1, duration)}s`,
          animationDelay: `${delay}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: paused ? "paused" : "running",
        }}
      />
      <style>{`
        @keyframes vui-border-beam-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .vui-border-beam-rotor { animation-name: vui-border-beam-spin; animation-timing-function: linear; animation-iteration-count: infinite; }
        @media (prefers-reduced-motion: reduce) { .vui-border-beam-rotor { animation: none !important; } }
      `}</style>
    </div>
  )
}
