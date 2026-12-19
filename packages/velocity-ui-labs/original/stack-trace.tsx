"use client"

import * as React from "react"
import { AlertTriangle, Check, ChevronDown, Copy, Eye, EyeOff } from "lucide-react"

export interface StackFrame {
  fn: string
  file: string
  line: number
  column?: number
  internal?: boolean
  snippet?: string
}

export interface StackTraceProps extends React.HTMLAttributes<HTMLDivElement> {
  errorName: string
  message: string
  frames: readonly StackFrame[]
  timestamp?: string
  defaultOpen?: boolean
  defaultShowInternal?: boolean
}

/** Collapsible error stack-trace viewer separating project frames from muted internal library frames. */
export function StackTrace({
  errorName,
  message,
  frames,
  timestamp,
  defaultOpen = true,
  defaultShowInternal = false,
  className,
  ...props
}: StackTraceProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [showInternal, setShowInternal] = React.useState(defaultShowInternal)
  const [copied, setCopied] = React.useState(false)
  const [expandedFrame, setExpandedFrame] = React.useState<number | null>(0)

  const internalCount = React.useMemo(() => frames.filter((f) => f.internal).length, [frames])
  const visibleFrames = React.useMemo(
    () => (showInternal ? frames : frames.filter((f) => !f.internal)),
    [frames, showInternal],
  )

  const copyTrace = async () => {
    const text = [
      `${errorName}: ${message}`,
      ...frames.map((f) => `    at ${f.fn} (${f.file}:${f.line}${f.column !== undefined ? `:${f.column}` : ""})`),
    ].join("\n")
    try {
      await navigator.clipboard?.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  return (
    <div
      className={[
        "w-full overflow-hidden rounded-xl border border-rose-200 bg-white text-neutral-900 shadow-xs dark:border-rose-900/60 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-start justify-between gap-3 border-b border-rose-200/70 bg-rose-50/70 px-3.5 py-2.5 dark:border-rose-900/40 dark:bg-rose-950/30">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-start gap-2.5 text-left focus-visible:outline-none"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-rose-700 dark:text-rose-300">{errorName}</span>
              {timestamp ? <span className="text-[11px] text-neutral-500">{timestamp}</span> : null}
            </div>
            <p className="mt-0.5 break-words text-xs text-neutral-800 dark:text-neutral-200">{message}</p>
          </div>
          <ChevronDown
            className={`mt-0.5 size-4 shrink-0 text-neutral-500 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
        <div className="flex shrink-0 items-center gap-1">
          {internalCount > 0 ? (
            <button
              type="button"
              onClick={() => setShowInternal((v) => !v)}
              aria-pressed={showInternal}
              title={showInternal ? "Hide internal frames" : "Show internal frames"}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 text-[11px] text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              {showInternal ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
              <span>{showInternal ? "Hide internal" : `+${internalCount} internal`}</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={copyTrace}
            aria-label="Copy stack trace"
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 text-[11px] text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="divide-y divide-neutral-100 dark:divide-neutral-900">
          {visibleFrames.map((frame, index) => {
            const hasSnippet = Boolean(frame.snippet)
            const isExpanded = expandedFrame === index
            return (
              <div
                key={`${frame.file}:${frame.line}:${index}`}
                className={frame.internal ? "bg-neutral-50/70 opacity-65 dark:bg-neutral-900/40" : ""}
              >
                <button
                  type="button"
                  disabled={!hasSnippet}
                  onClick={() => hasSnippet && setExpandedFrame(isExpanded ? null : index)}
                  className="flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left font-mono text-[11.5px] hover:bg-neutral-50 disabled:cursor-default dark:hover:bg-neutral-900/60"
                >
                  <span className="truncate font-medium text-neutral-900 dark:text-neutral-100">
                    at {frame.fn || "<anonymous>"}
                  </span>
                  <span className="shrink-0 text-neutral-500 dark:text-neutral-400">
                    {frame.file}:{frame.line}
                    {frame.column !== undefined ? `:${frame.column}` : ""}
                  </span>
                </button>
                {hasSnippet && isExpanded ? (
                  <pre className="overflow-x-auto border-t border-neutral-100 bg-neutral-950 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-neutral-200 dark:border-neutral-800">
                    <code>{frame.snippet}</code>
                  </pre>
                ) : null}
              </div>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
