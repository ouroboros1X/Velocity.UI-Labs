"use client"
import { useState } from "react"
import { ProgressCircle } from "@heroui/react"
import "./kit.css"

export default function ProgressCircleDemo({
  title = "Circular",
  initialValue = 65,
}: {
  title?: string
  initialValue?: number
}) {
  const [n, set] = useState(initialValue)

  return (
    <section aria-label={title} className="vx-kit">
      <div className="line">
        <ProgressCircle value={n} aria-label="Progress">
          <ProgressCircle.Track>
            <ProgressCircle.TrackCircle />
            <ProgressCircle.FillCircle />
          </ProgressCircle.Track>
        </ProgressCircle>
        {n}%
      </div>
      <input type="range" aria-label="Completion" value={n} onChange={(e) => set(+e.target.value)} />
    </section>
  )
}
