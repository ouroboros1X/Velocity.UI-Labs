"use client"

import { LiquidGlassCard } from "@/components/spectrumui/liquid-glass-card"

export default function LiquidGlassCardDemo() {
  return (
    <div className="flex justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-700 p-8">
      <LiquidGlassCard className="max-w-sm text-white">
        <h3 className="text-sm font-bold">Refractive Glass Surface</h3>
        <p className="mt-1.5 text-xs text-white/85">
          Move your pointer across the surface to shift the specular glass highlight.
        </p>
      </LiquidGlassCard>
    </div>
  )
}
