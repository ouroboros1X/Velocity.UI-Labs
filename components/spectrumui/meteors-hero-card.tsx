"use client"

import * as React from "react"

export interface MeteorsHeroCardProps {
  title?: string
  description?: string
  className?: string
}

const STREAKS = [
  { left: "12%", top: "14%", delay: "0s" },
  { left: "34%", top: "6%", delay: "0.6s" },
  { left: "58%", top: "18%", delay: "1.2s" },
  { left: "78%", top: "10%", delay: "1.8s" },
]

export function MeteorsHeroCard({
  title = "Meteor Shower Backdrop",
  description = "Lightweight CSS diagonal light streaks for dark feature cards and hero banners.",
  className = "",
}: MeteorsHeroCardProps) {
  return (
    <div className={`relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-zinc-100 shadow-lg ${className}`}>
      {STREAKS.map((s, idx) => (
        <span
          key={idx}
          aria-hidden
          className="pointer-events-none absolute h-0.5 w-14 -rotate-45 rounded-full bg-gradient-to-r from-emerald-400 to-transparent opacity-70 animate-pulse"
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        />
      ))}
      <div className="relative z-10 mt-4">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
