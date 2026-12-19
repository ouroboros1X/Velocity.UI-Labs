"use client"
import { useState } from "react"
import "./kit.css"

export default function AutocompleteDemo({ title = "Filterable list" }: { title?: string }) {
  const [q, set] = useState(""),
    [city, select] = useState("")
  const matches = ["Austin", "Boston", "Berlin", "Madrid", "Portland"].filter((c) =>
    c.toLowerCase().includes(q.toLowerCase()),
  )

  return (
    <section aria-label={title} className="vx-kit">
      <input
        type="search"
        aria-label="Filter destinations"
        placeholder="Destination"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      <select aria-label="Matches" size={4} value={city} onChange={(e) => select(e.target.value)}>
        {matches.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <output>{matches.length ? city : "No matches"}</output>
    </section>
  )
}
