"use client"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { useTheme } from "next-themes"
import type { Entry } from "./catalog"

const wide = new Set(["data-table", "kanban", "shadcn-sidebar", "shadcn-navigation-menu", "shadcn-table"])
const compact = new Set(["Buttons", "Overlays", "Messaging"])
export function format(item: Entry) {
  if (item.block && item.category !== "AI assistants")
    return ["Pricing", "Footers", "Tables"].includes(item.category) ? "tall" : "wide"
  if (wide.has(item.slug)) return "wide"
  if (
    compact.has(item.category) ||
    ["shadcn-breadcrumb", "shadcn-checkbox", "shadcn-badge", "shadcn-slider"].includes(item.slug)
  )
    return "compact"
  return "medium"
}

// A separate layout viewport keeps breakpoints independent of the surrounding grid.
// Miniatures share the existing React tree. Live examples run in their own document
// so focus traps, portals, keyboard listeners and fixed positioning stay local.
export function demoOptions(theme?: string, title?: string, initial?: string) {
  return (
    (theme ? "&theme=" + theme : "") +
    (title ? "&title=" + encodeURIComponent(title) : "") +
    (initial ? "&initial=" + encodeURIComponent(initial) : "")
  )
}
export function Viewport({
  item,
  width = 0,
  choice = 0,
  children,
  theme,
  title,
  custom,
  initial,
}: {
  item: Entry
  width?: number
  choice?: number
  children?: ReactNode
  theme?: string
  title?: string
  custom?: boolean
  initial?: string
}) {
  const mini = !!children
  const host = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [doc, attach] = useState<Document>()
  const [mount, setMount] = useState<HTMLElement>()
  const [error, fail] = useState(false)
  const [loaded, ready] = useState(false)
  const { resolvedTheme } = useTheme()
  const kind = format(item)
  const src = mini
    ? undefined
    : "/demo?item=" +
      item.slug +
      "&choice=" +
      choice +
      demoOptions(theme, title, initial) +
      (custom ? "&palette=1" : "")
  useEffect(() => {
    if (!doc || !mini) return
    const root = doc.documentElement
    root.className = document.documentElement.className
    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"],style')).map((n) =>
      n.cloneNode(true),
    )
    if (item.hero) {
      const link = doc.createElement("link")
      link.rel = "stylesheet"
      link.href = "/examples/heroui.css"
      styles.push(link)
    }
    doc.head.append(...styles)
    const node = doc.createElement("div")
    node.className = "demo-root demo-mini"
    node.dataset.item = item.slug
    doc.body.append(node)
    setMount(node)
    return () => {
      node.remove()
      for (const n of styles) n.parentNode?.removeChild(n)
    }
  }, [doc, mini, item.slug])
  useEffect(() => {
    if (doc && mini) {
      doc.documentElement.classList.toggle("dark", resolvedTheme === "dark")
      doc.documentElement.classList.toggle("light", resolvedTheme === "light")
    }
  }, [doc, mini, resolvedTheme])
  useEffect(() => {
    if (!doc) return
    const el = host.current!,
      view = frame.current!
    let raf = 0,
      disposed = false
    const measure = () => {
      const target = doc.querySelector<HTMLElement>(".demo-root")
      if (!target || !el.clientWidth) return
      const w = el.clientWidth
      const source = mini
        ? kind === "tall"
          ? 1200
          : kind === "wide"
            ? 1024
            : kind === "medium"
              ? 480
              : Math.max(w, 340)
        : width || w
      if (view.offsetWidth !== source) view.style.width = source + "px"
      const h = Math.ceil(Math.max(target.getBoundingClientRect().height, target.scrollHeight, 1))
      const naturalWidth = Math.max(source, target.scrollWidth)
      const scale = Math.min(w / naturalWidth, mini ? el.clientHeight / h : 1, 1)
      if (view.offsetHeight !== h) view.style.height = h + "px"
      view.style.transform = "translate(-50%,-50%) scale(" + scale + ")"
      if (!mini) el.style.height = Math.ceil(h * scale) + "px"
      view.style.visibility = "visible"
      ready(true)
    }
    function queue() {
      if (disposed) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    const resize = new ResizeObserver(queue)
    resize.observe(el)
    const watch = () => {
      const target = doc.querySelector(".demo-root")
      if (target) {
        resize.observe(target)
        queue()
        changes.disconnect()
      }
    }
    const changes = new MutationObserver(watch)
    // srcDoc documents can briefly have no body while the iframe is loading.
    // Observe the document element, which exists for the lifetime of the document.
    if (doc.documentElement) changes.observe(doc.documentElement, { childList: true, subtree: true })
    watch()
    doc.fonts?.ready?.then(queue)
    doc.fonts?.addEventListener("loadingdone", queue)
    doc.addEventListener("load", queue, true)
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      resize.disconnect()
      changes.disconnect()
      doc.fonts?.removeEventListener("loadingdone", queue)
      doc.removeEventListener("load", queue, true)
    }
  }, [doc, width, mini, kind])
  return (
    <div ref={host} className={mini ? "fit miniature" : "fit live"} inert={mini}>
      {!loaded && !error && <span className="v-loading" role="status" aria-label="Loading preview" />}
      {error ? (
        <p>Preview unavailable</p>
      ) : (
        <iframe
          ref={frame}
          src={src}
          srcDoc={mini ? "<!doctype html><html><head></head><body></body></html>" : undefined}
          title={item.name + " preview"}
          tabIndex={mini ? -1 : 0}
          onLoad={(e) => {
            const d = e.currentTarget.contentDocument
            if (d) attach(d)
            else fail(true)
          }}
        />
      )}
      {mount && createPortal(children, mount)}
    </div>
  )
}
