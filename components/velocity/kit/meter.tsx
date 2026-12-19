"use client"
import { useState } from "react"
import { Meter, Label } from "@heroui/react"
import "./kit.css"

export default function MeterDemo({
  title = "Meter",
  initialValue = 68,
}: {
  title?: string
  initialValue?: number
}) {
  const [level, set] = useState(initialValue)

  return (
    <section aria-label={title} className="vx-kit">
      <Meter value={level}>
        <Label>Storage</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <input type="range" aria-label="Storage used" value={level} onChange={(e) => set(+e.target.value)} />
    </section>
  )
}
