"use client"

import * as React from "react"

export interface ConfettiCannonProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<ConfettiCannonHandle>
  colors?: readonly string[]
  particleCount?: number
  spread?: number
  gravity?: number
  triggerLabel?: string
  children?: React.ReactNode
}

export interface ConfettiCannonHandle {
  fire(origin?: { x?: number; y?: number }): void
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  w: number
  h: number
  rot: number
  vRot: number
  color: string
  life: number
  maxLife: number
}

/** Physics-based Canvas2D confetti cannon with imperative fire() handle and reduced-motion safety. */
export function ConfettiCannon({
  ref,
  colors = ["#38bdf8", "#a855f7", "#ec4899", "#f59e0b", "#10b981"],
  particleCount = 56,
  spread = 68,
  gravity = 0.28,
  triggerLabel = "Celebrate",
  className,
  children,
  ...props
}: ConfettiCannonProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const particlesRef = React.useRef<Particle[]>([])
  const frameRef = React.useRef(0)

  const spawnBurst = React.useCallback(
    (origin?: { x?: number; y?: number }) => {
      const c = canvasRef.current
      if (!c) return
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      if (reduced.matches) return
      const w = c.clientWidth || 320
      const h = c.clientHeight || 220
      const ox = (origin?.x ?? 0.5) * w
      const oy = (origin?.y ?? 0.65) * h
      const spreadRad = (spread * Math.PI) / 180

      for (let i = 0; i < particleCount; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * spreadRad
        const speed = 4 + Math.random() * 8
        particlesRef.current.push({
          x: ox,
          y: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 6 + Math.random() * 5,
          h: 4 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          color: colors[i % colors.length],
          life: 0,
          maxLife: 70 + Math.random() * 45,
        })
      }

      if (!frameRef.current) {
        const step = () => {
          const ctx = c.getContext("2d")
          if (!ctx) {
            frameRef.current = 0
            return
          }
          const dpr = Math.min(2, window.devicePixelRatio || 1)
          const cw = Math.max(1, c.clientWidth)
          const ch = Math.max(1, c.clientHeight)
          if (c.width !== Math.round(cw * dpr) || c.height !== Math.round(ch * dpr)) {
            c.width = Math.round(cw * dpr)
            c.height = Math.round(ch * dpr)
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.clearRect(0, 0, cw, ch)

          particlesRef.current = particlesRef.current.filter((p) => {
            p.x += p.vx
            p.y += p.vy
            p.vy += gravity
            p.vx *= 0.985
            p.rot += p.vRot
            p.life++
            const alpha = Math.max(0, 1 - p.life / p.maxLife)
            ctx.save()
            ctx.globalAlpha = alpha
            ctx.translate(p.x, p.y)
            ctx.rotate(p.rot)
            ctx.fillStyle = p.color
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
            ctx.restore()
            return p.life < p.maxLife && p.y < ch + 30
          })

          if (particlesRef.current.length > 0) frameRef.current = requestAnimationFrame(step)
          else frameRef.current = 0
        }
        frameRef.current = requestAnimationFrame(step)
      }
    },
    [colors, gravity, particleCount, spread],
  )

  React.useImperativeHandle(ref, () => ({ fire: spawnBurst }), [spawnBurst])

  React.useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className={[
        "relative flex min-h-52 w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="relative z-10">
        {children ?? (
          <button
            type="button"
            onClick={() => spawnBurst()}
            className="rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white shadow-xs hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            {triggerLabel}
          </button>
        )}
      </div>
    </div>
  )
}
