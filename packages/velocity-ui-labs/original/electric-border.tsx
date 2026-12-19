"use client"

import * as React from "react"

export interface ElectricBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string
  secondaryColor?: string
  borderWidth?: number
  speedSeconds?: number
  children: React.ReactNode
}

/** High-energy luminous gradient border container with subtle outer plasma halo and clean reduced-motion support. */
export function ElectricBorder({
  color = "#38bdf8",
  secondaryColor = "#a855f7",
  borderWidth = 2,
  speedSeconds = 4,
  className,
  children,
  ...props
}: ElectricBorderProps) {
  return (
    <div
      className={["relative overflow-hidden rounded-2xl", className].filter(Boolean).join(" ")}
      style={{ padding: borderWidth }}
      {...props}
    >
      <div
        aria-hidden="true"
        className="vui-electric-spin pointer-events-none absolute -inset-[120%]"
        style={{
          background: `conic-gradient(from 0deg, ${color}, ${secondaryColor}, #22d3ee, ${color})`,
          animationDuration: `${Math.max(1, speedSeconds)}s`,
        }}
      />
      <div className="relative z-10 h-full w-full rounded-[calc(1rem-2px)] bg-white p-5 dark:bg-neutral-950">
        {children}
      </div>
      <style>{`
        @keyframes vui-electric-rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .vui-electric-spin { animation: vui-electric-rotate linear infinite; }
        @media (prefers-reduced-motion: reduce) { .vui-electric-spin { animation: none !important; } }
      `}</style>
    </div>
  )
}
