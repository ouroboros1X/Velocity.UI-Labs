"use client"
import { useState } from "react"
import "./kit.css"

export default function ProductListDemo({ title = "Product Grid" }: { title?: string }) {
  const [limit, set] = useState(80),
    [cart, add] = useState<number[]>([]),
    [kind, filter] = useState("All")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="line">
        <h3>Object shop</h3>
        <output>
          Bag · {cart.length} / ${cart.reduce((a, b) => a + b, 0)}
        </output>
      </div>
      <div className="line">
        <select aria-label="Type" onChange={(e) => filter(e.target.value)}>
          <option>All</option>
          <option>Print</option>
          <option>Book</option>
        </select>
        <label>
          Up to ${limit}
          <input type="range" min={20} max={80} value={limit} onChange={(e) => set(+e.target.value)} />
        </label>
      </div>
      <div className="tiles">
        {["Sand", "Lake", "Stone"].map((x, i) => {
          const price = 20 + i * 22,
            type = i === 1 ? "Book" : "Print"
          return price <= limit && (kind === "All" || kind === type) ? (
            <div key={x}>
              <div className="art" style={{ backgroundColor: ["#ef7545", "#8fbaad", "#ddd8c7"][i] }} />
              <b>
                {x} · {type}
              </b>
              <button className="act" onClick={() => add([...cart, price])}>
                Add · ${price}
              </button>
            </div>
          ) : null
        })}
      </div>
      {cart.length > 0 && <button onClick={() => add([])}>Clear bag</button>}
    </section>
  )
}
