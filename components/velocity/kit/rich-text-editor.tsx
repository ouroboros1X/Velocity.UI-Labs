"use client"
import { useState, useRef } from "react"
import "./kit.css"

export default function RichTextEditorDemo({ title = "Rich Text Editor" }: { title?: string }) {
  const [text, set] = useState("Select a word to format it.")
  const ref = useRef<HTMLTextAreaElement>(null)
  function wrap(mark: string) {
    const el = ref.current!
    el.setRangeText(
      mark + (text.slice(el.selectionStart, el.selectionEnd) || "text") + mark,
      el.selectionStart,
      el.selectionEnd,
      "end",
    )
    set(el.value)
    el.focus()
  }

  return (
    <section aria-label={title} className="vx-kit">
      <div className="line">
        <button className="act" onClick={() => wrap("**")}>
          Bold
        </button>
        <button className="act" onClick={() => wrap("_")}>
          Italic
        </button>
      </div>
      <textarea ref={ref} aria-label="Markdown editor" value={text} onChange={(e) => set(e.target.value)} />
      <p>
        {text
          .split(/(\*\*.+?\*\*|_.+?_)/g)
          .map((s, i) =>
            i % 2 ? (
              s.startsWith("_") ? (
                <em key={i}>{s.slice(1, -1)}</em>
              ) : (
                <strong key={i}>{s.slice(2, -2)}</strong>
              )
            ) : (
              s
            ),
          )}
      </p>
    </section>
  )
}
