"use client"

import * as React from "react"

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean
  pauseOnHover?: boolean
  vertical?: boolean
  repeat?: number
  duration?: number
  gap?: string
  fadeEdges?: boolean
  children: React.ReactNode
}

/** Infinite seamless CSS marquee supporting horizontal/vertical tracks, edge masks and pause-on-hover. */
export function Marquee({
  reverse = false,
  pauseOnHover = true,
  vertical = false,
  repeat = 3,
  duration = 22,
  gap = "1rem",
  fadeEdges = true,
  className,
  style,
  children,
  ...props
}: MarqueeProps) {
  const copies = Math.max(2, Math.min(6, Math.round(repeat)))

  return (
    <div
      className={[
        "vui-marquee group relative flex overflow-hidden",
        vertical ? "flex-col" : "flex-row",
        pauseOnHover ? "vui-marquee--pausable" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        gap,
        ["--vui-marquee-gap" as string]: gap,
        ["--vui-marquee-duration" as string]: `${Math.max(4, duration)}s`,
        ...(fadeEdges
          ? {
              WebkitMaskImage: vertical
                ? "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)"
                : "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              maskImage: vertical
                ? "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)"
                : "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }
          : {}),
        ...style,
      }}
      {...props}
    >
      {Array.from({ length: copies }, (_, idx) => (
        <div
          key={idx}
          aria-hidden={idx > 0 || undefined}
          className={[
            "vui-marquee-track flex shrink-0 justify-around",
            vertical ? "flex-col" : "flex-row",
          ].join(" ")}
          style={{
            gap,
            animationName: vertical ? "vui-marquee-y" : "vui-marquee-x",
            animationDuration: "var(--vui-marquee-duration, 22s)",
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          {children}
        </div>
      ))}
      <style>{`
        @keyframes vui-marquee-x { from { transform: translateX(0); } to { transform: translateX(calc(-100% - var(--vui-marquee-gap, 1rem))); } }
        @keyframes vui-marquee-y { from { transform: translateY(0); } to { transform: translateY(calc(-100% - var(--vui-marquee-gap, 1rem))); } }
        .vui-marquee--pausable:hover .vui-marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .vui-marquee-track { animation: none !important; } }
      `}</style>
    </div>
  )
}
