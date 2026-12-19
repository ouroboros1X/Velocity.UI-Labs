"use client"
import { useState } from "react"
import "./kit.css"

export default function FeaturesDemo({ title = "Feature Explorer" }: { title?: string }) {
  const [i, set] = useState(0),
    [zoom, z] = useState(60),
    [tone, t] = useState("#d66040")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <div>
          <h2>A print of your own.</h2>
          {["Choose a color", "Adjust the scale"].map((x, j) => (
            <button className="row" key={x} aria-pressed={i === j} onClick={() => set(j)}>
              {x} ↗
            </button>
          ))}
        </div>
        <aside>
          <div
            className="art"
            style={{ backgroundColor: tone, backgroundSize: zoom + "px " + zoom + "px" }}
          />
          {i ? (
            <input
              type="range"
              min={20}
              max={120}
              aria-label="Scale"
              value={zoom}
              onChange={(e) => z(+e.target.value)}
            />
          ) : (
            <input type="color" aria-label="Ink" value={tone} onChange={(e) => t(e.target.value)} />
          )}
        </aside>
      </div>
    </section>
  )
}
