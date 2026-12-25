"use client"

import * as React from "react"
import { PartyPopper } from "lucide-react"

interface Particle {
  id: number
  x: number
  y: number
  color: string
}

const COLORS = ["#10b981", "#38bdf8", "#f59e0b", "#ec4899", "#a855f7"]

export function ConfettiMilestoneBanner() {
  const [particles, setParticles] = React.useState<Particle[]>([])
  const [count, setCount] = React.useState(0)

  const celebrate = () => {
    setCount((c) => c + 1)
    const next: Particle[] = Array.from({ length: 16 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 180,
      y: -(Math.random() * 80 + 20),
      color: COLORS[i % COLORS.length],
    }))
    setParticles(next)
    setTimeout(() => setParticles([]), 700)
  }

  return (
    <div className="relative flex w-full max-w-md items-center justify-between overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div>
        <div className="text-xs font-semibold">Production Release v2.4</div>
        <div className="text-[11px] text-zinc-500">Celebrated {count} times</div>
      </div>
      <div className="relative">
        {particles.map((p) => (
          <span
            key={p.id}
            aria-hidden="true"
            style={{
              backgroundColor: p.color,
              transform: `translate(${p.x}px, ${p.y}px)`,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 rounded-full transition-all duration-700 opacity-0"
          />
        ))}
        <button
          type="button"
          onClick={celebrate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3 py-1.5 text-xs font-medium text-white dark:text-zinc-900"
        >
          <PartyPopper className="h-3.5 w-3.5" />
          Celebrate
        </button>
      </div>
    </div>
  )
}
