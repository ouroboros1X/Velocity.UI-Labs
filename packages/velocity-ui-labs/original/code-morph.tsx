"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

export interface CodeMorphStep {
  id: string
  label: string
  language?: string
  code: string
}

export interface CodeMorphProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: CodeMorphStep[]
  initialStep?: number
}

/** Interactive code showcase that highlights token additions and removals when morphing smoothly between implementation versions. */
export function CodeMorph({ steps, initialStep = 0, className, ...props }: CodeMorphProps) {
  const [active, setActive] = React.useState(initialStep)
  const [prevIdx, setPrevIdx] = React.useState(initialStep)
  const [copied, setCopied] = React.useState(false)

  const current = steps[active] ?? steps[0]
  const previous = steps[prevIdx] ?? current

  const prevLines = React.useMemo(() => new Set(previous.code.split("\n")), [previous.code])
  const lines = React.useMemo(() => current.code.split("\n"), [current.code])

  const select = (idx: number) => {
    setPrevIdx(active)
    setActive(idx)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  return (
    <div
      className={[
        "overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 text-neutral-100 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 bg-neutral-900/80 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {steps.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => select(idx)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                active === idx
                  ? "bg-sky-500/20 text-sky-300"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy snippet"
          className="inline-flex items-center gap-1 rounded-md border border-neutral-700 px-2 py-1 text-[11px] text-neutral-300 hover:bg-neutral-800"
        >
          {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        {lines.map((line, idx) => {
          const isNew = active !== prevIdx && !prevLines.has(line)
          return (
            <div
              key={`${current.id}-${idx}`}
              className={`-mx-4 px-4 transition-colors duration-300 ${
                isNew ? "bg-emerald-500/15 text-emerald-200" : "text-neutral-200"
              }`}
            >
              <span className="mr-4 inline-block w-4 select-none text-right text-neutral-600">
                {idx + 1}
              </span>
              {line || " "}
            </div>
          )
        })}
      </pre>
    </div>
  )
}
