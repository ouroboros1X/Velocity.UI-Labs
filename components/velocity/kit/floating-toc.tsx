"use client"
import { useState, useRef } from "react"
import "./kit.css"

export default function FloatingTocDemo({ title = "Contents Rail" }: { title?: string }) {
  const chapters = ["Introduction", "Composition", "Interaction"]
  const [idx, set] = useState(0)
  const host = useRef<HTMLDivElement>(null)

  return (
    <section aria-label={title} className="vx-kit">
      <nav className="line">
        {chapters.map((c, i) => (
          <button
            className="act"
            key={c}
            aria-current={i === idx ? "location" : undefined}
            onClick={() => host.current?.scrollTo({ top: i * 150 })}
          >
            {c}
          </button>
        ))}
      </nav>
      <div
        ref={host}
        tabIndex={0}
        style={{ height: 150, overflow: "auto" }}
        onScroll={(e) => set(Math.round(e.currentTarget.scrollTop / 150))}
      >
        {chapters.map((c, i) => (
          <section key={c} style={{ height: 150 }}>
            <h3>{c}</h3>
            {
              [
                "Start with the smallest useful control.",
                "Combine labels, inputs and supporting text.",
                "Keep keyboard focus visible.",
              ][i]
            }
          </section>
        ))}
      </div>
    </section>
  )
}
