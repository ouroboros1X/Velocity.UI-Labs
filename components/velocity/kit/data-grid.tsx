"use client"
import { useState } from "react"
import "./kit.css"

export default function DataGridDemo({ title = "Editable grid" }: { title?: string }) {
  const [rows, set] = useState(
    ["Studio", "Web", "Print"].map((name) => ({
      name,
      live: true,
      color: "#218267",
      percent: 40,
      status: "Draft",
    })),
  )

  return (
    <section aria-label={title} className="vx-kit">
      <h3>Project allocation</h3>
      {rows.map((r, i) => {
        const patch = (v: Partial<typeof r>) => set(rows.map((x, j) => (i === j ? { ...x, ...v } : x)))
        return (
          <fieldset className="row" key={r.name}>
            <legend>{r.name}</legend>
            <input
              aria-label={r.name + " color"}
              type="color"
              value={r.color}
              onChange={(e) => patch({ color: e.target.value })}
            />
            <select
              aria-label={r.name + " status"}
              value={r.status}
              onChange={(e) => patch({ status: e.target.value })}
            >
              <option>Draft</option>
              <option>Ready</option>
            </select>
            <label>
              {r.percent}%
              <input type="range" value={r.percent} onChange={(e) => patch({ percent: +e.target.value })} />
            </label>
            <label>
              Live
              <input type="checkbox" checked={r.live} onChange={(e) => patch({ live: e.target.checked })} />
            </label>
          </fieldset>
        )
      })}
    </section>
  )
}
