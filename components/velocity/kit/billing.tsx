"use client"
import { useState } from "react"
import "./kit.css"

export default function BillingDemo({ title = "Subscription Settings" }: { title?: string }) {
  const [plan, set] = useState("Solo"),
    [method, change] = useState("Visa •• 1234"),
    [receipt, save] = useState("")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>SUBSCRIPTION</small>
          <h2>{plan}</h2>
          <p>{plan === "Solo" ? "$12" : "$36"} / month</p>
          <output>{receipt}</output>
        </aside>
        <div>
          <label>
            Plan
            <select
              value={plan}
              onChange={(e) => {
                set(e.target.value)
                save("")
              }}
            >
              <option>Solo</option>
              <option>Team</option>
            </select>
          </label>
          <label>
            Payment method
            <select
              value={method}
              onChange={(e) => {
                change(e.target.value)
                save("")
              }}
            >
              <option>Visa •• 1234</option>
              <option>Bank •• 4567</option>
            </select>
          </label>
          <button className="act" onClick={() => save("Preview saved · " + method)}>
            Confirm demo plan
          </button>
          <details>
            <summary>Payment history</summary>
            <p>April · $12 · Paid</p>
            <p>May · $12 · Paid</p>
          </details>
        </div>
      </div>
    </section>
  )
}
