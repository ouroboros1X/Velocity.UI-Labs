"use client"

import * as React from "react"

export interface WaterDropButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

/** Organic liquid-pill button featuring glossy specular top sheen and tactile elastic hover/press curves. */
export function WaterDropButton({ className, children, ...props }: WaterDropButtonProps) {
  return (
    <button
      type="button"
      className={[
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-sky-400 to-sky-600 px-6 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_-6px_rgba(14,165,233,0.65),inset_0_1px_1px_rgba(255,255,255,0.75)] transition-all duration-300 hover:scale-x-105 hover:scale-y-95 active:scale-95",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-1 h-2 rounded-full bg-white/40 blur-[1px]"
      />
      <span className="relative z-10">{children}</span>
    </button>
  )
}
