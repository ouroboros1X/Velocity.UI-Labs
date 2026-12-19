"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

export interface CodeCompareProps extends React.HTMLAttributes<HTMLDivElement> {
  beforeCode: string
  afterCode: string
  beforeLabel?: string
  afterLabel?: string
  defaultLayout?: "split" | "unified"
}

type DiffRow = {
  type: "same" | "added" | "removed"
  text: string
  leftLine?: number
  rightLine?: number
}

function computeLineDiff(before: string, after: string): DiffRow[] {
  const a = before.split("\n")
  const b = after.split("\n")
  const rows: DiffRow[] = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      rows.push({ type: "same", text: a[i], leftLine: i + 1, rightLine: j + 1 })
      i++
      j++
    } else if (j < b.length && (i >= a.length || !a.slice(i, i + 4).includes(b[j]))) {
      rows.push({ type: "added", text: b[j], rightLine: j + 1 })
      j++
    } else if (i < a.length) {
      rows.push({ type: "removed", text: a[i], leftLine: i + 1 })
      i++
    }
  }
  return rows
}

/** Side-by-side and unified code comparison viewer highlighting additions, removals and line numbers. */
export function CodeCompare({
  beforeCode,
  afterCode,
  beforeLabel = "before.ts",
  afterLabel = "after.ts",
  defaultLayout = "split",
  className,
  ...props
}: CodeCompareProps) {
  const [layout, setLayout] = React.useState<"split" | "unified">(defaultLayout)
  const [copied, setCopied] = React.useState(false)
  const rows = React.useMemo(() => computeLineDiff(beforeCode, afterCode), [beforeCode, afterCode])

  const copyAfter = async () => {
    try {
      await navigator.clipboard?.writeText(afterCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard unavailable
    }
  }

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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-50/70 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
          <span>{beforeLabel}</span>
          <span>-&gt;</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">{afterLabel}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {(["split", "unified"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setLayout(m)}
              aria-pressed={layout === m}
              className={[
                "rounded-md px-2 py-1 text-[11px] font-medium capitalize",
                layout === m
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950"
                  : "text-neutral-600 hover:bg-neutral-200/70 dark:text-neutral-400 dark:hover:bg-neutral-800",
              ].join(" ")}
            >
              {m}
            </button>
          ))}
          <button
            type="button"
            onClick={copyAfter}
            aria-label="Copy updated code"
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 text-[11px] text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
          >
            {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {layout === "unified" ? (
        <div className="overflow-x-auto font-mono text-[11.5px] leading-relaxed">
          {rows.map((r, idx) => (
            <div
              key={idx}
              className={[
                "flex items-start gap-2 px-3 py-0.5",
                r.type === "added"
                  ? "bg-emerald-500/12 text-emerald-900 dark:text-emerald-200"
                  : r.type === "removed"
                    ? "bg-rose-500/12 text-rose-900 dark:text-rose-200"
                    : "",
              ].join(" ")}
            >
              <span className="w-7 shrink-0 select-none text-right text-neutral-400">{r.leftLine ?? ""}</span>
              <span className="w-7 shrink-0 select-none text-right text-neutral-400">{r.rightLine ?? ""}</span>
              <span className="w-3 shrink-0 select-none">{r.type === "added" ? "+" : r.type === "removed" ? "-" : " "}</span>
              <span className="whitespace-pre">{r.text}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid divide-y divide-neutral-200 font-mono text-[11.5px] leading-relaxed md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-neutral-800">
          <div className="overflow-x-auto py-1">
            {rows
              .filter((r) => r.type !== "added")
              .map((r, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 px-3 py-0.5 ${r.type === "removed" ? "bg-rose-500/12 text-rose-900 dark:text-rose-200" : ""}`}
                >
                  <span className="w-6 shrink-0 select-none text-right text-neutral-400">{r.leftLine}</span>
                  <span className="whitespace-pre">{r.text}</span>
                </div>
              ))}
          </div>
          <div className="overflow-x-auto py-1">
            {rows
              .filter((r) => r.type !== "removed")
              .map((r, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 px-3 py-0.5 ${r.type === "added" ? "bg-emerald-500/12 text-emerald-900 dark:text-emerald-200" : ""}`}
                >
                  <span className="w-6 shrink-0 select-none text-right text-neutral-400">{r.rightLine}</span>
                  <span className="whitespace-pre">{r.text}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
