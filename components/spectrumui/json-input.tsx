"use client"

import * as React from "react"
import { Check, Wand2 } from "lucide-react"

export interface JsonInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string
  defaultValue?: string
  onChange?: (value: string, valid: boolean) => void
  label?: string
}

/** Validated JSON textarea editor with one-click pretty formatting, minification and real-time syntax diagnostics. */
export function JsonInput({
  value,
  defaultValue = '{\n  "registry": "velocity-ui",\n  "components": 184,\n  "mcp": true\n}',
  onChange,
  label = "JSON Configuration",
  className,
  ...props
}: JsonInputProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const raw = value ?? internal

  const validation = React.useMemo(() => {
    try {
      JSON.parse(raw)
      return { valid: true, error: "" }
    } catch (err) {
      return { valid: false, error: err instanceof Error ? err.message : "Invalid JSON" }
    }
  }, [raw])

  const commit = (next: string) => {
    if (!value) setInternal(next)
    let ok = true
    try {
      JSON.parse(next)
    } catch {
      ok = false
    }
    onChange?.(next, ok)
  }

  const format = (spaces: number) => {
    try {
      commit(JSON.stringify(JSON.parse(raw), null, spaces))
    } catch {
      // ignore invalid JSON formatting attempt
    }
  }

  return (
    <div
      className={[
        "w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-neutral-200 px-3.5 py-2 dark:border-neutral-800">
        <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">{label}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!validation.valid}
            onClick={() => format(2)}
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2 py-0.5 text-[11px] text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <Wand2 className="size-3" />
            Format
          </button>
          <button
            type="button"
            disabled={!validation.valid}
            onClick={() => format(0)}
            className="rounded-md border border-neutral-200 px-2 py-0.5 text-[11px] text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            Minify
          </button>
        </div>
      </div>

      <textarea
        value={raw}
        onChange={(e) => commit(e.target.value)}
        rows={6}
        spellCheck={false}
        aria-invalid={!validation.valid}
        className="w-full resize-y bg-transparent p-3.5 font-mono text-xs text-neutral-900 outline-none dark:text-neutral-100"
      />

      <div className="flex items-center justify-between border-t border-neutral-200 px-3.5 py-1.5 text-[11px] dark:border-neutral-800">
        {validation.valid ? (
          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <Check className="size-3" />
            Valid JSON
          </span>
        ) : (
          <span className="truncate text-rose-600 dark:text-rose-400">{validation.error}</span>
        )}
        <span className="font-mono text-neutral-400">{raw.length} chars</span>
      </div>
    </div>
  )
}
