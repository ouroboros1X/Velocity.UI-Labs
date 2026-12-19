"use client"
import { useState } from "react"
import "./kit.css"

export default function PlaygroundsDemo({ title = "Prompt Playground" }: { title?: string }) {
  const [task, set] = useState("Summarize"),
    [prompt, edit] = useState("Turn the studio notes into a release checklist."),
    [level, change] = useState(30)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <h3>{title}</h3>
      <div className="split">
        <div>
          <select value={task} aria-label="Mode" onChange={(e) => set(e.target.value)}>
            <option>Summarize</option>
            <option>Translate</option>
            <option>Outline</option>
          </select>
          <textarea value={prompt} aria-label="Prompt" onChange={(e) => edit(e.target.value)} />
          <label>
            Creativity {level}%<input type="range" value={level} onChange={(e) => change(+e.target.value)} />
          </label>
        </div>
        <aside>
          <small>REQUEST PREVIEW</small>
          <code style={{ whiteSpace: "pre-wrap" }}>
            {JSON.stringify({ task, prompt, temperature: level / 100 }, null, 2)}
          </code>
        </aside>
      </div>
    </section>
  )
}
