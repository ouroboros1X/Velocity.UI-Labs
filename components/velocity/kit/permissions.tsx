"use client"
import { useState } from "react"
import "./kit.css"

export default function PermissionsDemo({ title = "Team Permissions" }: { title?: string }) {
  const [members, set] = useState([
      { name: "Alex", role: "Editor" },
      { name: "Sam", role: "Viewer" },
    ]),
    [name, type] = useState("")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <h3>Workspace access</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (name.trim()) {
            set([...members, { name: name.trim(), role: "Viewer" }])
            type("")
          }
        }}
      >
        <div className="line">
          <input
            aria-label="Member name"
            placeholder="Member name"
            required
            value={name}
            onChange={(e) => type(e.target.value)}
          />
          <button className="act">Add member</button>
        </div>
      </form>
      {members.map((m, i) => (
        <div className="row" key={i}>
          <b>{m.name}</b>
          <select
            aria-label={"Role for " + m.name}
            value={m.role}
            onChange={(e) => set(members.map((x, j) => (i === j ? { ...x, role: e.target.value } : x)))}
          >
            <option>Viewer</option>
            <option>Editor</option>
            <option>Admin</option>
          </select>
          <button aria-label={"Remove " + m.name} onClick={() => set(members.filter((_, j) => j !== i))}>
            Remove
          </button>
        </div>
      ))}
    </section>
  )
}
