"use client"

import * as React from "react"
import { Send } from "lucide-react"

export type WebhookTesterBlockVariant = "Console" | "Compact"

export interface WebhookTesterBlockProps {
  variant?: WebhookTesterBlockVariant
  className?: string
}

const EVENTS = ["deployment.ready", "invoice.paid", "member.joined"]

/** Interactive webhook event dispatcher sending simulated signed deliveries and logging HTTP status responses. */
export function WebhookTesterBlock({ variant = "Console", className }: WebhookTesterBlockProps) {
  const [event, setEvent] = React.useState(EVENTS[0])
  const [url, setUrl] = React.useState("https://api.example.com/webhooks")
  const [logs, setLogs] = React.useState<{ id: number; event: string; code: number; ms: number }[]>([
    { id: 1, event: "deployment.ready", code: 200, ms: 38 },
  ])

  const dispatch = () => {
    setLogs((prev) => [
      { id: Date.now(), event, code: 200, ms: 24 + Math.floor(Math.random() * 40) },
      ...prev.slice(0, 4),
    ])
  }

  return (
    <section
      className={[
        "mx-auto w-full max-w-lg space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">Webhook Tester ({variant})</h3>
        <span className="font-mono text-[10px] text-neutral-500">HMAC-SHA256</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <select
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          className="rounded-xl border border-neutral-200 bg-neutral-50 px-2.5 py-2 font-mono text-xs dark:border-neutral-800 dark:bg-neutral-900"
        >
          {EVENTS.map((ev) => (
            <option key={ev}>{ev}</option>
          ))}
        </select>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="min-w-44 flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 font-mono text-xs outline-none dark:border-neutral-800 dark:bg-neutral-900"
        />
        <button
          type="button"
          onClick={dispatch}
          className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          <Send className="size-3" />
          Send
        </button>
      </div>

      <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
        {logs.map((l) => (
          <div key={l.id} className="flex items-center justify-between px-3 py-2 font-mono text-[11px]">
            <span>{l.event}</span>
            <div className="flex items-center gap-2">
              <span className="text-neutral-500">{l.ms}ms</span>
              <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                {l.code} OK
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
