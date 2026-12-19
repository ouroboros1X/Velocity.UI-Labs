"use client"
import { useState } from "react"
import "./kit.css"

export default function AgendaDemo({ title = "Agenda" }: { title?: string }) {
  const [day, set] = useState(0),
    [done, mark] = useState<string[]>([])

  return (
    <section aria-label={title} className="vx-kit">
      <div className="line">
        {["Today", "Tomorrow"].map((t, i) => (
          <button key={t} className="act" aria-pressed={i === day} onClick={() => set(i)}>
            {t}
          </button>
        ))}
      </div>
      {(day
        ? ["10:00 · Studio visit", "13:30 · Retrospective"]
        : ["09:30 · Standup", "11:00 · Demo", "16:00 · Review"]
      ).map((t) => (
        <label key={t} className="row">
          {t}
          <input
            type="checkbox"
            checked={done.includes(t)}
            onChange={(e) => mark(e.target.checked ? [...done, t] : done.filter((x) => x !== t))}
          />
        </label>
      ))}
    </section>
  )
}
