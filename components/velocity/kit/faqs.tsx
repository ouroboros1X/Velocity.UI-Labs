"use client"
import { useState } from "react"
import "./kit.css"

export default function FaqsDemo({ title = "FAQ Section" }: { title?: string }) {
  const [q, set] = useState("")
  const faq = [
    ["Can I change my plan?", "Change your plan under Billing."],
    ["How do I invite my team?", "Open Members and select Invite."],
    ["Can I export files?", "Choose Export in the file menu."],
  ].filter((row) => row.join(" ").toLowerCase().includes(q.toLowerCase()))

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <h2>Questions, answered.</h2>
      <input
        type="search"
        placeholder="Search topics"
        aria-label="Filter questions"
        onChange={(e) => set(e.target.value)}
      />
      {faq.map(([x, y]) => (
        <details key={x}>
          <summary>{x}</summary>
          <p>{y}</p>
        </details>
      ))}
      {!faq.length && <p>No matching topics.</p>}
    </section>
  )
}
