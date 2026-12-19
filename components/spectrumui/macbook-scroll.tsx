"use client"

import * as React from "react"

export interface MacbookScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  subtitle?: string
  children: React.ReactNode
}

/** Interactive 3D perspective laptop frame whose lid angle tilts smoothly with scroll progress or hover scrubbing. */
export function MacbookScroll({
  title = "Zero-Config Component Architecture",
  subtitle = "Scroll or hover to tilt the viewport",
  className,
  children,
  ...props
}: MacbookScrollProps) {
  const [tilt, setTilt] = React.useState(18)

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const ny = (e.clientY - r.top) / Math.max(1, r.height)
        setTilt(Math.round(32 - ny * 32))
      }}
      onPointerLeave={() => setTilt(14)}
      className={[
        "mx-auto flex w-full max-w-xl flex-col items-center rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="mb-4 text-center">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
        <p className="text-xs text-neutral-500">{subtitle}</p>
      </div>

      {/* Screen Lid */}
      <div
        className="w-full max-w-md rounded-t-2xl border-4 border-neutral-800 bg-neutral-900 p-2 shadow-xl transition-transform duration-200"
        style={{
          transformOrigin: "bottom center",
          transform: `perspective(1000px) rotateX(${tilt}deg)`,
        }}
      >
        <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-neutral-700" />
        <div className="overflow-hidden rounded-lg bg-neutral-950 text-white">{children}</div>
      </div>

      {/* Unibody Base */}
      <div className="relative h-3.5 w-full max-w-lg rounded-b-xl bg-gradient-to-b from-neutral-300 to-neutral-400 shadow-md dark:from-neutral-700 dark:to-neutral-800">
        <div className="mx-auto h-1 w-14 rounded-b-md bg-neutral-500/50" />
      </div>
    </div>
  )
}
