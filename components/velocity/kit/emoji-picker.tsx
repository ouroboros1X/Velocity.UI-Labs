"use client"
import { useState } from "react"
import "./kit.css"

export default function EmojiPickerDemo({ title = "Emoji Picker" }: { title?: string }) {
  const [q, search] = useState(""),
    [selected, set] = useState("")

  return (
    <section aria-label={title} className="vx-kit">
      <input
        type="search"
        aria-label="Find emoji"
        placeholder="Find emoji"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      <div className="line">
        {Object.entries({
          love: "❤️",
          fire: "🔥",
          wave: "👋",
          music: "🎶",
          like: "👍",
          smile: "😊",
          sun: "☀️",
          star: "⭐",
        })
          .filter(([x]) => x.includes(q.toLowerCase()))
          .map(([n, x]) => (
            <button
              className="act"
              key={n}
              aria-label={n}
              aria-pressed={x === selected}
              onClick={() => set(x)}
            >
              {x}
            </button>
          ))}
      </div>
      <output>{selected || "Choose a reaction"}</output>
    </section>
  )
}
