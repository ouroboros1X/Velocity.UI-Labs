"use client"

import * as React from "react"

export interface VoiceVisualizerProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "bars" | "orb"
  state?: "idle" | "listening" | "thinking" | "speaking"
  bars?: number
  color?: string
  secondaryColor?: string
  active?: boolean
}

/** Reactive AI voice waveform bars and luminous breathing orb supporting idle, listening, thinking and speaking states. */
export function VoiceVisualizer({
  mode = "bars",
  state = "listening",
  bars = 24,
  color = "#38bdf8",
  secondaryColor = "#a855f7",
  active = true,
  className,
  style,
  ...props
}: VoiceVisualizerProps) {
  const [levels, setLevels] = React.useState<number[]>(() => Array.from({ length: bars }, (_, i) => 0.25 + ((i * 7) % 10) * 0.04))

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!active || state === "idle" || reduced.matches) {
      setLevels(Array.from({ length: bars }, (_, i) => (state === "idle" ? 0.14 : 0.32 + Math.sin(i * 0.5) * 0.18)))
      return
    }
    let frame = 0
    let t = 0
    const tick = () => {
      t += state === "speaking" ? 0.14 : state === "thinking" ? 0.09 : 0.06
      setLevels(
        Array.from({ length: bars }, (_, i) => {
          const u = i / Math.max(1, bars - 1)
          const centerEnv = Math.sin(u * Math.PI)
          const wave = Math.abs(Math.sin(t * 2.2 + i * 0.55) * 0.55 + Math.cos(t * 3.4 - i * 0.35) * 0.35)
          const amp = state === "speaking" ? 0.95 : state === "thinking" ? 0.55 : 0.7
          return Math.max(0.12, Math.min(1, 0.12 + centerEnv * wave * amp))
        }),
      )
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, state, bars])

  if (mode === "orb") {
    const avg = levels.reduce((s, v) => s + v, 0) / Math.max(1, levels.length)
    const scale = 0.92 + avg * 0.22
    return (
      <div
        aria-label={`Voice state: ${state}`}
        className={[
          "relative inline-flex size-32 items-center justify-center rounded-full",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={style}
        {...props}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full blur-xl transition-transform duration-150"
          style={{
            background: `radial-gradient(circle, ${color}88, ${secondaryColor}55, transparent 70%)`,
            transform: `scale(${scale.toFixed(3)})`,
          }}
        />
        <div
          aria-hidden="true"
          className="relative flex size-20 items-center justify-center rounded-full border border-white/30 shadow-lg transition-transform duration-150"
          style={{
            background: `radial-gradient(circle at 32% 28%, #ffffffaa, ${color} 45%, ${secondaryColor} 92%)`,
            transform: `scale(${(0.95 + avg * 0.12).toFixed(3)})`,
          }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white drop-shadow-xs">{state}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      role="status"
      aria-label={`Voice state: ${state}`}
      className={[
        "inline-flex h-16 items-center gap-1 rounded-2xl border border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
      {...props}
    >
      {levels.map((lvl, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="w-1 rounded-full transition-[height] duration-75"
          style={{
            height: `${Math.round(lvl * 42)}px`,
            background: `linear-gradient(to top, ${color}, ${secondaryColor})`,
          }}
        />
      ))}
      <span className="ml-2 text-[11px] font-medium capitalize text-neutral-500">{state}</span>
    </div>
  )
}
