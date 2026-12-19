"use client"

import * as React from "react"

export interface ProgressiveBlurProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: "top" | "bottom" | "left" | "right"
  height?: string
  blurLayers?: number
  maxBlur?: number
}

/** Multi-step directional backdrop blur gradient overlay for smooth scroll edges and media captions. */
export function ProgressiveBlur({
  position = "bottom",
  height = "38%",
  blurLayers = 6,
  maxBlur = 14,
  className,
  style,
  ...props
}: ProgressiveBlurProps) {
  const count = Math.max(2, Math.min(10, Math.round(blurLayers)))
  const isVertical = position === "top" || position === "bottom"

  const dir =
    position === "top"
      ? "to top"
      : position === "bottom"
        ? "to bottom"
        : position === "left"
          ? "to left"
          : "to right"

  const anchorStyle: React.CSSProperties =
    position === "top"
      ? { top: 0, left: 0, right: 0, height }
      : position === "bottom"
        ? { bottom: 0, left: 0, right: 0, height }
        : position === "left"
          ? { top: 0, bottom: 0, left: 0, width: height }
          : { top: 0, bottom: 0, right: 0, width: height }

  return (
    <div
      aria-hidden="true"
      className={["pointer-events-none absolute z-10", className].filter(Boolean).join(" ")}
      style={{ ...anchorStyle, ...style }}
      {...props}
    >
      {Array.from({ length: count }, (_, idx) => {
        const start = (idx / count) * 100
        const mid = ((idx + 1) / count) * 100
        const blur = ((idx + 1) / count) * maxBlur
        const mask = `linear-gradient(${dir}, rgba(0,0,0,0) ${start}%, rgba(0,0,0,1) ${mid}%)`
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: `blur(${blur.toFixed(1)}px)`,
              WebkitBackdropFilter: `blur(${blur.toFixed(1)}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
              ...(isVertical ? {} : {}),
            }}
          />
        )
      })}
    </div>
  )
}
