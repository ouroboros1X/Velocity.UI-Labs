"use client"
import { useState } from "react"
import "./kit.css"

export default function MapDemo({ title = "Location Map" }: { title?: string }) {
  const sites = ["Workshop", "Gallery", "Café"],
    [i, set] = useState(0)

  return (
    <section aria-label={title} className="vx-kit">
      <div className="map">
        {sites.map((x, j) => (
          <button
            className="act"
            style={{ position: "absolute", left: [6, 39, 64][j] + "%", top: [20, 58, 10][j] + "%" }}
            key={x}
            aria-pressed={i === j}
            onClick={() => set(j)}
          >
            {x}
          </button>
        ))}
      </div>
      <output>
        {sites[i]} · {["11 South St", "8 East Way", "21 Hill Rd"][i]}
      </output>
    </section>
  )
}
