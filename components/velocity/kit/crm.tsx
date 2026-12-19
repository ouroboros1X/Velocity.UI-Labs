"use client"
import { useState } from "react"
import "./kit.css"

export default function CrmDemo({ title = "Sales Pipeline" }: { title?: string }) {
  const stages = ["Lead", "Review", "Won"],
    [accounts, set] = useState(["Cedar", "Stone", "Coast"].map((name, i) => ({ name, stage: i }))),
    [filter, show] = useState("All")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="line">
        <h3>Pipeline</h3>
        <select aria-label="Stage filter" onChange={(e) => show(e.target.value)}>
          {["All", ...stages].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      {accounts.map((a, i) =>
        filter === "All" || stages[a.stage] === filter ? (
          <details key={a.name} open>
            <summary>
              {a.name} · ${(i + 1) * 2500}
            </summary>
            <label>
              Stage
              <select
                value={a.stage}
                onChange={(e) =>
                  set(accounts.map((x, j) => (j === i ? { ...x, stage: +e.target.value } : x)))
                }
              >
                {stages.map((t, n) => (
                  <option value={n} key={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </details>
        ) : null,
      )}
    </section>
  )
}
