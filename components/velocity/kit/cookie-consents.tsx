"use client"
import { useState } from "react"
import "./kit.css"

export default function CookieConsentsDemo({ title = "Consent Preferences" }: { title?: string }) {
  const [stats, toggle] = useState(false),
    [done, set] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <h3>Privacy preferences</h3>
      <p>Essential storage keeps your session running. Optional analytics help understand usage.</p>
      {done ? (
        <output>{stats ? "Analytics allowed" : "Essential only"}</output>
      ) : (
        <label className="row">
          Analytics
          <input type="checkbox" checked={stats} onChange={(e) => toggle(e.target.checked)} />
        </label>
      )}
      <button className="act" onClick={() => set(!done)}>
        {done ? "Manage" : "Save preferences"}
      </button>
    </section>
  )
}
