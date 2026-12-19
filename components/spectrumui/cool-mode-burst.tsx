"use client"

import * as React from "react"

export interface CoolModeBurstProps extends React.HTMLAttributes<HTMLDivElement> {
  symbols?: string[]
  particleCount?: number
  children: React.ReactNode
}

interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  sym: string
  color: string
}

const COLORS = ["#38bdf8", "#a855f7", "#34d399", "#fbbf24", "#f43f5e"]

/** Interactive wrapper spawning physics-ejected celebratory particles wherever a user clicks inside. */
export function CoolModeBurst({
  symbols = ["✦", "●", "▲", "★", "◆"],
  particleCount = 12,
  className,
  children,
  onClick,
  ...props
}: CoolModeBurstProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const [particles, setParticles] = React.useState<Particle[]>([])
  const idRef = React.useRef(0)

  const spawn = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    const rect = hostRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const batch: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.5
      const speed = 35 + Math.random() * 55
      const id = ++idRef.current
      return {
        id,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        sym: symbols[i % symbols.length],
        color: COLORS[i % COLORS.length],
      }
    })
    setParticles((prev) => [...prev.slice(-36), ...batch])
    const ids = new Set(batch.map((b) => b.id))
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)))
    }, 700)
  }

  return (
    <div
      ref={hostRef}
      onClick={spawn}
      className={["relative inline-block overflow-visible select-none", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
      {particles.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className="pointer-events-none absolute text-xs font-bold"
          style={{
            left: p.x,
            top: p.y,
            color: p.color,
            ["--vx" as string]: `${Math.round(p.vx)}px`,
            ["--vy" as string]: `${Math.round(p.vy)}px`,
            animation: "vui-cool-pop 680ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
        >
          {p.sym}
        </span>
      ))}
      <style>{`
        @keyframes vui-cool-pop {
          0% { transform: translate(-50%, -50%) scale(0.4); opacity: 1; }
          100% { transform: translate(calc(-50% + var(--vx)), calc(-50% + var(--vy))) scale(1.1); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
