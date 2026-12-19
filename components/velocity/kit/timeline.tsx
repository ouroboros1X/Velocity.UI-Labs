"use client"
import "./kit.css"

export default function TimelineDemo({ title = "Timeline" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      {["Prototype", "Testing", "Launch"].map((t, i) => (
        <details key={t} open={!i}>
          <summary>
            {i + 1} · {t}
          </summary>
          <p>
            {
              [
                "Sketches approved for development.",
                "Review keyboard access and contrast.",
                "Publish release notes.",
              ][i]
            }
          </p>
        </details>
      ))}
    </section>
  )
}
