"use client"
import { useState } from "react"
import "./kit.css"

export default function TrendChipDemo({ title = "Trend" }: { title?: string }) {
  const [gain, set] = useState(true)

  return (
    <section aria-label={title} className="vx-kit">
      <button
        className="act"
        style={{ color: gain ? "#14845a" : "#df5260" }}
        onClick={() => set(!gain)}
        aria-label="Reverse trend"
      >
        {gain ? "↗ +12%" : "↘ −12%"}
      </button>
    </section>
  )
}
