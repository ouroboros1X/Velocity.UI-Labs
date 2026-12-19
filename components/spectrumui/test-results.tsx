"use client"

import * as React from "react"
import { CheckCircle2, ChevronRight, CircleSlash, Clock, XCircle } from "lucide-react"

export type TestCaseStatus = "passed" | "failed" | "skipped"

export interface TestCaseItem {
  id: string
  name: string
  status: TestCaseStatus
  durationMs?: number
  error?: string
}

export interface TestSuite {
  id: string
  name: string
  file?: string
  cases: readonly TestCaseItem[]
}

export interface TestResultsProps extends React.HTMLAttributes<HTMLDivElement> {
  suites: readonly TestSuite[]
  defaultFilter?: "all" | TestCaseStatus
  totalDurationMs?: number
}

/** Automated test suite summary bar with status filtering, expandable suites and inline assertion failures. */
export function TestResults({
  suites,
  defaultFilter = "all",
  totalDurationMs,
  className,
  ...props
}: TestResultsProps) {
  const [filter, setFilter] = React.useState<"all" | TestCaseStatus>(defaultFilter)
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    for (const s of suites) init[s.id] = s.cases.some((c) => c.status === "failed") || suites.length <= 2
    return init
  })

  const stats = React.useMemo(() => {
    let passed = 0
    let failed = 0
    let skipped = 0
    let duration = 0
    for (const suite of suites) {
      for (const c of suite.cases) {
        if (c.status === "passed") passed++
        else if (c.status === "failed") failed++
        else skipped++
        duration += c.durationMs ?? 0
      }
    }
    return { passed, failed, skipped, total: passed + failed + skipped, duration: totalDurationMs ?? duration }
  }, [suites, totalDurationMs])

  const passRatio = stats.total ? (stats.passed / stats.total) * 100 : 0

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
      <div className="space-y-2.5 border-b border-neutral-200 px-3.5 py-3 dark:border-neutral-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="size-3.5" /> {stats.passed} passed
            </span>
            {stats.failed > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 text-rose-700 dark:text-rose-300">
                <XCircle className="size-3.5" /> {stats.failed} failed
              </span>
            ) : null}
            {stats.skipped > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-neutral-200/70 px-2 py-0.5 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                <CircleSlash className="size-3.5" /> {stats.skipped} skipped
              </span>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-500">
            <Clock className="size-3" /> {stats.duration}ms
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800" aria-hidden="true">
          <div
            className={`h-full transition-all duration-300 ${stats.failed > 0 ? "bg-amber-500" : "bg-emerald-500"}`}
            style={{ width: `${passRatio}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter test results">
          {(["all", "failed", "passed", "skipped"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={[
                "rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors",
                filter === tab
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950"
                  : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900",
              ].join(" ")}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {suites.map((suite) => {
          const cases = filter === "all" ? suite.cases : suite.cases.filter((c) => c.status === filter)
          if (cases.length === 0) return null
          const isOpen = expanded[suite.id] ?? false
          const hasFailure = suite.cases.some((c) => c.status === "failed")
          return (
            <div key={suite.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded((prev) => ({ ...prev, [suite.id]: !isOpen }))}
                className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-xs font-medium hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              >
                <ChevronRight className={`size-3.5 text-neutral-400 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                <span className="flex-1 truncate">{suite.name}</span>
                {suite.file ? <span className="hidden font-mono text-[10.5px] text-neutral-400 sm:inline">{suite.file}</span> : null}
                <span className={`text-[11px] ${hasFailure ? "text-rose-600 dark:text-rose-400" : "text-neutral-500"}`}>
                  {cases.length} {cases.length === 1 ? "spec" : "specs"}
                </span>
              </button>
              {isOpen ? (
                <div className="space-y-1 bg-neutral-50/70 px-3.5 pb-2.5 pt-1 dark:bg-neutral-900/30">
                  {cases.map((tc) => (
                    <div key={tc.id} className="rounded-lg border border-transparent px-2 py-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-2">
                          {tc.status === "passed" ? (
                            <CheckCircle2 className="size-3.5 shrink-0 text-emerald-500" />
                          ) : tc.status === "failed" ? (
                            <XCircle className="size-3.5 shrink-0 text-rose-500" />
                          ) : (
                            <CircleSlash className="size-3.5 shrink-0 text-neutral-400" />
                          )}
                          <span className="truncate">{tc.name}</span>
                        </span>
                        {tc.durationMs !== undefined ? (
                          <span className="shrink-0 font-mono text-[10.5px] text-neutral-400">{tc.durationMs}ms</span>
                        ) : null}
                      </div>
                      {tc.error ? (
                        <pre className="mt-1.5 overflow-x-auto rounded-md border border-rose-200 bg-rose-50 p-2 font-mono text-[10.5px] text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                          <code>{tc.error}</code>
                        </pre>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}
