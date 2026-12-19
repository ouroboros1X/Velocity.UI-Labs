"use client"

import * as React from "react"

export interface NeonRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<NeonRevealHandle>
  color?: string
  secondaryColor?: string
  backgroundColor?: string
  reach?: number
  intensity?: number
  feather?: number
  inset?: number
  length?: number
  mirrored?: boolean
  hum?: number
  flicker?: number
  interactive?: boolean
  intro?: boolean
  paused?: boolean
  scrollThreshold?: number
  onStart?: () => void
  onComplete?: () => void
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

export interface NeonRevealHandle {
  replay(): void
}

/** A glowing neon tube that flickers to ignition and pours colored light across foreground content. */
export function NeonReveal({
  ref,
  color = "#38bdf8",
  secondaryColor = "#a855f7",
  backgroundColor = "#070911",
  reach = 0.72,
  intensity = 1,
  feather = 0.55,
  inset = 18,
  length = 0.78,
  mirrored = false,
  hum = 0.14,
  flicker = 0.7,
  interactive = true,
  intro = true,
  paused = false,
  scrollThreshold = 0.15,
  onStart,
  onComplete,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: NeonRevealProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const [phase, setPhase] = React.useState(intro ? 0 : 1)
  const [hoverX, setHoverX] = React.useState(0.5)
  const [hovered, setHovered] = React.useState(false)
  const [epoch, setEpoch] = React.useState(0)
  const [inView, setInView] = React.useState(!intro)

  React.useImperativeHandle(
    ref,
    () => ({
      replay: () => {
        setPhase(0)
        setInView(true)
        setEpoch((v) => v + 1)
      },
    }),
    [],
  )

  React.useEffect(() => {
    const el = host.current
    if (!el || !intro) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= scrollThreshold) {
          setInView(true)
        }
      },
      { threshold: [0, scrollThreshold, 0.5] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [intro, scrollThreshold])

  React.useEffect(() => {
    if (!inView || paused) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches || !intro) {
      setPhase(1)
      onComplete?.()
      return
    }
    onStart?.()
    let frame = 0
    const start = performance.now()
    const duration = 900
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const stutter =
        flicker > 0 && t < 0.72
          ? Math.abs(Math.sin(t * 28) * Math.cos(t * 17)) > 0.35 * (1 - flicker * 0.45)
            ? 0.25 + t * 0.65
            : 0.95
          : 1
      setPhase(Math.min(1, (0.15 + t * 0.85) * stutter))
      if (t < 1) frame = requestAnimationFrame(step)
      else {
        setPhase(1)
        onComplete?.()
      }
    }
    frame = requestAnimationFrame(step)
    return () => {
      if (frame) cancelAnimationFrame(frame)
    }
  }, [inView, paused, intro, flicker, epoch, onStart, onComplete])

  const tubeWidth = `${Math.max(20, Math.min(100, length * 100))}%`
  const glowDepth = `${Math.max(25, Math.min(100, reach * 100))}%`
  const effectiveGlow = Math.max(0, Math.min(1.4, phase * intensity))
  const pointerPos = `${Math.round(hoverX * 100)}%`

  return (
    <div
      ref={host}
      className={["velocity-neon-reveal", className].filter(Boolean).join(" ")}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        setHoverX((e.clientX - r.left) / Math.max(1, r.width))
        setHovered(true)
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setHovered(false)
      }}
      style={{
        position: "relative",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        isolation: "isolate",
        minHeight: 240,
        width,
        height,
        backgroundColor,
        ...style,
      }}
      {...props}
    >
      {/* Spill light */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: effectiveGlow,
          background: `radial-gradient(ellipse ${Math.round(55 + feather * 45)}% ${glowDepth} at ${hovered ? pointerPos : "50%"} ${inset}px, ${color}55, ${secondaryColor}26 ${Math.round(45 + feather * 25)}%, transparent 80%)`,
          transition: "opacity 160ms ease-out",
        }}
      />
      {mirrored ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: effectiveGlow * 0.8,
            background: `radial-gradient(ellipse ${Math.round(55 + feather * 45)}% ${glowDepth} at ${hovered ? pointerPos : "50%"} calc(100% - ${inset}px), ${secondaryColor}4d, ${color}22 52%, transparent 80%)`,
          }}
        />
      ) : null}

      {/* Top neon tube */}
      <div
        aria-hidden="true"
        className={paused ? "" : "velocity-neon-tube"}
        style={{
          position: "absolute",
          top: inset,
          left: "50%",
          transform: "translateX(-50%)",
          width: tubeWidth,
          height: 4,
          borderRadius: 9999,
          opacity: effectiveGlow,
          background: `linear-gradient(90deg, transparent, ${color} 15%, #ffffff 50%, ${secondaryColor} 85%, transparent)`,
          boxShadow: `0 0 12px ${color}, 0 0 32px ${color}aa, 0 12px 54px ${secondaryColor}88`,
          ["--vui-neon-hum" as string]: String(Math.max(0.75, 1 - hum)),
        }}
      />
      {mirrored ? (
        <div
          aria-hidden="true"
          className={paused ? "" : "velocity-neon-tube"}
          style={{
            position: "absolute",
            bottom: inset,
            left: "50%",
            transform: "translateX(-50%)",
            width: tubeWidth,
            height: 4,
            borderRadius: 9999,
            opacity: effectiveGlow,
            background: `linear-gradient(90deg, transparent, ${secondaryColor} 15%, #ffffff 50%, ${color} 85%, transparent)`,
            boxShadow: `0 0 12px ${secondaryColor}, 0 0 32px ${secondaryColor}aa, 0 -12px 54px ${color}88`,
            ["--vui-neon-hum" as string]: String(Math.max(0.75, 1 - hum)),
          }}
        />
      ) : null}

      <div
        style={{
          position: "relative",
          zIndex: 1,
          opacity: Math.max(0.18, Math.min(1, phase)),
          filter: `brightness(${0.7 + phase * 0.35})`,
          transition: "opacity 220ms ease, filter 220ms ease",
        }}
      >
        {children}
      </div>
      <style>{`
        @keyframes velocity-neon-hum { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(var(--vui-neon-hum, 0.92)); } }
        .velocity-neon-tube { animation: velocity-neon-hum 3.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .velocity-neon-tube { animation: none; } }
      `}</style>
    </div>
  )
}
