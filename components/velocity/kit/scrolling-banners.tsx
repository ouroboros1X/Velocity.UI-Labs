"use client"
import { useState, useEffect } from "react"
import "./kit.css"

export default function ScrollingBannersDemo({ title = "Announcement Rail" }: { title?: string }) {
  const [play, start] = useState(false),
    [i, set] = useState(0)
  useEffect(() => {
    if (!play) return
    const id = setInterval(() => set((n) => (n + 1) % 3), 4000)
    return () => clearInterval(id)
  }, [play])

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="ribbon">
        <small>STUDIO NEWS</small>
        <h3 key={i}>
          {
            [
              "The autumn collection is here",
              "Join our open studio on Friday",
              "New sizes in linen and wool",
            ][i]
          }
        </h3>
        <div className="line">
          <button className="act" onClick={() => start(!play)}>
            {play ? "Pause" : "Play"}
          </button>
          <button className="act" onClick={() => set((i + 1) % 3)}>
            Next →
          </button>
        </div>
      </div>
    </section>
  )
}
