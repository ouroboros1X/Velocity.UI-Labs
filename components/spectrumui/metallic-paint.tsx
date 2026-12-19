"use client"

import * as React from "react"

export interface MetallicPaintProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  children?: React.ReactNode
}

/** Liquid brushed-chrome emblem and surface with animated specular sheen bands. */
export function MetallicPaint({ label = "VELOCITY", className, children, ...props }: MetallicPaintProps) {
  return (
    <div
      className={[
        "relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-neutral-300/60 px-7 py-4 shadow-md dark:border-neutral-700/60",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: "linear-gradient(125deg, #cbd5e1 0%, #f8fafc 22%, #64748b 45%, #f1f5f9 68%, #475569 100%)",
        backgroundSize: "240% 240%",
        animation: "vui-metal-flow 6s ease-in-out infinite",
      }}
      {...props}
    >
      <span className="text-base font-black tracking-[0.22em] text-neutral-900 drop-shadow-xs">
        {children ?? label}
      </span>
      <style>{`
        @keyframes vui-metal-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style*="vui-metal-flow"] { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
