"use client"
import { useState } from "react"
import "./kit.css"

export default function RadioButtonGroupDemo({ title = "Segmented choice" }: { title?: string }) {
  const [choice, set] = useState("Studio")

  return (
    <section aria-label={title} className="vx-kit">
      <fieldset>
        <legend>Plan</legend>
        <div className="line">
          {["Solo", "Studio", "Team"].map((x) => (
            <label className="row" key={x}>
              <input type="radio" name="plan" checked={choice === x} onChange={() => set(x)} />
              {x}
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  )
}
