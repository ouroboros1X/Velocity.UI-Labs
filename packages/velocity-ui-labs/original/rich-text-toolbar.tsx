"use client"

import * as React from "react"
import { Bold, Code, Heading2, Italic, List, Quote } from "lucide-react"

export interface RichTextToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  initialText?: string
}

/** Interactive Markdown & rich-text formatting toolbar inserting bold, italic, code, heading and quote tokens. */
export function RichTextToolbar({
  initialText = "Build **Velocity UI** components with `TypeScript`.",
  className,
  ...props
}: RichTextToolbarProps) {
  const [content, setContent] = React.useState(initialText)

  const wrapSelection = (prefix: string, suffix = "") => {
    setContent((prev) => `${prev}\n${prefix}Sample text${suffix}`.trim())
  }

  const actions = [
    { label: "Heading", icon: <Heading2 className="size-3.5" />, fn: () => wrapSelection("## ") },
    { label: "Bold", icon: <Bold className="size-3.5" />, fn: () => wrapSelection("**", "**") },
    { label: "Italic", icon: <Italic className="size-3.5" />, fn: () => wrapSelection("_", "_") },
    { label: "Inline code", icon: <Code className="size-3.5" />, fn: () => wrapSelection("`", "`") },
    { label: "Quote", icon: <Quote className="size-3.5" />, fn: () => wrapSelection("> ") },
    { label: "List", icon: <List className="size-3.5" />, fn: () => wrapSelection("- ") },
  ]

  return (
    <div
      className={[
        "mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-1 border-b border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
        {actions.map((a) => (
          <button
            key={a.label}
            type="button"
            aria-label={a.label}
            title={a.label}
            onClick={a.fn}
            className="flex size-7 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            {a.icon}
          </button>
        ))}
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        className="w-full resize-y bg-transparent p-3.5 font-mono text-xs text-neutral-900 outline-none dark:text-neutral-100"
      />
    </div>
  )
}
