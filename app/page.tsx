"use client"

import dynamic from "next/dynamic"
import {pages,base as colorBase,title as colorTitle} from "./velocity-1/routes"
const Studio=dynamic(()=>import("./velocity-1/studio"),{ssr:false})
import { Palette as ColorIcon } from "lucide-react"
import { Logo } from "./brand"
import { useState, useEffect, useRef, type ReactNode } from "react"
import { useTheme } from "next-themes"
import {
  AlignLeft,
  Tablet,
  Maximize2,
  House,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Box,
  Boxes,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronRight,
  Code2,
  CreditCard,
  Eye,
  GalleryHorizontalEnd,
  Image as Photo,
  LayoutDashboard,
  LayoutGrid,
  Layers,
  List,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  MousePointer2,
  Navigation,
  PanelTop,
  PanelsTopLeft,
  RotateCcw,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Table2,
  Terminal,
  TextCursorInput,
  Type,
  WandSparkles,
  X,
  type LucideIcon,
} from "lucide-react"
import { Toaster } from "@/components/shadcn/sonner"
import {
  catalog,
  bySlug,
  hrefFor,
  resolveRoute,
  categories,
  blockCategories,
  familyFor,
  variantName,
  type Family,
  type Entry,
} from "./catalog"
import { Cover, Preview } from "./preview"
import { Viewport, format, demoOptions } from "./viewport"
import { Home } from "./home"
import { CopyButton } from "./code-panel"
import { Guide } from "./guide"
import { CodePanel } from "./code-panel"
import { Palette, matches } from "./palette"
import "@/components/velocity/kit/kit.css"
import "./gallery.css"
import "./studio.css"

const icons: Record<string, LucideIcon> = {
  Buttons: MousePointer2,
  Cards: GalleryHorizontalEnd,
  "Forms & inputs": TextCursorInput,
  Navigation,
  Feedback: MessageSquare,
  Overlays: PanelsTopLeft,
  "Data display": ChartNoAxesCombined,
  "Text & code": Type,
  Media: Photo,
  Backgrounds: Layers,
  Effects: WandSparkles,
  Layout: LayoutDashboard,
  Messaging: AlignLeft,
  "AI assistants": Sparkles,
  Tables: Table2,
  Charts: ChartNoAxesCombined,
  Pricing: CreditCard,
  Footers: PanelTop,
  "Empty states": Box,
}
const detailText: Record<string, string> = {
  "shadcn-command": "Search actions and navigate results with the arrow keys.",
  "shadcn-card": "A compact login form with email, password and social sign-in.",
  "shadcn-button": "Text and icon buttons for common actions.",
  "shadcn-accordion": "Expand one section at a time to read product details.",
  "shadcn-tabs": "Switch between account and password settings.",
}
const groups = ["Components", "Blocks", "Saved"]
const categoryId = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-")
const totalVariants = (f: Family) => (f.examples.length > 1 ? f.examples.length : f.variants?.length || 1)

function IconButton({
  label,
  click,
  children,
  active,
}: {
  label: string
  click: () => void
  children: ReactNode
  active?: boolean
}) {
  return (
    <button className="v-icon" title={label} aria-label={label} aria-pressed={active} onClick={click}>
      {children}
    </button>
  )
}

function Detail({
  item,
  family,
  back,
  save,
  previous,
  next,
}: {
  item: Entry
  family: Family
  back: string
  save: ReactNode
  previous?: Family
  next?: Family
}) {
  const [mode, change] = useState("Preview")
  const [choice, choose] = useState(0)
  const [theme, previewTheme] = useState("")
  const [custom, setCustom] = useState(false)
  const [initial, setInitial] = useState("")
  const [title, rename] = useState("")
  const [revision, reset] = useState(0)
  const [expanded, expand] = useState(false)
  const [width, narrow] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const description =
    item.description ||
    detailText[item.slug] ||
    (item.thumbnail
      ? "External example from the original author."
      : "Explore " + item.name + " in the " + family.category.toLowerCase() + " collection.")
  return (
    <>
      <div className="v-path">
        <a href={back}>
          <ArrowLeft />
          {back === "#saved" ? "Saved" : back.startsWith("#blocks") ? "Blocks" : "Components"}
        </a>
        <ChevronRight />
        <a href={"#" + (family.block ? "blocks" : "components") + "/" + categoryId(family.category)}>
          {family.category}
        </a>
        <div className="grow" />
        {previous && (
          <a
            href={hrefFor(previous.slug)}
            className="v-icon"
            title={"Previous · " + previous.name}
            aria-label="Previous component"
          >
            <ArrowLeft />
          </a>
        )}
        {next && (
          <a
            href={hrefFor(next.slug)}
            className="v-icon"
            title={"Next · " + next.name}
            aria-label="Next component"
          >
            <ArrowRight />
          </a>
        )}
      </div>
      <div className="v-heading">
        <h1>{family.name}</h1>
        <div className="grow" />
        {save}
        <a className="v-action" href={"/docs/" + item.slug}>
          <BookOpen /> Documentation
        </a>
        {item.url && (
          <a className="v-action" href={item.url} target="_blank" rel="noreferrer">
            Reference <ArrowUpRight />
          </a>
        )}
      </div>
      {description && <p className="v-desc">{description}</p>}
      <div className="v-workbench">
        <div className="v-tools">
          {[
            "Preview",
          ...(!item.thumbnail ? ["Code", "Install", "Guide"] : []),
          ].map((x) => (
            <button key={x} aria-pressed={mode === x} onClick={() => change(x)}>
              {x === "Code" ? <Code2 /> : x === "Install" ? <Terminal /> : <Eye />}
              {x}
            </button>
          ))}
          <div className="grow" />
          {mode === "Preview" && (
            <>
              {!item.thumbnail && (
                <>
                  <select
                    aria-label="Preview theme"
                    value={theme}
                    onChange={(e) => previewTheme(e.target.value)}
                  >
                    <option value="">Site theme</option>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </select>
                  <IconButton label="Desktop" click={() => narrow(1280)} active={width === 1280}>
                    <Monitor />
                  </IconButton>
                  <IconButton label="Tablet" click={() => narrow(768)} active={width === 768}>
                    <Tablet />
                  </IconButton>
                  <IconButton label="Mobile" click={() => narrow(390)} active={width === 390}>
                    <Smartphone />
                  </IconButton>
                  <IconButton label="Fit available width" click={() => narrow(0)} active={!width}>
                    <LayoutGrid />
                  </IconButton>
                  <button
                    className="expand-demo"
                    onClick={() => {
                      expand(true)
                      dialog.current?.showModal()
                    }}
                  >
                    <Maximize2 />
                    Full preview
                  </button>
                </>
              )}
              <IconButton label="Reset preview" click={() => reset(revision + 1)}>
                <RotateCcw />
              </IconButton>
            </>
          )}
        </div>
        {mode === "Preview" && (
          <section className="v-stage" aria-label="Preview" key={revision + "-" + choice}>
            {item.thumbnail ? (
              <Preview item={item} choice={choice} />
            ) : (
              <Viewport
                custom={custom}
                initial={initial}
                key={JSON.stringify([theme, title, initial])}
                item={item}
                width={width}
                choice={choice}
                theme={theme}
                title={title}
              />
            )}
          </section>
        )}
        <dialog className="v-full" ref={dialog} onClose={() => expand(false)} aria-label="Full preview">
          <div>
            <strong>{family.name}</strong>
            <button className="v-action" onClick={() => dialog.current?.close()}>
              Close <X />
            </button>
          </div>
          {expanded && (
            <iframe
              title={family.name + " full preview"}
              loading="lazy"
              src={
                "/demo?item=" +
                item.slug +
                "&choice=" +
                choice +
                demoOptions(theme, title, initial) +
                (custom ? "&palette=1" : "")
              }
            />
          )}
        </dialog>
        {item.extension && (
          <div className="guide-pages">
            <a href={colorBase+"visualizer?demo=" + item.slug}>Open in Velocity-1 ↗</a>
            <button
              className="v-action"
              onClick={() => {
                setCustom(!custom)
                reset(revision + 1)
              }}
            >
              {custom ? "Clear palette" : "Apply custom palette"}
            </button>
          </div>
        )}
        {mode !== "Preview" && !item.thumbnail && (
          <Guide choice={choice} initial={initial} item={item} tab={mode} title={title} />
        )}
        {mode === "Preview" && item.extension && (
          <form
            key={title}
            className="guide-pages"
            onSubmit={(e) => {
              e.preventDefault()
              const values = new FormData(e.currentTarget)
              rename(String(values.get("title") || "").trim())
              setInitial(String(values.get("initial") || ""))
            }}
          >
            <label>
              Accessible name
              <input name="title" defaultValue={title} placeholder={item.name} maxLength={70} />
            </label>
            {item.control && (
              <label>
                {item.control.label}
                <input
                  type={typeof item.control.value === "string" ? "color" : "number"}
                  required
                  name="initial"
                  defaultValue={initial || item.control.value}
                  min={item.control.min}
                  max={item.control.max}
                />
              </label>
            )}
            <button className="v-action">Apply</button>
          </form>
        )}
        {(family.examples.length > 1 || item.variants) && (
          <div className="v-variants">
            <span>Variant</span>
            {family.examples.map(
              (x) =>
                family.examples.length > 1 && (
                  <a key={x.slug} href={hrefFor(x.slug)} aria-current={x === item ? "page" : undefined}>
                    {variantName(x.slug)}
                  </a>
                ),
            )}
            {item.variants?.map((v, i) => (
              <button key={v} aria-pressed={choice === i} onClick={() => choose(i)}>
                {v}
              </button>
            ))}
          </div>
        )}
      </div>
      <InlineDocs item={item} family={family} description={description} variant={item.variants?.[choice]} />
    </>
  )
}

function InlineDocs({
  item,
  family,
  description,
  variant,
}: {
  item: Entry
  family: Family
  description?: string
  variant?: string
}) {
  const [installTab, setInstallTab] = useState<"cli" | "manual">("cli")
  const exportSymbol = family.name.replace(/[^A-Za-z0-9]/g, "")
  const usageSnippet = variant
    ? `<${exportSymbol} variant="${variant}" />`
    : `<${exportSymbol} />`

  return (
    <section
      aria-label={`${family.name} documentation`}
      style={{
        marginTop: 32,
        paddingTop: 28,
        borderTop: "1px solid var(--line)",
        display: "grid",
        gap: 28,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>Documentation</h2>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--muted)" }}>
            Installation, usage, technologies, accessibility, and FAQ for {family.name}.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <CopyButton value={`@velocity-ui/${item.slug}`} label={`@velocity-ui/${item.slug}`} />
          <a className="v-action" href={"/docs/" + item.slug}>
            <BookOpen /> Full API &amp; Props →
          </a>
        </div>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Installation</h3>
          <div style={{ display: "inline-flex", gap: 4, padding: 3, borderRadius: 9, border: "1px solid var(--line)", background: "var(--surface)" }}>
            {(["cli", "manual"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setInstallTab(t)}
                style={{
                  border: 0,
                  borderRadius: 6,
                  padding: "4px 10px",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                  background: installTab === t ? "var(--paper)" : "transparent",
                  color: installTab === t ? "var(--ink)" : "var(--muted)",
                }}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        {installTab === "cli" ? (
          <CodePanel code={`npx shadcn@latest add @velocity-ui/${item.slug}`} language="Shell" />
        ) : (
          <CodePanel code={`npm install velocity-ui-labs\n\n// Import directly:\nimport { ${exportSymbol} } from "velocity-ui-labs/${item.slug}"`} language="TSX" />
        )}
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Overview</h3>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: "var(--muted)" }}>
          {description || `${family.name} is an interactive ${family.block ? "block" : "component"} in the ${family.category} category, built with React, TypeScript, and Tailwind CSS.`}
        </p>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Technologies</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {["React", "TypeScript", "Tailwind CSS", "Velocity MCP"].map((tech) => (
            <span
              key={tech}
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                border: "1px solid var(--line)",
                background: "var(--surface)",
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Usage</h3>
        <CodePanel code={usageSnippet} language="TSX" />
      </div>

      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div style={{ padding: 16, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface)" }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600 }}>Use cases</h3>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: "var(--muted)" }}>
            <li>{family.category} workflows</li>
            <li>Light &amp; dark mode interfaces</li>
            <li>Responsive web apps</li>
          </ul>
        </div>
        <div style={{ padding: 16, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface)" }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600 }}>Accessibility &amp; Customization</h3>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: "var(--muted)" }}>
            <li>Keyboard &amp; focus-visible support</li>
            <li>Pass <code>className</code> or edit Tailwind tokens</li>
            <li>Discoverable via Velocity MCP</li>
          </ul>
        </div>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>FAQ</h3>
        <div style={{ borderTop: "1px solid var(--line)" }}>
          <details style={{ borderBottom: "1px solid var(--line)", padding: "10px 0" }}>
            <summary style={{ cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
              Is {family.name} free for commercial use?
            </summary>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--muted)" }}>
              Yes. Velocity UI original implementations are Apache-2.0 licensed and free for commercial and open-source projects.
            </p>
          </details>
          <details style={{ borderBottom: "1px solid var(--line)", padding: "10px 0" }}>
            <summary style={{ cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
              How do I retrieve {family.name} via Velocity MCP?
            </summary>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--muted)" }}>
              Call <code>get_component</code> or <code>get_install_plan</code> with id <code>{item.slug}</code>.
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}

export default function Gallery() {
  const [hash, route] = useState("home")
  const [query, search] = useState("")
  const [sort, order] = useState("Featured")
  const [saved, save] = useState<string[]>([])
  const [open, toggle] = useState(false)
  const [list, compact] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const [finding, find] = useState(false)
  const PAGE_SIZE = 24
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const last = useRef("")
  const scroll = useRef(0)
  const item = bySlug.get(hash)
  const family = familyFor(hash)
  const [root, cat] = hash.split("/")
  const group = family
    ? family.block
      ? "Blocks"
      : "Components"
    : groups.find((x) => x.toLowerCase() === root) || "Components"
  const isSaved = group === "Saved"
  const isBlock = group === "Blocks"
  const menu = isBlock ? blockCategories : categories
  const category = family?.category || menu.find((x) => categoryId(x) === cat)
  const base = "#" + group.toLowerCase()
  const term = query.toLowerCase().trim()
  const home = hash === "home" && !term
  const [, ,tool="generate",color]=hash.split("?")[0].split("/")
  const studio=root==="components"&&cat==="velocity-1"&&!term
  const drawer = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const media = matchMedia("(min-width:841px)")
    function close() {
      if (media.matches) toggle(false)
    }
    media.addEventListener("change", close)
    if (open) drawer.current?.showModal()
    else drawer.current?.close()
    return () => media.removeEventListener("change", close)
  }, [open])
  useEffect(() => {
    function sync() {
      const next = resolveRoute(location.hash.slice(1) || "home")
      if (!familyFor(next)) {
        if (last.current !== next) {
          search("")
          scroll.current = 0
        }
        last.current = next
      }
      route(next)
      toggle(false)
      requestAnimationFrame(() => window.scrollTo(0, familyFor(next) ? 0 : scroll.current))
    }
    function keyboard(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        toggle(false)
        find(true)
      }
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        toggle(false)
        search("")
      }
    }
    try {
      const keys = JSON.parse(
        localStorage.getItem("velocity:saved") ?? localStorage.getItem("motif:saved") ?? "[]",
      )
      if (Array.isArray(keys))
        save([...new Set(keys.map((x) => familyFor(x)?.slug).filter((x): x is string => !!x))])
    } catch {}
    sync()
    window.addEventListener("hashchange", sync)
    window.addEventListener("keydown", keyboard)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("keydown", keyboard)
    }
  }, [])
  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [hash, term, sort])
  useEffect(() => {
    const el = loadMoreRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibleCount((c) => c + PAGE_SIZE)
      },
      { rootMargin: "320px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [hash, term, sort, list])
  useEffect(() => {
    document.title = studio?colorTitle(tool)+" — Velocity UI":home
      ? "Velocity UI — React Components and Blocks"
      : (family?.name || category || group) + " — Velocity UI"
  }, [family, category, group, home,studio,tool])
  function bookmark(x: Family) {
    const active = saved.includes(x.slug)
    return (
      <IconButton
        label={(active ? "Unsave " : "Save ") + x.name}
        active={active}
        click={() => {
          const next = active ? saved.filter((k) => k !== x.slug) : [...saved, x.slug]
          save(next)
          try {
            localStorage.setItem("velocity:saved", JSON.stringify(next))
          } catch {}
        }}
      >
        <Bookmark fill={active ? "currentColor" : "none"} />
      </IconButton>
    )
  }
  function clear() {
    toggle(false)
    search("")
    window.scrollTo(0, 0)
    scroll.current = 0
  }
  const pool = catalog.filter((x) => (isSaved ? saved.includes(x.slug) : !!x.block === isBlock))
  const results = (term ? catalog : pool).filter((x) =>
    term ? matches(x, term) : !category || x.category === category,
  )
  if (sort === "Name A–Z") results.sort((a, b) => a.name.localeCompare(b.name, "en"))
  if (sort === "Most variants") results.sort((a, b) => totalVariants(b) - totalVariants(a))
  const siblings = pool.filter((x) => x.category === category)
  const index = family ? siblings.indexOf(family) : -1
  const cards = (entries: Family[], row = false) => (
    <div className="v-grid" data-blocks={entries.every((x) => x.block)} data-list={row}>
      {entries.map((x) => (
        <article key={x.slug} className="v-tile">
          {!row && (
            <div className="v-cover" aria-hidden data-format={format(x)} data-cover={x.slug}>
              <Cover item={x} />
            </div>
          )}
          <a
            className="v-link"
            href={hrefFor(x.slug)}
            onClick={() => {
              if (!family) scroll.current = window.scrollY || 0
              search("")
            }}
          >
            <div className="v-label">
              <span>{x.name}</span>
              {row && x.description && <small className="list-note">{x.description}</small>}
              {totalVariants(x) > 1 && <small>{totalVariants(x)} variants</small>}
              {row && <em>{x.category}</em>}
              {x.thumbnail && <ArrowUpRight aria-label="External example" />}
            </div>
          </a>
          <a className="tile-doc-link" href={"/docs/" + x.slug} aria-label={"Documentation for " + x.name} title="Documentation">
            <BookOpen size={16} />
          </a>
          {bookmark(x)}
        </article>
      ))}
    </div>
  )
  const navigation = (
    <>
      <div className="v-mobile-nav">
        <Logo onHome={clear} />
        <IconButton click={() => toggle(false)} label="Close">
          <X />
        </IconButton>
      </div>
      <nav>
        <a href="#home" className="drawer-home" onClick={clear}>
          <House />
          Home
        </a>

        {groups.map((x, i) => {
          const Icon = [LayoutGrid, Boxes, Bookmark][i]
          return (
            <a
              key={x}
              className={"v-section v-section-" + i}
              href={"#" + x.toLowerCase()}
              onClick={clear}
              aria-current={!home && !studio && group === x && !category && !term ? "page" : undefined}
            >
              <Icon />
              {i === 2 ? "Saved" : "All " + x.toLowerCase()}
              <span>{i === 2 ? saved.length : catalog.filter((y) => !!y.block === !!i).length}</span>
            </a>
          )
        })}
        <a href={colorBase+"generate"} onClick={clear} aria-current={studio?"true":undefined}>
          <ColorIcon/>Velocity-1<span>{pages.length}</span>
        </a>
      </nav>
      {studio && <details className="sections color-menu" open>
        <summary>Color tools</summary>
        <nav>{pages.map(x=><a key={x} href={colorBase+x} onClick={clear} aria-current={studio&&tool===x?"page":undefined}>{colorTitle(x)}</a>)}</nav>
      </details>}
      <details open className="sections">
        <summary>Categories</summary>
        <nav>
          {menu.map((name) => {
            const Icon = icons[name] ?? Layers
            return (
              <a
                key={name}
                aria-current={category === name && !term ? "page" : undefined}
                href={"#" + (isBlock ? "blocks" : "components") + "/" + categoryId(name)}
                onClick={clear}
              >
                <Icon />
                {name}
                <span>{catalog.filter((x) => !!x.block === isBlock && x.category === name).length}</span>
              </a>
            )
          })}
        </nav>
      </details>
    </>
  )
  return (
    <div className="velocity" data-home={home}>
      <header className="v-top">
        <button
          aria-expanded={open}
          aria-label="Open categories"
          className="v-menu"
          onClick={() => toggle(!open)}
        >
          <Menu />
        </button>
        <Logo onHome={clear} />
        <nav>
          <a href="#home" onClick={clear} aria-current={home ? "page" : undefined}>
            Home
          </a>
          {groups.slice(0, 2).map((x) => (
            <a
              key={x}
              href={"#" + x.toLowerCase()}
              onClick={clear}
              aria-current={!term && !home && !studio && group === x ? "page" : undefined}
            >
              {x}
            </a>
          ))}
          <a href="/docs/guide/introduction">Documentation</a>
  
        </nav>
        <div className="grow" />
        <button
          className="v-search"
          aria-label="Search library"
          aria-haspopup="dialog"
          onClick={() => find(true)}
        >
          <Search />
          <span>{query || "Search library…"}</span>
          <kbd>⌘ K</kbd>
        </button>
        {term && (
          <IconButton label="Clear search" click={clear}>
            <X />
          </IconButton>
        )}
        <IconButton label="Toggle theme" click={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <Sun className="hidden dark:block" />
          <Moon className="dark:hidden" />
        </IconButton>
        {home && (
          <a href="#components" className="start" onClick={clear}>
            Get started
          </a>
        )}
      </header>
      {finding && (
        <Palette
          initial={query}
          close={() => find(false)}
          select={(q) => {
            clear()
            search(q)
          }}
        />
      )}
      {!home && <aside className="v-side">{navigation}</aside>}
      <dialog
        aria-label="Library navigation"
        className="v-side drawer"
        ref={drawer}
        onClose={() => toggle(false)}
      >
        {navigation}
      </dialog>
      <main className="v-main">
        {home ? (
          <Home
            save={bookmark}
            search={(q) => {
              clear()
              search(q)
            }}
          />
        ) : (
          <div className="v-wrap">
            {studio ? <Studio key={hash} tool={tool} color={color}/> : item && family && !term ? (
              <>
                <Detail
                  key={item.slug}
                  item={item}
                  family={family}
                  back={last.current && last.current !== "home" ? "#" + last.current : base}
                  save={bookmark(family)}
                  previous={siblings[index - 1]}
                  next={siblings[index + 1]}
                />
                {siblings.length > 1 && (
                  <>
                    <div className="v-more">
                      <h2>More in {category}</h2>
                      <a href={base + "/" + categoryId(family.category)}>
                        View all <ArrowRight />
                      </a>
                    </div>
                    {cards(siblings.filter((x) => x !== family).slice(0, 3))}
                  </>
                )}
              </>
            ) : (
              <>
                <div className="library-header">
                  <div className="v-heading">
                    <h1>{term ? "Search results" : category || group}</h1>
                    <sup>{(term ? catalog : pool).length}</sup>
                  </div>
                  <p className="v-sub">
                    {term ? "Matching components and blocks across the library." : isSaved
                      ? "Your bookmarked components and blocks on this device." : isBlock
                      ? "Explore complete sections and try their layout variants."
                      : "Explore reusable interface elements and interactive examples."}
                  </p>
                  <div className="library-toolbar">
                    <span role="status">Showing {results.length} of {(term ? catalog : pool).length} {term ? "examples" : isSaved ? "saved items" : isBlock ? "blocks" : "components"}</span>
                    <div className="library-controls">
                      <label className="library-category">
                        <span className="sr-only">Category</span>
                        <select aria-label="Category" value={category || ""} disabled={!!term || isSaved} onChange={e => { location.hash = base.slice(1) + (e.target.value ? "/" + categoryId(e.target.value) : "") }}>
                          <option value="">All categories</option>
                          {menu.map(name => <option key={name}>{name}</option>)}
                        </select>
                      </label>
                      <label className="v-sort">
                        {sort}<ChevronDown />
                        <select aria-label="Sort examples" value={sort} onChange={(e) => order(e.target.value)}>
                          <option>Featured</option><option>Name A–Z</option><option>Most variants</option>
                        </select>
                      </label>
                      <div className="v-switcher">
                        <IconButton label="Grid view" active={!list} click={() => compact(false)}><LayoutGrid /></IconButton>
                        <IconButton label="List view" active={list} click={() => compact(true)}><List /></IconButton>
                      </div>
                    </div>
                  </div>
                </div>
                {results.length ? (
                  <>
                    {cards(results.slice(0, visibleCount), list)}
                    {visibleCount < results.length && (
                      <div ref={loadMoreRef} style={{ display: "flex", justifyContent: "center", gap: 12, padding: "28px 0 12px" }}>
                        <button
                          type="button"
                          className="v-action"
                          onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        >
                          Show more ({Math.min(PAGE_SIZE, results.length - visibleCount)} of {results.length - visibleCount} remaining)
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="v-empty">
                    <Bookmark />
                    <h2>{term ? "No matches" : "Nothing saved yet"}</h2>
                    <p>{term ? "Try another search." : "Select a bookmark to keep an example here."}</p>
                    <a className="v-action" href="#components" onClick={clear}>
                      Browse components
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
      <Toaster />
    </div>
  )
}
