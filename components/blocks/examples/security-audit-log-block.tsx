"use client"

import * as React from "react"
import { Search } from "lucide-react"

const EVENTS = [
  { id: "aud_1", actor: "vinayak@velocityui.dev", action: "token.created", severity: "info", time: "10:14 UTC" },
  { id: "aud_2", actor: "ci-bot@velocityui.dev", action: "registry.published", severity: "info", time: "09:50 UTC" },
  { id: "aud_3", actor: "unknown@203.0.113.42", action: "auth.failed", severity: "high", time: "08:21 UTC" },
]

export default function SecurityAuditLogBlock({ variant = "Default" }: { variant?: string }) {
  const [query, setQuery] = React.useState("")
  const visible = EVENTS.filter((e) => !query.trim() || `${e.actor} ${e.action}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Security Audit Log</h2>
          <p className="text-xs text-zinc-500">Immutable record of workspace authentication and registry events.</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs">
          <Search className="h-3.5 w-3.5 text-zinc-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter actor or action..." aria-label="Filter audit events" className="bg-transparent outline-none" />
        </div>
      </div>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
        {visible.map((ev) => (
          <div key={ev.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <div>
              <div className="font-mono font-semibold">{ev.action}</div>
              <div className="text-zinc-500">{ev.actor}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${ev.severity === "high" ? "bg-rose-500/10 text-rose-500" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"}`}>
                {ev.severity}
              </span>
              <span className="font-mono text-zinc-500">{ev.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
