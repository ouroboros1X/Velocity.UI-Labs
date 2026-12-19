"use client"
import { useState } from "react"
import "./kit.css"

export default function OrdersDemo({ title = "Shopping Bag" }: { title?: string }) {
  const [cart, set] = useState([1, 2]),
    [history, update] = useState<number[]>([])
  const total = cart[0] * 28 + cart[1] * 12

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <div>
          <h3>Shopping bag</h3>
          {cart.map((n, i) => (
            <div className="row" key={i}>
              {["Edition 01", "Postcard"][i]}
              <div className="line">
                <button
                  aria-label={"Decrease item " + (i + 1)}
                  disabled={!n}
                  onClick={() => set(cart.map((x, j) => (i === j ? x - 1 : x)))}
                >
                  −
                </button>
                {n}
                <button
                  aria-label={"Increase item " + (i + 1)}
                  onClick={() => set(cart.map((x, j) => (i === j ? x + 1 : x)))}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <button
            className="act"
            disabled={!total}
            onClick={() => {
              update([...history, total])
              set([0, 0])
            }}
          >
            Simulate order · ${total}
          </button>
        </div>
        <aside>
          <small>ORDER HISTORY</small>
          {history.length ? (
            history.map((n, i) => (
              <p key={i}>
                Order {i + 1} · ${n}
              </p>
            ))
          ) : (
            <p>No orders yet</p>
          )}
        </aside>
      </div>
    </section>
  )
}
