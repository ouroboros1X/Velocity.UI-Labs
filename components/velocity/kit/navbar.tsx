"use client"
import { useState } from "react"
import "./kit.css"

export default function NavbarDemo({ title = "Responsive Navbar" }: { title?: string }) {
  const [open, set] = useState(false),
    [page, go] = useState("Library")

  return (
    <section aria-label={title} className="vx-kit">
      <nav>
        <div className="line">
          <b>Fieldwork</b>
          <button className="act" aria-expanded={open} onClick={() => set(!open)}>
            Menu
          </button>
        </div>
        {open &&
          ["Library", "Journal", "Account"].map((x) => (
            <button
              key={x}
              className="row"
              onClick={() => {
                go(x)
                set(false)
              }}
            >
              {x} ↗
            </button>
          ))}
      </nav>
      <output>{page}</output>
    </section>
  )
}
