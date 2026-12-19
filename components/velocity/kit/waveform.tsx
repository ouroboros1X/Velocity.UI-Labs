"use client"
import { useState } from "react"
import "./kit.css"

export default function WaveformDemo({ title = "Waveform" }: { title?: string }) {
  const [time, set] = useState(8)

  return (
    <section aria-label={title} className="vx-kit">
      <div style={{ display: "flex", alignItems: "center", height: 90, gap: 2 }}>
        {Array.from({ length: 60 }, (_, i) => (
          <i
            key={i}
            style={{
              flex: 1,
              height: Math.round(12 + 60 * Math.abs(Math.sin(i * 0.23) * Math.cos(i))) + "%",
              background: i < time ? "#18aa7a" : "#9a9a9a",
            }}
          />
        ))}
      </div>
      <input
        type="range"
        min={0}
        max={60}
        aria-label="Playhead"
        value={time}
        onChange={(e) => set(+e.target.value)}
      />
      <output>{time}s / 60s</output>
    </section>
  )
}
