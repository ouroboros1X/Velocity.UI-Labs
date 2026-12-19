"use client"

import * as React from "react"

export interface DocumentFolderPage {
  id: string
  title: string
  content: React.ReactNode
}

export interface DocumentFolderProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  pages: DocumentFolderPage[]
  hinge?: "bottom" | "side"
  defaultOpen?: boolean
  onPageChange?: (id: string) => void
}

/** An expandable folder with a hinged cover and selectable document pages. */
export function DocumentFolder({
  label,
  pages,
  hinge = "bottom",
  defaultOpen = false,
  onPageChange,
  className,
  ...props
}: DocumentFolderProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [selected, setSelected] = React.useState(pages[0]?.id)
  const panelId = React.useId()
  const toggle = React.useRef<HTMLButtonElement>(null)
  const page = pages.find(item => item.id === selected) ?? pages[0]
  const coverPosition = hinge === "bottom"
    ? "origin-bottom rotate-x-[-75deg]"
    : "origin-left rotate-y-[-95deg]"

  return (
    <div
      {...props}
      className={["w-full max-w-xl min-w-0", className].filter(Boolean).join(" ")}
      onKeyDown={event => {
        props.onKeyDown?.(event)
        if (event.defaultPrevented || event.key !== "Escape" || !open) return
        event.stopPropagation()
        setOpen(false)
        toggle.current?.focus()
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(value => !value)}
        className="group relative isolate grid min-h-28 w-full items-center rounded-xl bg-amber-100 text-amber-950 [perspective:700px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 dark:bg-amber-950 dark:text-amber-50"
      >
        <span aria-hidden className={`absolute inset-x-0 top-4 bottom-0 -z-10 rounded-xl border border-amber-800/25 bg-amber-300 shadow-sm transition-transform duration-500 ease-out motion-reduce:transform-none dark:bg-amber-800 ${open ? coverPosition : ""}`} />
        <span aria-hidden className="absolute top-0 left-0 h-7 w-2/5 rounded-t-xl bg-amber-300 dark:bg-amber-800" />
        <span className="px-5 py-6 text-left font-semibold">
          {label}
          <span className="mt-1 block text-xs font-normal">{open ? "Close folder" : "Open folder"}</span>
        </span>
      </button>
      <div id={panelId} hidden={!open} className="mt-3 rounded-xl border border-border bg-background p-4 text-foreground">
        {page ? (
          <>
            <fieldset className="min-w-0">
              <legend className="sr-only">Choose a page</legend>
              <div className="flex flex-wrap gap-2">
                {pages.map(item => (
                  <label key={item.id} className="cursor-pointer rounded-md border border-border px-3 py-2 text-sm has-[:checked]:border-amber-600 has-[:checked]:bg-amber-500/15 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-amber-600">
                    <input
                      className="sr-only"
                      type="radio"
                      name={panelId}
                      checked={page.id === item.id}
                      onChange={() => { setSelected(item.id); onPageChange?.(item.id) }}
                    />
                    {item.title}
                  </label>
                ))}
              </div>
            </fieldset>
            <article aria-label={page.title} className="mt-4 border-t border-border pt-4 text-sm">
              {page.content}
            </article>
          </>
        ) : <p className="text-sm text-muted-foreground">This folder is empty.</p>}
      </div>
    </div>
  )
}
