"use client"

import * as React from "react"

export interface CircularTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  size?: number
  durationSeconds?: number
}

/** Continuous circular SVG path typography stamp with hover acceleration and clean center badge slot. */
export function CircularText({
  text = "VELOCITY UI • OPEN SOURCE COMPONENTS • ",
  size = 164,
  durationSeconds = 14,
  className,
  children,
  ...props
}: CircularTextProps) {
  const pathId = React.useId().replace(/:/g, "")

  return (
    <div
      className={["relative inline-flex items-center justify-center select-none", className].filter(Boolean).join(" ")}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        viewBox="0 0 120 120"
        className="vui-circ-svg size-full"
        style={{ animationDuration: `${Math.max(3, durationSeconds)}s` }}
      >
        <defs>
          <path id={pathId} d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-neutral-800 text-[9px] font-bold uppercase tracking-[0.2em] dark:fill-neutral-200">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      {children ? <div className="absolute inset-0 flex items-center justify-center">{children}</div> : null}
      <style>{`
        @keyframes vui-circ-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .vui-circ-svg { animation: vui-circ-spin linear infinite; }
        .vui-circ-svg:hover { animation-duration: 5s !important; }
        @media (prefers-reduced-motion: reduce) { .vui-circ-svg { animation: none !important; } }
      `}</style>
    </div>
  )
}
