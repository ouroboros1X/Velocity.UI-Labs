"use client"

import * as React from "react"
import { AlertCircle, CheckCircle2, Clock } from "lucide-react"

export interface IncidentUpdate {
  id: string
  time: string
  status: "Investigating" | "Mitigated" | "Resolved"
  title: string
  detail: string
}

export interface IncidentTimelineCardProps extends React.HTMLAttributes<HTMLDivElement> {
  incidentTitle?: string
  service?: string
  updates?: IncidentUpdate[]
}

const DEFAULT_UPDATES: IncidentUpdate[] = [
  { id: "3", time: "14:42 UTC", status: "Resolved", title: "Edge POPs recovered", detail: "P99 latency returned to 18ms baseline across all 24 regions." },
  { id: "2", time: "14:19 UTC", status: "Mitigated", title: "Traffic rerouted", detail: "Automated failover drained us-east-1 replica pool cleanly." },
  { id: "1", time: "14:04 UTC", status: "Investigating", title: "Elevated TLS handshakes", detail: "Spotted spike in timeout alerts on gateway-v3 nodes." },
]

/** Postmortem incident timeline card with severity status badges and expandable update logs. */
export function IncidentTimelineCard({
  incidentTitle = "Gateway Latency Spike (#INC-412)",
  service = "registry-edge",
  updates = DEFAULT_UPDATES,
  className,
  ...props
}: IncidentTimelineCardProps) {
  const [expanded, setExpanded] = React.useState<string>(updates[0]?.id ?? "")

  return (
    <div
      className={[
        "mx-auto w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3.5 dark:border-neutral-800">
        <div>
          <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{incidentTitle}</h3>
          <p className="mt-0.5 font-mono text-[11px] text-neutral-500">service: {service}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="size-3" />
          Resolved
        </span>
      </div>

      <ol className="mt-4 space-y-3 border-l border-neutral-200 pl-4 dark:border-neutral-800">
        {updates.map((u) => {
          const isOpen = expanded === u.id
          return (
            <li key={u.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[21px] top-1 size-2.5 rounded-full border-2 border-white dark:border-neutral-950 ${
                  u.status === "Resolved"
                    ? "bg-emerald-500"
                    : u.status === "Mitigated"
                      ? "bg-amber-500"
                      : "bg-rose-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? "" : u.id)}
                className="w-full text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{u.title}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-neutral-500">
                    <Clock className="size-3" />
                    {u.time}
                  </span>
                </div>
                <p className={`mt-1 text-[11px] text-neutral-500 ${isOpen ? "" : "line-clamp-1"}`}>{u.detail}</p>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
