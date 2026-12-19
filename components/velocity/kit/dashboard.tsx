"use client"
import { useState } from "react"
import "./kit.css"

export default function DashboardDemo({ title = "Studio Dashboard" }: { title?: string }) {
  const [tasks, set] = useState(
      ["Prepare layouts", "Export proofs", "Ship posters", "Archive source"].map((t, i) => ({
        t,
        done: i === 0,
      })),
    ),
    [hide, filter] = useState(false)
  const count = tasks.filter((t) => t.done).length

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="line">
        <h3>Forma / Studio</h3>
        <small>PROJECT OVERVIEW</small>
      </div>
      <div className="split">
        <aside>
          <small>DELIVERY</small>
          <h2>{count * 25}%</h2>
          <progress max={4} value={count} />
          <p>{4 - count} remaining</p>
        </aside>
        <div>
          <label className="line">
            Hide completed
            <input type="checkbox" checked={hide} onChange={() => filter(!hide)} />
          </label>
          {tasks.map(({ t, done }, i) =>
            !hide || !done ? (
              <label key={t} className="row">
                {t}
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => set(tasks.map((x, j) => (j === i ? { ...x, done: !done } : x)))}
                />
              </label>
            ) : null,
          )}
        </div>
      </div>
    </section>
  )
}
