"use client"

import * as React from "react"

export interface RegexTesterCardProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Interactive regular expression tester with flag toggles, live match count and error validation. */
export function RegexTesterCard({ className, ...props }: RegexTesterCardProps) {
  const [pattern, setPattern] = React.useState("\\b[A-Z][a-z]+\\b")
  const [flags, setFlags] = React.useState("g")
  const [sample, setSample] = React.useState("Velocity UI ships React Components and Blocks.")

  const result = React.useMemo(() => {
    try {
      const re = new RegExp(pattern, flags)
      const matches = [...sample.matchAll(flags.includes("g") ? re : new RegExp(pattern, flags + "g"))].map((m) => m[0])
      return { valid: true, matches, error: "" }
    } catch (err) {
      return { valid: false, matches: [] as string[], error: err instanceof Error ? err.message : "Invalid regex" }
    }
  }, [pattern, flags, sample])

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, "") : prev + f))
  }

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
        <span className="text-xs font-semibold">Regex Tester</span>
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
            result.valid
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
          }`}
        >
          {result.valid ? `${result.matches.length} matches` : "Syntax error"}
        </span>
      </div>

      <div className="flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
        <span className="font-mono text-xs text-neutral-400">/</span>
        <input
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          className="flex-1 bg-transparent font-mono text-xs outline-none"
        />
        <span className="font-mono text-xs text-neutral-400">/</span>
        {["g", "i", "m"].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => toggleFlag(f)}
            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
              flags.includes(f) ? "bg-sky-500 text-white" : "text-neutral-500 hover:bg-neutral-200 dark:hover:bg-neutral-800"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <textarea
        value={sample}
        onChange={(e) => setSample(e.target.value)}
        rows={2}
        className="w-full rounded-xl border border-neutral-200 bg-transparent p-2.5 text-xs outline-none dark:border-neutral-800"
      />

      {result.valid ? (
        <div className="flex flex-wrap gap-1">
          {result.matches.map((m, idx) => (
            <span key={`${m}-${idx}`} className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] text-sky-600 dark:text-sky-300">
              {m}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-[11px] text-rose-500">{result.error}</p>
      )}
    </div>
  )
}
