"use client"
import { useState } from "react"
import "./kit.css"

export default function NumberValueDemo({
  title = "Animated Number",
  initialValue = 1240,
}: {
  title?: string
  initialValue?: number
}) {
  const [n, set] = useState(initialValue)

  return (
    <section aria-label={title} className="vx-kit">
      <output className="big" key={n}>
        {n.toLocaleString("en-US", { style: "currency", currency: "USD" })}
      </output>
      <button className="act" onClick={() => set(n + 120)}>
        Add $120
      </button>
    </section>
  )
}
