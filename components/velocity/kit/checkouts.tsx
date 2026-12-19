"use client"
import { useState } from "react"
import "./kit.css"

export default function CheckoutsDemo({ title = "Checkout" }: { title?: string }) {
  const [n, set] = useState(1),
    [fast, ship] = useState(false),
    [done, order] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <div>
          <h2>Checkout</h2>
          <label>
            Prints
            <input
              type="number"
              min={1}
              max={20}
              value={n}
              onChange={(e) => {
                set(Math.max(1, Math.min(20, Math.floor(+e.target.value))))
                order(false)
              }}
            />
          </label>
          <label className="row">
            Express delivery · $8
            <input
              type="checkbox"
              checked={fast}
              onChange={() => {
                ship(!fast)
                order(false)
              }}
            />
          </label>
        </div>
        <aside>
          <small>ORDER SUMMARY</small>
          <p>Paper studies × {n}</p>
          <h2>${30 * n + (fast ? 8 : 0)}</h2>
          <button className="act" onClick={() => order(!done)}>
            {done ? "Reset" : "Simulate checkout"}
          </button>
          {done && <output>Confirmed locally · no charge</output>}
        </aside>
      </div>
    </section>
  )
}
