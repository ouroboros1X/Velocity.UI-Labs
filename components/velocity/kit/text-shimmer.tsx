"use client"
import { useState } from "react"
import "./kit.css"

export default function TextShimmerDemo({ title = "Shimmer Text" }: { title?: string }) {
  const [run, set] = useState(false)

  return (
    <section aria-label={title} className="vx-kit">
      <button className="act" onClick={() => set(!run)}>
        <span className={run ? "shine" : ""}>{run ? "Processing · stop" : "Start processing"}</span>
      </button>
    </section>
  )
}
