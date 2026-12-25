"use client"

import * as React from "react"

const CHUNKS = [
  { id: "chk_1", score: "0.94", source: "docs/guide/velocity-mcp.md", text: "Configure stdio server with @velocity-ui-labs/mcp to query 1,400+ registry items." },
  { id: "chk_2", score: "0.88", source: "app/catalog.ts", text: "All 3D & WebGL components are grouped under the dedicated 3D category." },
]

export default function RagChunkInspectorBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(CHUNKS[0].id)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">RAG Retrieval Inspector</h2>
      {CHUNKS.map((c) => (
        <button key={c.id} type="button" onClick={() => setSelected(c.id)} className={`block w-full rounded-2xl border p-4 text-left text-xs transition ${selected === c.id ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`}>
          <div className="flex justify-between font-mono text-zinc-500 mb-1">
            <span>{c.source}</span>
            <span className="text-emerald-500">score: {c.score}</span>
          </div>
          <p>{c.text}</p>
        </button>
      ))}
    </section>
  )
}
