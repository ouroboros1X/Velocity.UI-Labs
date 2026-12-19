"use client"

import * as React from "react"

export interface MentionOption {
  value: string
  label: string
  subtitle?: string
  trigger?: string
}

export interface MentionsProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  options: readonly MentionOption[]
  value?: string
  defaultValue?: string
  triggers?: readonly string[]
  onChange?: (value: string, mentions: string[]) => void
  onMentionSelect?: (option: MentionOption, trigger: string) => void
}

function extractMentions(text: string, triggers: readonly string[]) {
  const escaped = triggers.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")
  if (!escaped) return []
  const rx = new RegExp(`(?:^|\\s)((?:${escaped})[\\w-]+)`, "g")
  const out: string[] = []
  let m: RegExpExecArray | null
  while ((m = rx.exec(text)) !== null) out.push(m[1])
  return out
}

/** Auto-growing text input with inline trigger detection and keyboard-navigable autocomplete mentions. */
export function Mentions({
  options,
  value,
  defaultValue = "",
  triggers = ["@", "#"],
  onChange,
  onMentionSelect,
  placeholder = "Type @ to mention someone or # for topics...",
  rows = 3,
  className,
  ...props
}: MentionsProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const text = value !== undefined ? value : internal
  const areaRef = React.useRef<HTMLTextAreaElement>(null)
  const [activeMatch, setActiveMatch] = React.useState<{
    trigger: string
    query: string
    start: number
    end: number
  } | null>(null)
  const [highlightIndex, setHighlightIndex] = React.useState(0)

  const suggestions = React.useMemo(() => {
    if (!activeMatch) return []
    const q = activeMatch.query.toLowerCase()
    return options.filter((o) => {
      if (o.trigger && o.trigger !== activeMatch.trigger) return false
      return o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
    })
  }, [activeMatch, options])

  const detectTrigger = (nextText: string, caret: number) => {
    const before = nextText.slice(0, caret)
    const tokenMatch = before.match(/(?:^|\s)([^\s]+)$/)
    if (!tokenMatch) {
      setActiveMatch(null)
      return
    }
    const token = tokenMatch[1]
    const trig = triggers.find((t) => token.startsWith(t))
    if (!trig) {
      setActiveMatch(null)
      return
    }
    const start = caret - token.length
    setActiveMatch({ trigger: trig, query: token.slice(trig.length), start, end: caret })
    setHighlightIndex(0)
  }

  const updateText = (next: string) => {
    if (value === undefined) setInternal(next)
    onChange?.(next, extractMentions(next, triggers))
  }

  const insertSuggestion = (opt: MentionOption) => {
    if (!activeMatch) return
    const inserted = `${activeMatch.trigger}${opt.value} `
    const next = text.slice(0, activeMatch.start) + inserted + text.slice(activeMatch.end)
    updateText(next)
    onMentionSelect?.(opt, activeMatch.trigger)
    setActiveMatch(null)
    requestAnimationFrame(() => {
      const el = areaRef.current
      if (el) {
        const pos = activeMatch.start + inserted.length
        el.focus()
        el.setSelectionRange(pos, pos)
      }
    })
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    props.onKeyDown?.(e)
    if (!activeMatch || suggestions.length === 0) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setHighlightIndex((i) => (i + 1) % suggestions.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setHighlightIndex((i) => (i - 1 + suggestions.length) % suggestions.length)
    } else if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault()
      insertSuggestion(suggestions[highlightIndex] ?? suggestions[0])
    } else if (e.key === "Escape") {
      e.preventDefault()
      setActiveMatch(null)
    }
  }

  return (
    <div className="relative w-full">
      <textarea
        ref={areaRef}
        rows={rows}
        value={text}
        placeholder={placeholder}
        onChange={(e) => {
          updateText(e.target.value)
          detectTrigger(e.target.value, e.target.selectionStart ?? e.target.value.length)
        }}
        onClick={(e) => detectTrigger(e.currentTarget.value, e.currentTarget.selectionStart ?? e.currentTarget.value.length)}
        onKeyDown={onKeyDown}
        aria-autocomplete="list"
        aria-expanded={Boolean(activeMatch && suggestions.length > 0)}
        className={[
          "w-full resize-y rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs text-neutral-900 shadow-xs outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-neutral-700 dark:focus:ring-neutral-800",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />

      {activeMatch && suggestions.length > 0 ? (
        <div
          role="listbox"
          aria-label="Mention suggestions"
          className="absolute left-0 top-full z-40 mt-1.5 max-h-52 w-64 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-1 shadow-lg dark:border-neutral-800 dark:bg-neutral-950"
        >
          {suggestions.map((opt, idx) => (
            <button
              key={`${opt.trigger ?? ""}:${opt.value}`}
              type="button"
              role="option"
              aria-selected={idx === highlightIndex}
              onMouseDown={(e) => {
                e.preventDefault()
                insertSuggestion(opt)
              }}
              className={[
                "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs",
                idx === highlightIndex
                  ? "bg-neutral-100 font-medium text-neutral-950 dark:bg-neutral-800 dark:text-white"
                  : "text-neutral-700 hover:bg-neutral-100/70 dark:text-neutral-300 dark:hover:bg-neutral-900",
              ].join(" ")}
            >
              <span className="truncate">
                <span className="mr-1 text-neutral-400">{activeMatch.trigger}</span>
                {opt.label}
              </span>
              {opt.subtitle ? <span className="shrink-0 text-[10.5px] text-neutral-400">{opt.subtitle}</span> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
