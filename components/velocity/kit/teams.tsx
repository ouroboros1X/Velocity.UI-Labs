"use client"
import { useState } from "react"
import "./kit.css"

export default function TeamsDemo({ title = "Team Directory" }: { title?: string }) {
  const [team, set] = useState("All")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <h2>Meet the studio.</h2>
      <div className="line">
        {["All", "Design", "Sound"].map((t) => (
          <button key={t} className="act" aria-pressed={team === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="tiles">
        {["Mika", "Lee", "Ava", "Kai"].map((name, i) => {
          const skill = i % 2 ? "Design" : "Sound"
          return team === "All" || skill === team ? (
            <details key={name}>
              <summary>
                {name} · {skill}
              </summary>
              {["Mix engineer", "Art director", "Composer", "Type designer"][i]}
            </details>
          ) : null
        })}
      </div>
    </section>
  )
}
