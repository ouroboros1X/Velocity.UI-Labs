"use client"

import * as React from "react"
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react"

export interface ResultStatusBannerProps {
  status?: "success" | "info" | "warning" | "error"
  title?: string
  description?: string
  className?: string
}

const STYLES = {
  success: { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  info: { icon: Info, color: "text-blue-500", bg: "bg-blue-500/10" },
  warning: { icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10" },
  error: { icon: XCircle, color: "text-rose-500", bg: "bg-rose-500/10" },
}

export function ResultStatusBanner({
  status: initialStatus = "success",
  title = "Deployment Verified",
  description = "All 1,106 registry entries and TypeScript checks passed.",
  className = "",
}: ResultStatusBannerProps) {
  const [status, setStatus] = React.useState(initialStatus)
  const cfg = STYLES[status]
  const Icon = cfg.icon

  return (
    <div className={`w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-center shadow-sm ${className}`}>
      <div className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full ${cfg.bg}`}>
        <Icon className={`w-5 h-5 ${cfg.color}`} />
      </div>
      <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{title}</h3>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        {(["success", "info", "warning", "error"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize border transition-colors ${
              status === s
                ? "border-zinc-900 dark:border-zinc-100 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
