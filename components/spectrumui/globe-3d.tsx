"use client"

import * as React from "react"

export interface GlobeMarker {
  id: string
  label: string
  lat: number
  lng: number
  color?: string
}

export interface GlobeArc {
  from: [number, number]
  to: [number, number]
  color?: string
}

export interface Globe3DProps extends React.HTMLAttributes<HTMLDivElement> {
  markers?: GlobeMarker[]
  arcs?: GlobeArc[]
  dotColor?: string
  glowColor?: string
  speed?: number
  interactive?: boolean
  size?: number
}

const DEFAULT_MARKERS: GlobeMarker[] = [
  { id: "sf", label: "San Francisco", lat: 37.77, lng: -122.41 },
  { id: "lon", label: "London", lat: 51.5, lng: -0.12 },
  { id: "tok", label: "Tokyo", lat: 35.67, lng: 139.65 },
  { id: "blr", label: "Bengaluru", lat: 12.97, lng: 77.59 },
  { id: "syd", label: "Sydney", lat: -33.86, lng: 151.2 },
]

const DEFAULT_ARCS: GlobeArc[] = [
  { from: [37.77, -122.41], to: [51.5, -0.12], color: "#38bdf8" },
  { from: [51.5, -0.12], to: [12.97, 77.59], color: "#a855f7" },
  { from: [12.97, 77.59], to: [35.67, 139.65], color: "#34d399" },
]

function latLngToVec(lat: number, lng: number) {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lng + 180) * Math.PI) / 180
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  }
}

/** Interactive Canvas2D 3D dotted globe with city pins, flowing geodesic flight arcs and drag-to-spin momentum. */
export function Globe3D({
  markers = DEFAULT_MARKERS,
  arcs = DEFAULT_ARCS,
  dotColor = "#38bdf8",
  glowColor = "#a855f7",
  speed = 0.35,
  interactive = true,
  size = 300,
  className,
  style,
  ...props
}: Globe3DProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const rot = React.useRef({ yaw: 0.3, pitch: 0.28, dragging: false, lx: 0, ly: 0, vx: 0 })

  React.useEffect(() => {
    const cv = canvas.current
    if (!cv) return
    const ctx = cv.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let visible = true
    let time = 0
    let last = 0

    const dots = Array.from({ length: 340 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 340)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      return {
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.cos(phi),
        z: Math.sin(theta) * Math.sin(phi),
      }
    })

    const project = (v: { x: number; y: number; z: number }, cx: number, cy: number, r: number) => {
      const cosY = Math.cos(rot.current.yaw)
      const sinY = Math.sin(rot.current.yaw)
      const cosP = Math.cos(rot.current.pitch)
      const sinP = Math.sin(rot.current.pitch)
      const x1 = v.x * cosY - v.z * sinY
      const z1 = v.z * cosY + v.x * sinY
      const y2 = v.y * cosP - z1 * sinP
      const z2 = z1 * cosP + v.y * sinP
      return { sx: cx + x1 * r, sy: cy - y2 * r, z: z2 }
    }

    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      if (cv.width !== Math.round(size * dpr)) {
        cv.width = Math.round(size * dpr)
        cv.height = Math.round(size * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)

      if (!rot.current.dragging) {
        rot.current.yaw += (speed * 0.008) + rot.current.vx * 0.01
        rot.current.vx *= 0.94
      }

      const cx = size * 0.5
      const cy = size * 0.5
      const rad = size * 0.39

      // Outer atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, rad * 0.65, cx, cy, rad * 1.15)
      halo.addColorStop(0, "transparent")
      halo.addColorStop(0.75, `${dotColor}22`)
      halo.addColorStop(1, "transparent")
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, rad * 1.15, 0, Math.PI * 2)
      ctx.fill()

      // Latitude / dot surface
      for (const d of dots) {
        const p = project(d, cx, cy, rad)
        if (p.z < -0.1) continue
        ctx.fillStyle = dotColor
        ctx.globalAlpha = 0.16 + Math.max(0, p.z) * 0.55
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, 1.1 + Math.max(0, p.z) * 0.8, 0, Math.PI * 2)
        ctx.fill()
      }

      // Flight arcs
      for (let aIdx = 0; aIdx < arcs.length; aIdx++) {
        const arc = arcs[aIdx]
        const v0 = latLngToVec(arc.from[0], arc.from[1])
        const v1 = latLngToVec(arc.to[0], arc.to[1])
        ctx.beginPath()
        let started = false
        for (let s = 0; s <= 24; s++) {
          const u = s / 24
          const lift = 1 + Math.sin(u * Math.PI) * 0.24
          const vx = (v0.x * (1 - u) + v1.x * u)
          const vy = (v0.y * (1 - u) + v1.y * u)
          const vz = (v0.z * (1 - u) + v1.z * u)
          const norm = Math.hypot(vx, vy, vz) || 1
          const pt = project({ x: (vx / norm) * lift, y: (vy / norm) * lift, z: (vz / norm) * lift }, cx, cy, rad)
          if (pt.z < -0.05) {
            started = false
            continue
          }
          if (!started) {
            ctx.moveTo(pt.sx, pt.sy)
            started = true
          } else {
            ctx.lineTo(pt.sx, pt.sy)
          }
        }
        ctx.strokeStyle = arc.color || glowColor
        ctx.globalAlpha = 0.72
        ctx.lineWidth = 1.6
        ctx.stroke()

        // Traveling pulse dot along arc
        const pulseU = (time * 0.45 + aIdx * 0.33) % 1
        const pvx = v0.x * (1 - pulseU) + v1.x * pulseU
        const pvy = v0.y * (1 - pulseU) + v1.y * pulseU
        const pvz = v0.z * (1 - pulseU) + v1.z * pulseU
        const pnorm = Math.hypot(pvx, pvy, pvz) || 1
        const plift = 1 + Math.sin(pulseU * Math.PI) * 0.24
        const pp = project({ x: (pvx / pnorm) * plift, y: (pvy / pnorm) * plift, z: (pvz / pnorm) * plift }, cx, cy, rad)
        if (pp.z > 0) {
          ctx.beginPath()
          ctx.arc(pp.sx, pp.sy, 2.8, 0, Math.PI * 2)
          ctx.fillStyle = "#ffffff"
          ctx.globalAlpha = 0.95
          ctx.fill()
        }
      }

      // City markers & labels
      ctx.font = "600 10px ui-sans-serif, system-ui, sans-serif"
      for (const m of markers) {
        const pt = project(latLngToVec(m.lat, m.lng), cx, cy, rad)
        if (pt.z <= 0.05) continue
        ctx.globalAlpha = Math.min(1, pt.z * 1.3)
        ctx.fillStyle = m.color || "#34d399"
        ctx.beginPath()
        ctx.arc(pt.sx, pt.sy, 3.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#e2e8f0"
        ctx.fillText(m.label, pt.sx + 6, pt.sy + 3)
      }
      ctx.globalAlpha = 1
    }

    const tick = (now: number) => {
      if (last) time += Math.min(48, now - last) * 0.001
      last = now
      draw()
      frame = visible && !reduced.matches ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !reduced.matches && !frame) frame = requestAnimationFrame(tick)
      else if (!visible && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    io.observe(cv)
    draw()
    if (!reduced.matches) frame = requestAnimationFrame(tick)
    return () => {
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [markers, arcs, dotColor, glowColor, speed, size])

  return (
    <div
      className={[
        "relative mx-auto flex items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-950 p-3 select-none cursor-grab active:cursor-grabbing",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ width: size + 24, height: size + 24, ...style }}
      onPointerDown={(e) => {
        if (!interactive) return
        rot.current.dragging = true
        rot.current.lx = e.clientX
        rot.current.ly = e.clientY
      }}
      onPointerMove={(e) => {
        if (!interactive || !rot.current.dragging) return
        const dx = e.clientX - rot.current.lx
        const dy = e.clientY - rot.current.ly
        rot.current.lx = e.clientX
        rot.current.ly = e.clientY
        rot.current.yaw += dx * 0.01
        rot.current.pitch = Math.max(-1.1, Math.min(1.1, rot.current.pitch + dy * 0.01))
        rot.current.vx = dx * 0.25
      }}
      onPointerUp={() => {
        rot.current.dragging = false
      }}
      onPointerLeave={() => {
        rot.current.dragging = false
      }}
      {...props}
    >
      <canvas ref={canvas} style={{ width: size, height: size }} />
    </div>
  )
}
