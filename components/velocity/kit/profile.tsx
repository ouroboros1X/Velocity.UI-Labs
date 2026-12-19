"use client"
import { useState } from "react"
import "./kit.css"

export default function ProfileDemo({ title = "Profile Settings" }: { title?: string }) {
  const [page, set] = useState("Profile"),
    [name, edit] = useState("Ari Chen"),
    [bio, type] = useState("Sound designer"),
    [secure, lock] = useState(true),
    [devices, update] = useState(["Desktop", "Tablet"])

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>ACCOUNT</small>
          <h2>{name || "Your profile"}</h2>
          <p>{bio}</p>
        </aside>
        <div>
          <nav className="line">
            {["Profile", "Security"].map((x) => (
              <button className="act" aria-pressed={page === x} key={x} onClick={() => set(x)}>
                {x}
              </button>
            ))}
          </nav>
          {page === "Profile" ? (
            <>
              <label>
                Display name
                <input value={name} onChange={(e) => edit(e.target.value)} />
              </label>
              <label>
                Bio
                <textarea value={bio} onChange={(e) => type(e.target.value)} />
              </label>
            </>
          ) : (
            <>
              <label className="row">
                Sign-in alerts
                <input type="checkbox" checked={secure} onChange={() => lock(!secure)} />
              </label>
              <b>Demo sessions</b>
              {devices.map((d) => (
                <button key={d} className="row" onClick={() => update(devices.filter((x) => x !== d))}>
                  Sign out · {d}
                </button>
              ))}
              {!devices.length && <p>No active sessions</p>}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
