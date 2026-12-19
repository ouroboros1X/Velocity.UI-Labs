"use client"

import * as React from "react"
import { CalendarClock } from "lucide-react"

export interface CronScheduleBuilderProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultCron?: string
}

const PRESETS = [
  { label: "Every 5m", expr: "*/5 * * * *", desc: "Runs every 5 minutes" },
  { label: "Hourly", expr: "0 * * * *", desc: "Runs at minute 0 of every hour" },
  { label: "Daily 9am", expr: "0 9 * * *", desc: "Runs daily at 09:00 UTC" },
  { label: "Weekly Mon", expr: "0 9 * * 1", desc: "Runs Mondays at 09:00 UTC" },
]

/** Interactive 5-field cron schedule editor with preset triggers and human-readable summary. */
export function CronScheduleBuilder({
  defaultCron = "0 9 * * 1",
  className,
  ...props
}: CronScheduleBuilderProps) {
  const [expr, setExpr] = React.useState(defaultCron)
  const fields = expr.trim().split(/\s+/).slice(0, 5)
  const labels = ["Min", "Hour", "Day", "Month", "Week"]
  const matched = PRESETS.find((p) => p.expr === expr.trim())

  return (
    <div
      className={[
        "mx-auto w-full max-w-md space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
          <CalendarClock className="size-4 text-sky-500" />
          Cron Schedule Builder
        </span>
        <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400">{expr}</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setExpr(p.expr)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
              expr.trim() === p.expr
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {labels.map((lbl, idx) => (
          <label key={lbl} className="space-y-1 text-center">
            <span className="block text-[10px] text-neutral-500">{lbl}</span>
            <input
              value={fields[idx] ?? "*"}
              onChange={(e) => {
                const next = [...fields]
                while (next.length < 5) next.push("*")
                next[idx] = e.target.value || "*"
                setExpr(next.join(" "))
              }}
              className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 text-center font-mono text-xs outline-none dark:border-neutral-800 dark:bg-neutral-900"
            />
          </label>
        ))}
      </div>

      <p className="rounded-xl bg-neutral-50 px-3 py-2 text-xs text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300">
        {matched ? matched.desc : `Custom schedule: ${expr}`}
      </p>
    </div>
  )
}
