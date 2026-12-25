"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"

const INITIAL_LOGS = [
  { id: "evt_91a", event: "deployment.ready", endpoint: "https://api.velocityui.dev/hooks/deploy", status: 200, latency: "42ms" },
  { id: "evt_91b", event: "invoice.paid", endpoint: "https://billing.velocityui.dev/webhook", status: 200, latency: "68ms" },
  { id: "evt_91c", event: "token.rotated", endpoint: "https://sec.velocityui.dev/audit", status: 502, latency: "310ms" },
  { id: "evt_91d", event: "member.invited", endpoint: "https://api.velocityui.dev/hooks/team", status: 200, latency: "51ms" },
]

export default function WebhookDeliveriesTableBlock({ variant = "Default" }: { variant?: string }) {
  const [logs, setLogs] = React.useState(INITIAL_LOGS)
  const [filter, setFilter] = React.useState<"ALL" | "FAILED">("ALL")

  const retry = (id: string) => {
    setLogs((prev) => prev.map((l) => (l.id === id ? { ...l, status: 200, latency: "39ms" } : l)))
  }

  const visible = logs.filter((l) => (filter === "FAILED" ? l.status >= 400 : true))

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-semibold">Webhook Deliveries</h2>
          <p className="text-xs text-zinc-500">Inspect HTTP delivery status and retry failed payloads.</p>
        </div>
        <div className="flex gap-1.5">
          {(["ALL", "FAILED"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                filter === f ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
            <tr>
              <th className="py-2 font-medium">Event</th>
              <th className="py-2 font-medium">Endpoint</th>
              <th className="py-2 font-medium">Status</th>
              <th className="py-2 font-medium">Latency</th>
              <th className="py-2 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {visible.map((row) => (
              <tr key={row.id}>
                <td className="py-3 font-mono font-medium">{row.event}</td>
                <td className="py-3 text-zinc-500 truncate max-w-[220px]">{row.endpoint}</td>
                <td className="py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                      row.status < 400
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-3 font-mono text-zinc-500">{row.latency}</td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => retry(row.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  >
                    <RotateCw className="h-3 w-3" />
                    Retry
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
