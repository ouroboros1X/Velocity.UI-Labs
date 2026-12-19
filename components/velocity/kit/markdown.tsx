"use client"
import { useState } from "react"
import "./kit.css"

export default function MarkdownDemo({ title = "Markdown Preview" }: { title?: string }) {
  const [text, set] = useState("# Release notes\nTry **bold** and `code`.")

  return (
    <section aria-label={title} className="vx-kit">
      <textarea aria-label="Markdown" value={text} onChange={(e) => set(e.target.value)} />
      {text
        .split("\n")
        .map((line, i) =>
          line.startsWith("# ") ? (
            <h3 key={i}>{line.slice(2)}</h3>
          ) : (
            <p key={i}>
              {line
                .split(/(\*\*.+?\*\*|`.+?`)/g)
                .map((s, j) =>
                  j % 2 ? (
                    s.startsWith("*") ? (
                      <b key={j}>{s.slice(2, -2)}</b>
                    ) : (
                      <code key={j}>{s.slice(1, -1)}</code>
                    )
                  ) : (
                    s
                  ),
                )}
            </p>
          ),
        )}
    </section>
  )
}
