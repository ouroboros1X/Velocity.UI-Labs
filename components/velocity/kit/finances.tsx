"use client"
import { useState } from "react"
import "./kit.css"

export default function FinancesDemo({ title = "Spending Overview" }: { title?: string }) {
  const [type, set] = useState("All")
  const list = [
    { name: "Ink", amount: 184, tag: "Print" },
    { name: "Courier", amount: 58, tag: "Freight" },
    { name: "Stock", amount: 490, tag: "Print" },
  ].filter((x) => type === "All" || type === x.tag)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>EXPENSES / JUNE</small>
          <h2>${list.reduce((s, x) => s + x.amount, 0)}</h2>
          <p>Account balance · $4,280</p>
        </aside>
        <div>
          <select aria-label="Expense category" onChange={(e) => set(e.target.value)}>
            <option>All</option>
            <option>Print</option>
            <option>Freight</option>
          </select>
          {list.map((x) => (
            <div className="row" key={x.name}>
              {x.name}
              <b>${x.amount}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
