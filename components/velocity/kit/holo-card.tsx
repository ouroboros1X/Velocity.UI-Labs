"use client"
import { useState } from "react"
import "./kit.css"

export default function HoloCardDemo({ title = "Foil" }: { title?: string }) {
  const [x, set] = useState(38)

  return (
    <section aria-label={title} className="vx-kit">
      <div
        className="foil"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          set((100 * (e.clientX - r.left)) / r.width)
        }}
        style={{
          backgroundPosition: x + "% 50%",
          transform: "perspective(500px) rotateY(" + (x - 50) * 0.3 + "deg)",
        }}
      >
        STUDIO
        <br />
        MEMBER
        <br />✳ 018
      </div>
      <input type="range" aria-label="Reflection angle" value={x} onChange={(e) => set(+e.target.value)} />
    </section>
  )
}
