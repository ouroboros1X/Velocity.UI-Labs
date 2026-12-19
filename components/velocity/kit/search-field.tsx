"use client"
import { useState } from "react"
import { SearchField, Label } from "@heroui/react"
import "./kit.css"

export default function SearchFieldDemo({ title = "Search Field" }: { title?: string }) {
  const [q, set] = useState("")

  return (
    <section aria-label={title} className="vx-kit">
      <SearchField value={q} onChange={set}>
        <Label>Find a city</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <output>
        {["Oslo", "Paris", "Lima", "London"]
          .filter((t) => t.toLowerCase().includes(q.toLowerCase()))
          .join(" · ") || "No results"}
      </output>
    </section>
  )
}
