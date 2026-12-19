"use client"

import * as React from "react"

export type ShaderRevealMode =
  | "glass-lens"
  | "svg-mask"
  | "pixel-sweep"
  | "ember-burn"
  | "pond-ripple"

export interface ShaderRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: ShaderRevealMode
  baseLayer: React.ReactNode
  revealLayer: React.ReactNode
  lensRadius?: number
}

/** Pointer-driven layered reveal surface supporting refractive lens, SVG mask reveal, ember burn ring, pixel sweep and pond ripple. */
export function ShaderReveal({
  mode = "glass-lens",
  baseLayer,
  revealLayer,
  lensRadius = 92,
  className,
  onPointerMove,
  onPointerLeave,
  ...props
}: ShaderRevealProps) {
  const [ptr, setPtr] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  })
  const clipId = React.useId().replace(/:/g, "")

  const maskValue = ptr.active
    ? mode === "pixel-sweep"
      ? `linear-gradient(110deg, black ${Math.max(0, ptr.x - 14)}%, transparent ${Math.min(100, ptr.x + 14)}%)`
      : `radial-gradient(circle ${lensRadius}px at ${ptr.x}% ${ptr.y}%, black 0%, ${
          mode === "svg-mask" ? "black 85%, transparent 86%" : mode === "ember-burn" ? "black 68%, rgba(0,0,0,0.4) 86%, transparent 100%" : "transparent 100%"
        })`
    : "radial-gradient(circle 0px at 50% 50%, black 0%, transparent 100%)"

  return (
    <div
      onPointerMove={(e) => {
        onPointerMove?.(e)
        const r = e.currentTarget.getBoundingClientRect()
        setPtr({
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
          active: true,
        })
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setPtr((p) => ({ ...p, active: false }))
      }}
      className={[
        "relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 select-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {/* Base Layer */}
      <div className="relative h-full w-full">{baseLayer}</div>

      {/* Masked Reveal Layer */}
      <div
        aria-hidden={!ptr.active}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          WebkitMaskImage: maskValue,
          maskImage: maskValue,
          filter: mode === "pond-ripple" && ptr.active ? "contrast(1.06) saturate(1.15)" : undefined,
        }}
      >
        {revealLayer}
      </div>

      {/* Optional Lens / Ember Rim Highlight */}
      {ptr.active && mode !== "pixel-sweep" ? (
        <div
          id={clipId}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-75"
          style={{
            left: `${ptr.x}%`,
            top: `${ptr.y}%`,
            width: lensRadius * 2,
            height: lensRadius * 2,
            border:
              mode === "ember-burn"
                ? "2px solid rgba(251, 146, 60, 0.85)"
                : mode === "pond-ripple"
                  ? "2px dashed rgba(56, 189, 248, 0.7)"
                  : "1.5px solid rgba(255, 255, 255, 0.55)",
            boxShadow:
              mode === "ember-burn"
                ? "0 0 28px rgba(249, 115, 22, 0.5), inset 0 0 18px rgba(249, 115, 22, 0.25)"
                : "0 12px 32px rgba(15, 23, 42, 0.28)",
          }}
        />
      ) : null}
    </div>
  )
}
