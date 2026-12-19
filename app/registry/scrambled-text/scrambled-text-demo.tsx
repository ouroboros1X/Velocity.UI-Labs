"use client"

import { ScrambledText } from "@/components/spectrumui/scrambled-text"

export default function ScrambledTextDemo() {
  return (
    <div className="flex justify-center py-4">
      <ScrambledText text="HOVER TO SCRAMBLE TELEMETRY STRING" />
    </div>
  )
}
