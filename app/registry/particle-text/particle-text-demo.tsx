"use client"

import { ParticleText } from "@/components/spectrumui/particle-text"

export default function ParticleTextDemo() {
  return <div className="overflow-hidden bg-neutral-950 text-white"><ParticleText text="brilliant." fontSize={150} particleGap={5} mouseStrength={4.5} /></div>
}
