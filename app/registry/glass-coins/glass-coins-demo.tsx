"use client"

import { GlassCoins } from "@/components/spectrumui/glass-coins"

export default function GlassCoinsDemo() {
  return (
    <GlassCoins className="h-80 w-full rounded-2xl border border-neutral-800">
      <div className="rounded-xl border border-white/15 bg-black/45 px-5 py-3 text-center backdrop-blur-md">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Glass Coins</p>
        <p className="mt-1 text-xs text-neutral-300">Hover near flowing discs to accelerate specular flips</p>
      </div>
    </GlassCoins>
  )
}
