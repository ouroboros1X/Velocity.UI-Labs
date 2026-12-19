"use client"

import { useState } from "react"
import { AngleDial } from "@/components/spectrumui/angle-dial"

export default function AngleDialDemo() {
  const [angle, setAngle] = useState(135)
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <AngleDial
        value={angle}
        onChange={setAngle}
        label="Beam direction"
        marks={[{ value: 0 }, { value: 90 }, { value: 180 }, { value: 270 }]}
      />
      <p className="text-xs text-neutral-500">Drag the knob or use arrow keys (Shift for 15° steps).</p>
    </div>
  )
}
