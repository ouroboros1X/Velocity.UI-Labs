"use client"
import { useState } from "react"
import "./kit.css"

export default function NavigationDemo({ title = "Workspace Navigation" }: { title?: string }) {
  const [team, set] = useState("Design"),
    [page, go] = useState("Overview"),
    [filter, type] = useState(""),
    [compact, toggle] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <nav>
          <select aria-label="Workspace" onChange={(e) => set(e.target.value)}>
            <option>Design</option>
            <option>Accounts</option>
          </select>
          <button aria-expanded={!compact} className="row" onClick={() => toggle(!compact)}>
            {compact ? "Show" : "Hide"} navigation
          </button>
          {!compact && (
            <>
              <input
                type="search"
                aria-label="Filter navigation"
                placeholder="Search pages"
                onChange={(e) => type(e.target.value)}
                value={filter}
              />
              {["Work", "Settings"].map((group, i) => (
                <details key={group} open>
                  <summary>{group}</summary>
                  {(i ? ["Profile", "Permissions"] : ["Overview", "Projects", "Files"])
                    .filter((x) => x.toLowerCase().includes(filter.toLowerCase()))
                    .map((x) => (
                      <button className="row" key={x} aria-pressed={page === x} onClick={() => go(x)}>
                        {x}
                      </button>
                    ))}
                </details>
              ))}
            </>
          )}
        </nav>
        <aside>
          <small>{team}</small>
          <h2>{page}</h2>
          <p>
            {["Overview", "Projects", "Files"].includes(page) ? "Shared workspace" : "Personal preferences"}
          </p>
        </aside>
      </div>
    </section>
  )
}
