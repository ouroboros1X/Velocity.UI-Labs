"use client"
import * as React from "react"
export interface NoiseOverlayProps {
  texture?: "film" | "paper" | "static"
  opacity?: number
  animated?: boolean
  seed?: number
  blendMode?: React.CSSProperties["mixBlendMode"]
  className?: string
}
/** Place inside a positioned container to add a decorative texture. */
export function NoiseOverlay({ texture = "film", opacity = 0.18, animated = false, seed = 7, blendMode = "soft-light", className = "" }: NoiseOverlayProps) {
  const id = React.useId().replace(/:/g, "")
  const [tick, setTick] = React.useState(0)
  React.useEffect(() => {
    if (!animated) return
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    let timer: ReturnType<typeof setInterval> | undefined
    const update = () => {
      clearInterval(timer)
      if (!media.matches) timer = setInterval(() => setTick(t => (t + 1) % 100), 120)
    }
    update()
    media.addEventListener("change", update)
    return () => { clearInterval(timer); media.removeEventListener("change", update) }
  }, [animated])
  return <svg aria-hidden="true" focusable="false" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} style={{ opacity: Math.max(0, Math.min(1, opacity)), mixBlendMode: blendMode }}>
    <defs><filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type={texture === "paper" ? "fractalNoise" : "turbulence"} baseFrequency={texture === "paper" ? ".08 .6" : texture === "static" ? ".4" : ".85"} numOctaves={texture === "paper" ? 3 : 1} seed={seed + (animated ? tick : 0)} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter></defs>
    <rect width="100%" height="100%" filter={`url(#${id})`} />
  </svg>
}
