"use client"
import { useState } from "react"
import "./kit.css"

export default function ListViewDemo({ title = "List View" }: { title?: string }) {
  const [q, set] = useState(""),
    [selected, select] = useState<string[]>([])

  return (
    <section aria-label={title} className="vx-kit">
      <input
        type="search"
        aria-label="Filter projects"
        placeholder="Filter projects"
        onChange={(e) => set(e.target.value)}
      />
      {["Alpine", "Coast", "Stills"]
        .filter((x) => x.toLowerCase().includes(q.toLowerCase()))
        .map((t) => (
          <label key={t} className="row">
            {t}
            <input
              type="checkbox"
              checked={selected.includes(t)}
              onChange={(e) => select(e.target.checked ? [...selected, t] : selected.filter((x) => x !== t))}
            />
          </label>
        ))}
      <output>{selected.length} selected</output>
    </section>
  )
}
