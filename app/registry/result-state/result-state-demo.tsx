"use client"

import * as React from "react"
import { ResultState, type ResultStateStatus } from "@/components/spectrumui/result-state"

const statuses: ResultStateStatus[] = ["success", "info", "warning", "error", "404"]

export default function ResultStateDemo() {
  const [status, setStatus] = React.useState<ResultStateStatus>("success")

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {statuses.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              status === s
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <ResultState
        status={status}
        title={status === "404" ? "Page Not Found" : `Operation Status: ${status.toUpperCase()}`}
        subtitle="Accessible feedback surface with clear hierarchy, optional diagnostics and call-to-action controls."
        details="Trace ID: vx_8942_prod · Latency: 14ms · Zero schema mismatches"
        actions={
          <button
            type="button"
            onClick={() => setStatus("success")}
            className="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            Reset Status
          </button>
        }
      />
    </div>
  )
}
