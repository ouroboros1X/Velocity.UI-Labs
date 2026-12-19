"use client"
import { useState } from "react"
import "./kit.css"

export default function DateRangePickerDemo({ title = "Interval" }: { title?: string }) {
  const [start, set] = useState(""),
    [end, finish] = useState("")

  return (
    <section aria-label={title} className="vx-kit">
      <label>
        Check in
        <input
          type="date"
          value={start}
          onChange={(e) => {
            set(e.target.value)
            if (end < e.target.value) finish("")
          }}
        />
      </label>
      <label>
        Check out
        <input type="date" min={start} value={end} onChange={(e) => finish(e.target.value)} />
      </label>
      <output>
        {start &&
          end &&
          (end >= start
            ? (Date.parse(end) - Date.parse(start)) / 86400000 + " nights"
            : "End date must follow start date")}
      </output>
    </section>
  )
}
