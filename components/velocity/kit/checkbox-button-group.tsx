"use client"
import { useState } from "react"
import "./kit.css"

export default function CheckboxButtonGroupDemo({ title = "Checkbox Tiles" }: { title?: string }) {
  const [selected, set] = useState(["Email"])

  return (
    <section aria-label={title} className="vx-kit">
      <fieldset>
        <legend>{title}</legend>
        {["Email", "In app", "Weekly digest"].map((t) => (
          <label className="row" key={t}>
            {t}
            <input
              type="checkbox"
              checked={selected.includes(t)}
              onChange={(e) => set(e.target.checked ? [...selected, t] : selected.filter((x) => x !== t))}
            />
          </label>
        ))}
      </fieldset>
    </section>
  )
}
