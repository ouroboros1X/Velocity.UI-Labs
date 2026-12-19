"use client"
import { useState } from "react"
import "./kit.css"

export default function ProductViewDemo({ title = "Product Detail" }: { title?: string }) {
  const [tone, set] = useState("#bacaab"),
    [size, resize] = useState("A4"),
    [qty, adjust] = useState(1),
    [bag, add] = useState(0)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <div className="art tall" style={{ backgroundColor: tone }} />
        <div>
          <h2>Wave study</h2>
          <p>Archival ink on cotton paper</p>
          <label>
            Finish
            <input type="color" value={tone} onChange={(e) => set(e.target.value)} />
          </label>
          <select aria-label="Paper size" onChange={(e) => resize(e.target.value)}>
            <option>A4</option>
            <option>A3</option>
          </select>
          <label>
            Copies
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => adjust(Math.max(1, Math.floor(+e.target.value)))}
            />
          </label>
          <button className="act" onClick={() => add(bag + qty)}>
            Add · ${qty * (size === "A4" ? 32 : 48)}
          </button>
          <output>Bag · {bag}</output>
        </div>
      </div>
    </section>
  )
}
