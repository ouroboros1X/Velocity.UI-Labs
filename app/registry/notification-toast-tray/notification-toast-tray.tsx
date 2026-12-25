"use client"

import * as React from "react"
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react"

type Severity = "info" | "success" | "warning"

interface ToastItem {
  id: number
  severity: Severity
  title: string
}

export function NotificationToastTray() {
  const [toasts, setToasts] = React.useState<ToastItem[]>([
    { id: 1, severity: "success", title: "Registry bundle built cleanly" },
    { id: 2, severity: "info", title: "Velocity MCP listening on stdio" },
  ])

  const push = (severity: Severity, title: string) => {
    setToasts((prev) => [{ id: Date.now(), severity, title }, ...prev].slice(0, 4))
  }

  const iconFor = (s: Severity) => {
    if (s === "success") return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
    if (s === "warning") return <AlertTriangle className="h-4 w-4 text-amber-500" />
    return <Info className="h-4 w-4 text-sky-500" />
  }

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex gap-1.5">
        <button type="button" onClick={() => push("success", "Deployment verified")} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 py-1.5 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">
          + Success
        </button>
        <button type="button" onClick={() => push("info", "New version available")} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 py-1.5 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">
          + Info
        </button>
        <button type="button" onClick={() => push("warning", "Rate limit at 85%")} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 py-1.5 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">
          + Warn
        </button>
      </div>
      <div className="space-y-2">
        {toasts.length === 0 ? (
          <div className="py-4 text-center text-xs text-zinc-500">All notifications cleared.</div>
        ) : (
          toasts.map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs">
              <span className="flex items-center gap-2 font-medium">
                {iconFor(t.severity)}
                {t.title}
              </span>
              <button type="button" aria-label="Dismiss notification" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}>
                <X className="h-3.5 w-3.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
