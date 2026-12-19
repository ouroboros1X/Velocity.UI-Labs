"use client"

import * as React from "react"
import { AlertTriangle, CheckCircle2, Info, ShieldAlert, XCircle } from "lucide-react"

export type ResultStateStatus = "success" | "info" | "warning" | "error" | "404" | "403" | "500"

export interface ResultStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  status?: ResultStateStatus
  title: React.ReactNode
  subtitle?: React.ReactNode
  icon?: React.ReactNode
  actions?: React.ReactNode
  details?: React.ReactNode
}

const STATUS_STYLE: Record<ResultStateStatus, { bg: string; fg: string }> = {
  success: { bg: "bg-emerald-500/10", fg: "text-emerald-600 dark:text-emerald-400" },
  info: { bg: "bg-sky-500/10", fg: "text-sky-600 dark:text-sky-400" },
  warning: { bg: "bg-amber-500/10", fg: "text-amber-600 dark:text-amber-400" },
  error: { bg: "bg-rose-500/10", fg: "text-rose-600 dark:text-rose-400" },
  "404": { bg: "bg-neutral-500/10", fg: "text-neutral-600 dark:text-neutral-300" },
  "403": { bg: "bg-amber-500/10", fg: "text-amber-600 dark:text-amber-400" },
  "500": { bg: "bg-rose-500/10", fg: "text-rose-600 dark:text-rose-400" },
}

/** Structured operation outcome and HTTP status feedback surface with status iconography, details block and action slot. */
export function ResultState({
  status = "success",
  title,
  subtitle,
  icon,
  actions,
  details,
  className,
  ...props
}: ResultStateProps) {
  const tone = STATUS_STYLE[status]

  const defaultIcon = () => {
    if (status === "success") return <CheckCircle2 className="size-7" />
    if (status === "warning") return <AlertTriangle className="size-7" />
    if (status === "error" || status === "500") return <XCircle className="size-7" />
    if (status === "403") return <ShieldAlert className="size-7" />
    if (status === "404") return <span className="font-mono text-base font-bold">404</span>
    return <Info className="size-7" />
  }

  return (
    <div
      className={[
        "mx-auto flex w-full max-w-lg flex-col items-center rounded-2xl border border-neutral-200 bg-white px-6 py-8 text-center dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className={["flex size-14 items-center justify-center rounded-full", tone.bg, tone.fg].join(" ")}>
        {icon ?? defaultIcon()}
      </div>
      <h3 className="mt-4 text-base font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
      {subtitle ? (
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          {subtitle}
        </p>
      ) : null}
      {details ? (
        <div className="mt-4 w-full rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-left text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
          {details}
        </div>
      ) : null}
      {actions ? <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{actions}</div> : null}
    </div>
  )
}
