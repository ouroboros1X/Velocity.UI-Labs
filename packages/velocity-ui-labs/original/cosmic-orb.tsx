"use client"

import * as React from "react"

export type CosmicOrbMode =
  | "agentic-ball"
  | "black-hole"
  | "chrome-orbit"
  | "fog-sphere"
  | "photon-knot"
  | "portal"
  | "wireframe"

export interface CosmicOrbProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  mode?: CosmicOrbMode
  primaryColor?: string
  secondaryColor?: string
  backgroundColor?: string
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

/** Interactive 3D orb canvas covering glossy agentic spheres, black-hole accretion rings, gyroscopic chrome orbits, photon knots, warp portals and wireframe spheres. */
export function CosmicOrb({
  mode = "agentic-ball",
  primaryColor = "#38bdf8",
  secondaryColor = "#a855f7",
  backgroundColor = "#04060d",
  speed = 1,
  interactive = true,
  paused = false,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onClick,
  ...props
}: CosmicOrbProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const stateRef = React.useRef({
    yaw: 0.4,
    pitch: 0.25,
    velX: 0.35,
    velY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    haloBoost: 0,
  })

  React.useEffect(() => {
    const el = host.current
    const cv = canvas.current
    if (!el || !cv) return
    const ctx = cv.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let visible = true
    let time = 0
    let last = 0
    let w = 1
    let h = 1

    const pts = Array.from({ length: 180 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 180)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      return { x: Math.cos(theta) * Math.sin(phi), y: Math.cos(phi), z: Math.sin(theta) * Math.sin(phi) }
    })

    const resize = () => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!frame) draw()
    }

    const draw = () => {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, w, h)
      const st = stateRef.current
      if (!st.dragging) {
        st.yaw += st.velX * 0.014 * speed
        st.pitch += st.velY * 0.014 * speed
        st.velX = st.velX * 0.96 + 0.35 * 0.04
        st.velY *= 0.94
      }
      if (st.haloBoost > 0.01) st.haloBoost *= 0.93
      else st.haloBoost = 0

      const cx = w * 0.5
      const cy = h * 0.5
      const rad = Math.min(w, h) * 0.33
      const t = time * speed

      if (mode === "black-hole") {
        // Photon accretion disk + dark singularity core
        for (let r = 0; r < 6; r++) {
          const rx = rad * (1.08 + r * 0.14)
          const ry = rx * (0.28 + st.pitch * 0.15)
          ctx.save()
          ctx.translate(cx, cy)
          ctx.rotate(st.yaw * 0.25 + r * 0.08)
          ctx.beginPath()
          ctx.ellipse(0, 0, rx, Math.max(12, Math.abs(ry)), 0, 0, Math.PI * 2)
          ctx.strokeStyle = r % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = 0.22 + (1 - r / 6) * 0.55
          ctx.lineWidth = 2.2 - r * 0.25
          ctx.stroke()
          ctx.restore()
        }
        const core = ctx.createRadialGradient(cx, cy, rad * 0.52, cx, cy, rad * 0.95)
        core.addColorStop(0, "#000000")
        core.addColorStop(0.68, "#020617")
        core.addColorStop(0.84, primaryColor)
        core.addColorStop(1, "transparent")
        ctx.fillStyle = core
        ctx.beginPath()
        ctx.arc(cx, cy, rad * 0.95, 0, Math.PI * 2)
        ctx.fill()
      } else if (mode === "chrome-orbit") {
        const rings = 4
        for (let i = 0; i < rings; i++) {
          const r = rad * (0.48 + i * 0.18 + st.haloBoost * 0.08)
          const rx = r * Math.max(0.22, Math.abs(Math.cos(st.yaw + i * 0.8 + t * (0.4 + i * 0.1))))
          const tilt = (i - 1.5) * 0.48 + st.pitch * 0.6 + st.haloBoost * (i - 1.5) * -0.42
          ctx.save()
          ctx.translate(cx, cy)
          ctx.rotate(tilt)
          ctx.beginPath()
          ctx.ellipse(0, 0, rx, r, 0, 0, Math.PI * 2)
          const g = ctx.createLinearGradient(-r, -r, r, r)
          g.addColorStop(0, "#f8fafc")
          g.addColorStop(0.5, primaryColor)
          g.addColorStop(1, secondaryColor)
          ctx.strokeStyle = g
          ctx.lineWidth = 2.6
          ctx.globalAlpha = 0.85
          ctx.stroke()
          ctx.restore()
        }
        ctx.beginPath()
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2)
        ctx.fillStyle = primaryColor
        ctx.globalAlpha = 0.85
        ctx.fill()
      } else if (mode === "photon-knot") {
        ctx.beginPath()
        const steps = 160
        for (let i = 0; i <= steps; i++) {
          const u = (i / steps) * Math.PI * 2
          const p = 2
          const q = 3
          const r = 0.55 + 0.25 * Math.cos(q * u + t * 0.7)
          const x3 = r * Math.cos(p * u + st.yaw)
          const y3 = r * Math.sin(p * u + st.yaw)
          const z3 = 0.28 * Math.sin(q * u + st.pitch)
          const sc = 1.4 / (2.1 - z3)
          const sx = cx + x3 * rad * sc
          const sy = cy + y3 * rad * sc
          if (i === 0) ctx.moveTo(sx, sy)
          else ctx.lineTo(sx, sy)
        }
        const kg = ctx.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad)
        kg.addColorStop(0, primaryColor)
        kg.addColorStop(1, secondaryColor)
        ctx.strokeStyle = kg
        ctx.lineWidth = 3.2
        ctx.globalAlpha = 0.9
        ctx.stroke()
      } else if (mode === "portal") {
        const rings = 10
        for (let r = 0; r < rings; r++) {
          const z = ((r / rings - t * 0.35 - st.haloBoost * 0.3) % 1 + 1) % 1
          const sc = 0.18 + (1 - z) * 1.15
          ctx.beginPath()
          ctx.arc(cx, cy, rad * sc, 0, Math.PI * 2)
          ctx.strokeStyle = r % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = (1 - z) * 0.82
          ctx.lineWidth = 1.8 + (1 - z) * 2
          ctx.stroke()
        }
      } else if (mode === "wireframe") {
        const cosY = Math.cos(st.yaw)
        const sinY = Math.sin(st.yaw)
        const cosP = Math.cos(st.pitch)
        const sinP = Math.sin(st.pitch)
        for (let i = 0; i < pts.length; i++) {
          const pt = pts[i]
          const x1 = pt.x * cosY - pt.z * sinY
          const z1 = pt.z * cosY + pt.x * sinY
          const y2 = pt.y * cosP - z1 * sinP
          const z2 = z1 * cosP + pt.y * sinP
          const alpha = Math.max(0.15, (z2 + 1) * 0.45)
          const sx = cx + x1 * rad
          const sy = cy + y2 * rad
          ctx.fillStyle = i % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = alpha
          ctx.beginPath()
          ctx.arc(sx, sy, 1.5 + alpha * 1.5, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.beginPath()
        ctx.arc(cx, cy, rad, 0, Math.PI * 2)
        ctx.strokeStyle = primaryColor
        ctx.globalAlpha = 0.32
        ctx.lineWidth = 1.2
        ctx.stroke()
      } else {
        // agentic-ball or fog-sphere
        const isFog = mode === "fog-sphere"
        const grad = ctx.createRadialGradient(
          cx - rad * 0.28 + Math.sin(t * 0.9) * 14,
          cy - rad * 0.28 + Math.cos(t * 0.7) * 14,
          rad * 0.1,
          cx,
          cy,
          rad * (isFog ? 1.12 : 1)
        )
        grad.addColorStop(0, "rgba(255,255,255,0.72)")
        grad.addColorStop(0.38, primaryColor)
        grad.addColorStop(0.76, secondaryColor)
        grad.addColorStop(1, "rgba(2,6,23,0.1)")
        ctx.beginPath()
        ctx.arc(cx, cy, rad * (isFog ? 1.06 : 0.96), 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.globalAlpha = isFog ? 0.68 : 0.92
        ctx.fill()

        // Inner swirl ribbons
        for (let r = 0; r < 3; r++) {
          ctx.beginPath()
          ctx.ellipse(
            cx + Math.sin(t + r * 2.1) * 10,
            cy + Math.cos(t * 0.8 + r) * 8,
            rad * (0.45 + r * 0.14),
            rad * (0.2 + r * 0.08),
            t * 0.4 + r * 1.1 + st.yaw * 0.3,
            0,
            Math.PI * 2
          )
          ctx.strokeStyle = "rgba(255,255,255,0.34)"
          ctx.lineWidth = isFog ? 6 : 1.8
          ctx.globalAlpha = isFog ? 0.14 : 0.45
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
    }

    const tick = (now: number) => {
      if (last) time += Math.min(48, now - last) * 0.001
      last = now
      draw()
      frame = visible && !paused && !reduced.matches ? requestAnimationFrame(tick) : 0
    }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !paused && !reduced.matches && !frame) frame = requestAnimationFrame(tick)
      else if (!visible && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    ro.observe(el)
    io.observe(el)
    resize()
    if (!paused && !reduced.matches) frame = requestAnimationFrame(tick)
    return () => {
      ro.disconnect()
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [mode, primaryColor, secondaryColor, backgroundColor, speed, interactive, paused])

  return (
    <div
      ref={host}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        if (!interactive) return
        stateRef.current.dragging = true
        stateRef.current.lastX = e.clientX
        stateRef.current.lastY = e.clientY
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive || !stateRef.current.dragging) return
        const dx = e.clientX - stateRef.current.lastX
        const dy = e.clientY - stateRef.current.lastY
        stateRef.current.lastX = e.clientX
        stateRef.current.lastY = e.clientY
        stateRef.current.yaw += dx * 0.012
        stateRef.current.pitch += dy * 0.012
        stateRef.current.velX = dx * 0.12
        stateRef.current.velY = dy * 0.12
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e)
        stateRef.current.dragging = false
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        stateRef.current.dragging = false
      }}
      onClick={(e) => {
        onClick?.(e)
        stateRef.current.haloBoost = 1
      }}
      className={["relative block select-none overflow-hidden isolation-isolate min-h-64 cursor-grab active:cursor-grabbing", className]
        .filter(Boolean)
        .join(" ")}
      style={{ width, height, ...style }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
      <div className="relative z-10 grid min-h-[inherit] place-items-center pointer-events-none">
        <div className="pointer-events-auto">{children}</div>
      </div>
    </div>
  )
}
