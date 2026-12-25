"use client"
import * as React from "react"

export default function LogDrainsConfigBlock({ variant = "Default" }: { variant?: string }) {
  const [format, setFormat] = React.useState<"JSON" | "NDJSON">("NDJSON")
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Telemetry Log Drain</h2>
        <button type="button" onClick={() => setFormat((f) => (f === "JSON" ? "NDJSON" : "JSON"))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1 font-mono text-xs">{format}</button>
      </div>
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 font-mono text-xs text-zinc-500">
        https://ingest.velocityui.dev/v1/logs?format={format.toLowerCase()}
      </div>
    </section>
  )
}
