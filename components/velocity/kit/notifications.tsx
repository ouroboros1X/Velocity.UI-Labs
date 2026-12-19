"use client"
import { useState } from "react"
import "./kit.css"

export default function NotificationsDemo({ title = "Notification Center" }: { title?: string }) {
  const [items, set] = useState(
      ["New team invitation", "Export finished", "Review requested"].map((text) => ({ text, read: false })),
    ),
    [email, toggle] = useState(false),
    [hide, filter] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="line">
        <h3>Notifications · {items.filter((x) => !x.read).length}</h3>
        <button className="act" onClick={() => set(items.map((x) => ({ ...x, read: true })))}>
          Mark all read
        </button>
      </div>
      <div className="line">
        <label>
          Email summary <input type="checkbox" checked={email} onChange={() => toggle(!email)} />
        </label>
        <label>
          Unread only <input type="checkbox" checked={hide} onChange={() => filter(!hide)} />
        </label>
      </div>
      {items.map((x, i) =>
        hide && x.read ? null : (
          <button
            key={i}
            className="row"
            aria-pressed={x.read}
            onClick={() => set(items.map((t, j) => (i === j ? { ...t, read: !t.read } : t)))}
          >
            {x.text}
            <span>{x.read ? "Read" : "Unread"}</span>
          </button>
        ),
      )}
      {hide && items.every((x) => x.read) && <p>All caught up.</p>}
    </section>
  )
}
