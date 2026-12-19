"use client"
import { useState } from "react"
import "./kit.css"

export default function StepperDemo({
  title = "Stepper",
  initialValue = 1,
}: {
  title?: string
  initialValue?: number
}) {
  const names = ["Profile", "Preferences", "Review"]
  const [i, set] = useState(initialValue - 1)

  return (
    <section aria-label={title} className="vx-kit">
      <ol className="line">
        {names.map((n, j) => (
          <li key={n} aria-current={i === j ? "step" : undefined}>
            {j < i ? "✓" : j + 1} {n}
          </li>
        ))}
      </ol>
      <h3>{names[i]}</h3>
      <div className="line">
        <button className="act" disabled={!i} onClick={() => set(i - 1)}>
          Back
        </button>
        <button className="act" onClick={() => set((i + 1) % 3)}>
          {i === 2 ? "Restart" : "Next"}
        </button>
      </div>
    </section>
  )
}
