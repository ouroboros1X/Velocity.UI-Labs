import { useEffect, useRef, useState } from "react"
import { Command } from "cmdk"
import { ArrowRight, Search, Boxes, LayoutGrid } from "lucide-react"
import { catalog, hrefFor, variantName, type Family } from "./catalog"

export function matches(x: Family, term: string) {
  return x.examples.some((y) =>
    [x.name, x.category, y.name, variantName(y.slug)].join(" ").toLowerCase().includes(term),
  )
}
export function Palette({
  initial,
  close,
  select,
}: {
  initial: string
  close: () => void
  select: (q: string) => void
}) {
  const [q, set] = useState(initial)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    el.querySelector("input")?.select()
    return () => el.close()
  }, [])
  const term = q.trim().toLowerCase()
  const results = term ? catalog.filter((x) => matches(x, term)) : catalog
  return (
    <dialog
      ref={ref}
      aria-label="Search library"
      className="palette"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <Command label="Search library" shouldFilter={false} loop>
        <div className="query-bar">
          <Search />
          <Command.Input placeholder="Search components and blocks…" value={q} onValueChange={set} />
          <button onClick={close}>Esc</button>
        </div>
        <Command.List key={term}>
          <Command.Empty>No matches. Try another component or category.</Command.Empty>
          {term && results.length > 0 && (
            <Command.Item
              value="results"
              onSelect={() => {
                select(q)
                close()
              }}
            >
              {results.length === 1 ? "View 1 result" : "Show all " + results.length + " results"}{" "}
              <ArrowRight />
            </Command.Item>
          )}
          {results.slice(0, 40).map((x) => (
            <Command.Item
              key={x.slug}
              value={x.slug}
              onSelect={() => {
                select("")
                close()
                location.hash = hrefFor(x.slug)
              }}
            >
              {x.block ? <Boxes /> : <LayoutGrid />}
              {x.name}
              <small>{x.category}</small>
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </dialog>
  )
}
