"use client"
import { useState } from "react"
import "./kit.css"

export default function MailDemo({ title = "Mail Desk" }: { title?: string }) {
  const [mail, set] = useState(["Paper samples are ready for review.", "Can we meet on Friday?"]),
    [i, open] = useState(0),
    [draft, type] = useState("")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <h3>Inbox · {mail.length}</h3>
      <div className="split">
        <div>
          {mail.map((t, j) => (
            <button key={j} className="row" aria-pressed={i === j} onClick={() => open(j)}>
              {t.slice(0, 26)}…
            </button>
          ))}
          <button className="act" onClick={() => open(-1)}>
            Compose
          </button>
        </div>
        <aside>
          {mail[i] ? (
            <>
              <p>{mail[i]}</p>
              <button
                className="act"
                onClick={() => {
                  set(mail.filter((_, j) => i !== j))
                  open(0)
                }}
              >
                Archive
              </button>
            </>
          ) : (
            <>
              <textarea aria-label="Draft" value={draft} onChange={(e) => type(e.target.value)} />
              <button
                className="act"
                disabled={!draft.trim()}
                onClick={() => {
                  set([draft, ...mail])
                  open(0)
                  type("")
                }}
              >
                Save locally
              </button>
            </>
          )}
        </aside>
      </div>
    </section>
  )
}
