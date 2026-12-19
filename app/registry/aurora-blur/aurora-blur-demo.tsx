"use client"

import { AuroraBlur } from "@/components/spectrumui/aurora-blur"

export default function AuroraBlurDemo() {
  return <AuroraBlur height={320} backgroundColor="#10151d" stars={0.7} curtains={0.12} grain={0.1}>
    <div className="max-w-sm px-6 text-center text-white"><p className="text-xs uppercase tracking-[.22em] text-white/60">Velocity Sound</p><h2 className="mt-3 text-3xl font-semibold">Find your frequency.</h2></div>
  </AuroraBlur>
}
