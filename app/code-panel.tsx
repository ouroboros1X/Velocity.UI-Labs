"use client"
import { useState } from "react"
import { Check, Copy } from "lucide-react"
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [message, set] = useState("")
  return (
    <button
      className="v-action"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          set("Copied")
        } catch {
          set("Copy failed")
        }
        setTimeout(() => set(""), 1800)
      }}
    >
      {message === "Copied" ? <Check /> : <Copy />}
      <span aria-live="polite">{message || label}</span>
    </button>
  )
}

export function CodePanel({
  code,
  failed,
  language = "TSX",
}: {
  code: string
  failed?: boolean
  language?: string
}) {
  return (
    <div className="v-code">
      <div className="source-bar">
        {language}
        {code && <CopyButton label="Copy code" value={code} />}
      </div>
      <pre tabIndex={0} aria-label="Source code">
        <code>
          {code
            ? code
                .split(
                  /("[^"\n]*"|'[^'\n]*'|\b(?:import|export|from|const|function|return|default|type|interface|true|false)\b|<\/?[\w.]+)/g,
                )
                .map((t, i) =>
                  i % 2 ? (
                    <span
                      key={i}
                      style={{
                        color: t.startsWith("<")
                          ? "var(--accent)"
                          : /^["']/.test(t)
                            ? "var(--success)"
                            : "var(--warning)",
                      }}
                    >
                      {t}
                    </span>
                  ) : (
                    t
                  ),
                )
            : failed
              ? "Example unavailable"
              : "Loading…"}
        </code>
      </pre>
    </div>
  )
}
