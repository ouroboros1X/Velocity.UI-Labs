"use client"

import * as React from "react"

export interface GhostTypeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Text entered before the suggested completion. */
  value?: string
  /** A complete candidate shown as a muted continuation. */
  suggestion?: string
  /** Rotate through candidates while the control is idle. */
  suggestions?: string[]
  /** Reveal the base value one character at a time. */
  typeOnMount?: boolean
  typingMs?: number
  placeholder?: string
  hint?: string
  onAccept?: (value: string) => void
}

/** A keyboard-friendly ghost completion field. Tab or click accepts the suggestion. */
export function GhostType({
  value = "Build a thoughtful interface", suggestion = " with accessible components",
  suggestions, typeOnMount = true, typingMs = 54, placeholder = "Start typing…",
  hint = "Press Tab to accept", onAccept, className, ...props
}: GhostTypeProps) {
  const [typed, setTyped] = React.useState(typeOnMount ? "" : value)
  const [accepted, setAccepted] = React.useState(false)
  const [candidateIndex, setCandidateIndex] = React.useState(0)
  const activeSuggestion = suggestions?.[candidateIndex] ?? suggestion
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (!typeOnMount || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(value)
      return
    }
    let index = 0
    let stopped = false
    const step = () => {
      if (stopped) return
      index += 1
      setTyped(value.slice(0, index))
      if (index < value.length) timer.current = setTimeout(step, Math.max(16, typingMs))
    }
    timer.current = setTimeout(step, Math.max(16, typingMs))
    return () => { stopped = true; if (timer.current) clearTimeout(timer.current) }
  }, [value, typingMs, typeOnMount])
  React.useEffect(() => {
    if (!suggestions || suggestions.length < 2 || accepted) return
    const id = window.setInterval(() => setCandidateIndex(i => (i + 1) % suggestions.length), 3200)
    return () => window.clearInterval(id)
  }, [suggestions, accepted])
  const accept = React.useCallback(() => {
    if (!activeSuggestion) return
    const complete = typed + activeSuggestion
    setTyped(complete)
    setAccepted(true)
    onAccept?.(complete)
  }, [activeSuggestion, onAccept, typed])
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    props.onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === "Tab" && !event.shiftKey && !accepted) {
      event.preventDefault()
      accept()
    } else if (event.key === "Escape" && accepted) {
      setAccepted(false)
      setTyped(value)
    }
  }
  const completion = !accepted && activeSuggestion ? activeSuggestion : ""
  return <div ref={root} {...props} tabIndex={props.tabIndex ?? 0} onKeyDown={handleKeyDown}
    className={["group relative w-full max-w-xl cursor-text rounded-xl border border-neutral-200 bg-white px-4 py-4 text-left shadow-sm outline-none transition focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/30 dark:border-neutral-800 dark:bg-neutral-950", className].filter(Boolean).join(" ")}>
    <div className="min-h-7 text-base leading-7 sm:text-lg" aria-hidden="true">
      <span className={typed ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-400"}>{typed || placeholder}</span>
      {completion && <button type="button" tabIndex={-1} onClick={accept} className="ml-1 cursor-pointer border-0 bg-transparent p-0 text-left text-neutral-400 transition-colors hover:text-orange-500 dark:text-neutral-600 dark:hover:text-orange-300" aria-label={`Accept suggestion: ${typed}${completion}`}>
        <span>{completion}</span><span className="ml-0.5 inline-block h-5 w-px translate-y-1 animate-pulse bg-orange-500" />
      </button>}
    </div>
    <span className="sr-only" aria-live="polite">{typed}{completion ? `, suggestion ${completion}` : ""}</span>
    <div className="mt-2 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-500">
      <span>{accepted ? "Suggestion accepted" : hint}</span>
      {accepted && <button type="button" tabIndex={-1} onClick={() => { setAccepted(false); setTyped(value) }} className="rounded px-1.5 py-0.5 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:hover:bg-neutral-800 dark:hover:text-white">Reset</button>}
    </div>
  </div>
}
