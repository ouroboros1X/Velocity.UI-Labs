"use client"

import * as React from "react"
import { X } from "lucide-react"

export interface TagInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string[]
  defaultValue?: string[]
  onChange?: (tags: string[]) => void
  placeholder?: string
  maxTags?: number
  suggestions?: string[]
  allowDuplicates?: boolean
}

/** Interactive token/tag pill editor supporting Enter/comma commit, Backspace deletion, max limit and quick suggestions. */
export function TagInput({
  value,
  defaultValue = ["react", "typescript", "velocity-ui"],
  onChange,
  placeholder = "Add a tag and press Enter...",
  maxTags = 12,
  suggestions = ["motion", "registry", "mcp", "dark-mode", "accessible"],
  allowDuplicates = false,
  className,
  ...props
}: TagInputProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [draft, setDraft] = React.useState("")
  const tags = value ?? internal

  const commitTags = (next: string[]) => {
    if (!value) setInternal(next)
    onChange?.(next)
  }

  const addTag = (raw: string) => {
    const clean = raw.trim().replace(/,$/, "")
    if (!clean) return
    if (tags.length >= maxTags) return
    if (!allowDuplicates && tags.includes(clean)) {
      setDraft("")
      return
    }
    commitTags([...tags, clean])
    setDraft("")
  }

  const removeAt = (idx: number) => {
    commitTags(tags.filter((_, i) => i !== idx))
  }

  const unusedSuggestions = suggestions.filter((s) => !tags.includes(s)).slice(0, 5)

  return (
    <div className={["w-full max-w-lg space-y-2", className].filter(Boolean).join(" ")} {...props}>
      <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-2 focus-within:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:focus-within:border-neutral-600">
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => removeAt(idx)}
              className="rounded-sm text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              <X className="size-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault()
              addTag(draft)
            } else if (e.key === "Backspace" && draft === "" && tags.length > 0) {
              removeAt(tags.length - 1)
            }
          }}
          placeholder={tags.length >= maxTags ? "Max tags reached" : placeholder}
          disabled={tags.length >= maxTags}
          className="min-w-28 flex-1 bg-transparent text-xs text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
        />
      </div>

      {unusedSuggestions.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-500">
          <span>Suggestions:</span>
          {unusedSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addTag(s)}
              className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              + {s}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
