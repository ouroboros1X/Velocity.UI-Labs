"use client"

import { WaveLettering } from "@/components/spectrumui/wave-lettering"

export default function WaveLetteringDemo() {
  return <div className="flex min-h-80 items-center justify-center bg-neutral-950 px-4 py-8 text-white">
    <WaveLettering text="FORM FOLLOWS FEELING ·" rows={22} amplitude={1.1}>
      <span className="text-center text-3xl font-semibold tracking-tight sm:text-5xl">Let ideas move</span>
    </WaveLettering>
  </div>
}
