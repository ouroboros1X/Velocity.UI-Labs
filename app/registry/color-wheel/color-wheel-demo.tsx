"use client"

import { useState } from "react"
import { ColorWheel } from "@/components/spectrumui/color-wheel"

export default function ColorWheelDemo() {
  const [hue, setHue] = useState(210)
  return (
    <div className="flex flex-col items-center gap-3 p-6">
      <ColorWheel value={hue} onChange={setHue} />
      <p className="font-mono text-xs text-neutral-500">hsl({hue}, 86%, 56%)</p>
    </div>
  )
}
