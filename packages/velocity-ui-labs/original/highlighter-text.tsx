"use client"

import * as React from "react"

export type HighlighterVariant = "underline" | "box" | "marker" | "shimmer"

export interface HighlighterTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: HighlighterVariant
  color?: string
  children: React.ReactNode
}

/** Expressive text emphasis inline component with hand-drawn underline, marker sweep, corner bracket box and shimmer sheen. */
export function HighlighterText({
  variant = "underline",
  color = "#38bdf8",
  className,
  children,
  ...props
}: HighlighterTextProps) {
  if (variant === "box") {
    return (
      <span
        className={[
          "relative inline-block rounded-md border px-2 py-0.5 font-semibold",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ borderColor: color, backgroundColor: `${color}15` }}
        {...props}
      >
        {children}
      </span>
    )
  }

  if (variant === "marker") {
    return (
      <span
        className={["relative inline-block px-1.5 font-semibold", className].filter(Boolean).join(" ")}
        style={{
          background: `linear-gradient(105deg, transparent 2%, ${color}40 6%, ${color}55 94%, transparent 98%)`,
          borderRadius: "4px",
        }}
        {...props}
      >
        {children}
      </span>
    )
  }

  if (variant === "shimmer") {
    return (
      <span
        className={[
          "inline-block bg-clip-text font-bold text-transparent",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          backgroundImage: `linear-gradient(110deg, #64748b 25%, ${color} 48%, #f8fafc 50%, ${color} 52%, #64748b 75%)`,
          backgroundSize: "240% 100%",
          animation: "vui-text-shimmer 2.8s linear infinite",
        }}
        {...props}
      >
        {children}
        <style>{`@keyframes vui-text-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -40% 0; } }`}</style>
      </span>
    )
  }

  return (
    <span className={["relative inline-block font-semibold", className].filter(Boolean).join(" ")} {...props}>
      <span>{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 h-2 w-full overflow-visible"
      >
        <path
          d="M2 8 Q 45 2, 118 7"
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
