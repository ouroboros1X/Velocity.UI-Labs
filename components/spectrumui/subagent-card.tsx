"use client"

import * as React from "react"
import { Bot, CheckCircle2, ChevronDown, Loader2, Wrench, XCircle } from "lucide-react"

export type SubagentState = "running" | "completed" | "failed"

export interface SubagentToolStep {
  id: string
  tool: string
  detail?: string
  status: SubagentState
  duration?: string
}

export interface SubagentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  role: string
  task: string
  status: SubagentState
  model?: string
  duration?: string
  steps?: readonly SubagentToolStep[]
  result?: string
  defaultOpen?: boolean
}

/** Delegated AI subagent execution card displaying role, nested tool steps, live status and summary output. */
export function SubagentCard({
  role,
  task,
  status,
  model,
  duration,
  steps = [],
  result,
  defaultOpen = true,
  className,
  ...props
}: SubagentCardProps) {
  const [open, setOpen] = React.useState(defaultOpen)

  const badge =
    status === "running"
      ? { label: "Running", cls: "bg-sky-500/15 text-sky-700 dark:text-sky-300", icon: <Loader2 className="size-3 animate-spin" /> }
      : status === "completed"
        ? { label: "Completed", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", icon: <CheckCircle2 className="size-3" /> }
        : { label: "Failed", cls: "bg-rose-500/15 text-rose-700 dark:text-rose-300", icon: <XCircle className="size-3" /> }

  return (
    <div
      className={[
        "w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-3 px-3.5 py-3 text-left hover:bg-neutral-50/70 dark:hover:bg-neutral-900/50"
      >
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <Bot className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold">{role}</span>
              {model ? (
                <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">
                  {model}
                </span>
              ) : null}
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${badge.cls}`}>
                {badge.icon}
                {badge.label}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">{task}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-neutral-400">
          {duration ? <span className="font-mono text-[10.5px]">{duration}</span> : null}
          <ChevronDown className={`size-4 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
        </div>
      </button>

      {open ? (
        <div className="space-y-2.5 border-t border-neutral-200 bg-neutral-50/50 px-3.5 py-3 dark:border-neutral-800 dark:bg-neutral-900/30">
          {steps.length > 0 ? (
            <div className="space-y-1.5">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-neutral-200/80 bg-white px-2.5 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <Wrench className="size-3 shrink-0 text-neutral-400" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-medium">{step.tool}</span>
                    {step.detail ? <span className="truncate text-[11px] text-neutral-500">{step.detail}</span> : null}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {step.duration ? <span className="font-mono text-[10px] text-neutral-400">{step.duration}</span> : null}
                    {step.status === "running" ? (
                      <Loader2 className="size-3.5 animate-spin text-sky-500" />
                    ) : step.status === "completed" ? (
                      <CheckCircle2 className="size-3.5 text-emerald-500" />
                    ) : (
                      <XCircle className="size-3.5 text-rose-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          {result ? (
            <p className="rounded-lg border border-neutral-200/80 bg-white px-3 py-2 text-xs leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
              {result}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
