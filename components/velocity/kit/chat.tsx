"use client"
import { useState } from "react"
import "./kit.css"

export default function ChatDemo({ title = "Chat Workspace" }: { title?: string }) {
  const [threads, set] = useState([
      ["What should we pack?", "Bring paper, tape and fresh ink."],
      ["Plan a launch", "Start with the guest list."],
    ]),
    [i, select] = useState(0),
    [q, type] = useState("")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>CONVERSATIONS</small>
          {threads.map((thread, j) => (
            <button key={j} className="row" aria-pressed={i === j} onClick={() => select(j)}>
              {thread[0]}
            </button>
          ))}
        </aside>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (q.trim()) {
              set(
                threads.map((t, j) =>
                  i === j
                    ? [
                        ...t,
                        q,
                        "Demo reply · " +
                          (q.includes("?") ? "Let’s explore that together." : "Added to the brief."),
                      ]
                    : t,
                ),
              )
              type("")
            }
          }}
        >
          <small>LOCAL DEMO</small>
          {threads[i].map((msg, j) => (
            <p className={j % 2 ? "" : "row"} key={j}>
              {msg}
            </p>
          ))}
          <input
            aria-label="Message"
            placeholder="Message…"
            value={q}
            onChange={(e) => type(e.target.value)}
          />
          <button className="act">Send</button>
        </form>
      </div>
    </section>
  )
}
