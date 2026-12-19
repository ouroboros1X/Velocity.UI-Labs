"use client"
import { useState } from "react"
import "./kit.css"

export default function PricingComparisonDemo({ title = "Plan Comparison" }: { title?: string }) {
  const [annual, set] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="line">
        <h2>Plans for your practice.</h2>
        <button className="act" aria-pressed={annual} onClick={() => set(!annual)}>
          {annual ? "Annual" : "Monthly"} ↻
        </button>
      </div>
      {[
        ["Plan", "Solo", "Studio"],
        ["Price", "$" + (annual ? 100 : 10), "$" + (annual ? 300 : 30)],
        ["Members", "1", "6"],
        ["Storage", "10 GB", "100 GB"],
        ["Shared drafts", "No", "Yes"],
      ].map((row) => (
        <div className="compare" key={row[0]}>
          {row.map((x) => (
            <b key={x}>{x}</b>
          ))}
        </div>
      ))}
    </section>
  )
}
