"use client"
import { useState } from "react"
import "./kit.css"

export default function ToolbarDemo({ title = "Toolbar" }: { title?: string }) {
  const [style, set] = useState<string[]>([])

  return (
    <section aria-label={title} className="vx-kit">
      <div role="group" aria-label="Format" className="line">
        {["Bold", "Italic", "Underline"].map((t) => (
          <button
            className="act"
            key={t}
            aria-pressed={style.includes(t)}
            onClick={() => set(style.includes(t) ? style.filter((x) => x !== t) : [...style, t])}
          >
            {t}
          </button>
        ))}
      </div>
      <p
        style={{
          fontWeight: style.includes("Bold") ? 700 : 400,
          fontStyle: style.includes("Italic") ? "italic" : "normal",
          textDecoration: style.includes("Underline") ? "underline" : "none",
        }}
      >
        The quick brown fox
      </p>
    </section>
  )
}
