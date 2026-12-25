"use client"

import * as React from "react"

const SECTIONS = [
  { id: "overview", title: "Overview", body: "Velocity UI ships modular React primitives with predictable keyboard navigation." },
  { id: "tokens", title: "Design Tokens", body: "Semantic surface, border, and contrast tokens adapt seamlessly across light and dark modes." },
  { id: "cli", title: "CLI & Registry", body: "Install any component directly with npx velocity-ui@latest add." },
  { id: "mcp", title: "Velocity MCP", body: "Expose live component metadata, props, and install plans to AI coding agents." },
]

export function AnchorScrollSpy() {
  const [active, setActive] = React.useState(SECTIONS[0].id)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const jumpTo = (id: string) => {
    setActive(id)
    const el = containerRef.current?.querySelector(`[data-section="${id}"]`)
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="grid w-full max-w-lg grid-cols-3 gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <nav aria-label="Section anchor navigation" className="space-y-1 border-r border-zinc-200 dark:border-zinc-800 pr-3">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => jumpTo(s.id)}
            className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
              active === s.id
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium"
                : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${active === s.id ? "bg-emerald-400" : "bg-zinc-400/50"}`} />
            {s.title}
          </button>
        ))}
      </nav>
      <div ref={containerRef} className="col-span-2 max-h-44 space-y-4 overflow-y-auto pr-1">
        {SECTIONS.map((s) => (
          <section key={s.id} data-section={s.id} className="space-y-1">
            <h4 className="text-xs font-semibold">{s.title}</h4>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
