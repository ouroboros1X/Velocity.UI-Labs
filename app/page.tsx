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
import "./landing.css"
import velocityImports from "./docs/velocity-imports.json"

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
  Widgets: LayoutGrid,
  "3D": Box,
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
  siblings = [],
}: {
  item: Entry
  family: Family
  back: string
  save: ReactNode
  previous?: Family
  next?: Family
  siblings?: Family[]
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
      <InlineDocs
        item={item}
        family={family}
        description={description}
        choice={choice}
        choose={choose}
        siblings={siblings}
        previous={previous}
        next={next}
      />
    </>
  )
}

function InlineDocs({
  item,
  family,
  description,
  choice,
  choose,
  siblings,
  previous,
  next,
}: {
  item: Entry
  family: Family
  description?: string
  choice: number
  choose: (i: number) => void
  siblings: Family[]
  previous?: Family
  next?: Family
}) {
  const [installTab, setInstallTab] = useState<"cli" | "manual">("cli")
  const [manager, setManager] = useState<"npm" | "pnpm" | "yarn" | "bun">("npm")
  const [activeSection, setActiveSection] = useState("doc-installation")
  const packed = (velocityImports as Record<string, { path: string; symbol: string }>)[item.slug]
  const install = item.block ? "npx velocity-ui-labs add blocks/" + item.slug : packed ? "npx velocity-ui-labs add " + packed.path.slice("velocity-ui-labs/".length) : ""
  const exportSymbol = packed?.symbol || family.name.replace(/[^A-Za-z0-9]/g, "")
  const activeVariant = item.variants?.[choice]
  const hasVariants = (item.variants && item.variants.length > 0) || family.examples.length > 1
  const usageSnippet = activeVariant
    ? `<${exportSymbol} variant="${activeVariant}" />`
    : `<${exportSymbol} />`

  const related = siblings.filter((s) => s.slug !== family.slug).slice(0, 4)

  const tocItems: { id: string; label: string; sub?: boolean }[] = [
    { id: "doc-installation", label: "Installation" },
    ...(hasVariants
      ? [
          { id: "doc-variants", label: "Variants" },
          ...(item.variants ?? []).slice(0, 5).map((v) => ({
            id: "doc-variants",
            label: v,
            sub: true,
          })),
        ]
      : []),
    { id: "doc-overview", label: "Overview" },
    { id: "doc-technologies", label: "Technologies" },
    { id: "doc-usage", label: "Usage" },
    { id: "doc-props", label: "Props" },
    { id: "doc-use-cases", label: "Use cases" },
    { id: "doc-features", label: "Features" },
    { id: "doc-accessibility", label: "Accessibility" },
    { id: "doc-customization", label: "Customization" },
    ...(related.length > 0 ? [{ id: "doc-related", label: "Related components" }] : []),
    { id: "doc-guides", label: "Topic guides" },
    { id: "doc-faq", label: `${family.name} FAQ` },
  ]

  useEffect(() => {
    const ids = Array.from(new Set(tocItems.map((t) => t.id)))
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    if (!elements.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible?.target.id) setActiveSection(visible.target.id)
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 },
    )
    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [item.slug, hasVariants, related.length])

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section className="v-doc-shell" aria-label={`${family.name} documentation`}>
      <div className="v-doc-main">
        <div id="doc-installation" className="v-doc-section">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <h2>Installation</h2>
            {(packed || item.block) && <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <CopyButton value={item.block ? item.slug : packed!.path} label={item.block ? item.slug : packed!.path} />
              <div className="v-doc-tabs" role="group" aria-label="Installation method">
                <button type="button" aria-pressed={installTab === "cli"} onClick={() => setInstallTab("cli")}>
                  CLI
                </button>
                <button type="button" aria-pressed={installTab === "manual"} onClick={() => setInstallTab("manual")}>
                  Manual
                </button>
              </div>
            </div>}
          </div>
          {!packed && !item.block ? <p>Website example. See the <a href="/docs/guide/installation">source setup guide</a> for manual installation.</p> : installTab === "cli" ? (
            <>
              <div className="v-doc-tabs" role="group" aria-label="Package manager">
                {(["npm", "pnpm", "yarn", "bun"] as const).map(m => (
                  <button key={m} type="button" aria-pressed={manager === m} onClick={() => setManager(m)}>{m}</button>
                ))}
              </div>
              <CodePanel code={manager === "npm" ? install : manager === "pnpm" ? "pnpm dlx " + install.slice(4) : manager === "yarn" ? "yarn dlx " + install.slice(4) : "bunx " + install.slice(4)} language="Shell" />
            </>
          ) : item.block ? (
            <p>Download the <a href={"/r/" + item.slug + ".json"}>block registry resource</a> for its source files and dependencies.</p>
          ) : (
            <CodePanel
              code={`npm install velocity-ui-labs\n\nimport { ${exportSymbol} } from "${packed!.path}"`}
              language="TSX"
            />
          )}
        </div>

        {hasVariants && (
          <div id="doc-variants" className="v-doc-section">
            <h2>Variants</h2>
            <p>
              Switch between variants below to update the live preview above and the generated usage snippet.
            </p>
            <div className="v-doc-chips">
              {family.examples.length > 1 &&
                family.examples.map((ex) => (
                  <a
                    key={ex.slug}
                    className="v-doc-chip"
                    href={hrefFor(ex.slug)}
                    aria-pressed={ex.slug === item.slug}
                  >
                    {variantName(ex.slug)}
                  </a>
                ))}
              {item.variants?.map((v, i) => (
                <button
                  key={v}
                  type="button"
                  className="v-doc-chip"
                  aria-pressed={choice === i}
                  onClick={() => choose(i)}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        <div id="doc-overview" className="v-doc-section">
          <h2>Overview</h2>
          <p>
            {description ||
              `${family.name} is a reusable ${family.block ? "block" : "component"} in the ${family.category} category.`}
          </p>
          <p>
            This implementation is designed for {family.category.toLowerCase()} workflows and ships as editable React
            and TypeScript source so its behavior, tokens, and responsive styling stay directly inside your project.
          </p>
        </div>

        <div id="doc-technologies" className="v-doc-section">
          <h2>Technologies</h2>
          <div className="v-doc-chips">
            {["React", "TypeScript", "Tailwind CSS", "Velocity UI", "Velocity MCP"].map((tech) => (
              <span key={tech} className="v-doc-chip">
                {tech}
              </span>
            ))}
          </div>
          <p>
            Zero proprietary runtime lock-in. Styling uses Velocity UI CSS variables with full light and dark mode
            support.
          </p>
        </div>

        <div id="doc-usage" className="v-doc-section">
          <h2>Usage</h2>
          <p>
            Import <code>{exportSymbol}</code> after installation and render it directly in your React component tree.
          </p>
          <CodePanel code={usageSnippet} language="TSX" />
        </div>

        <div id="doc-props" className="v-doc-section">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <h2>Props</h2>
            <a className="v-action" href={"/docs/" + item.slug}>
              <BookOpen /> Full API page →
            </a>
          </div>
          <div className="v-doc-table-wrap">
            <table className="v-doc-table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Required</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {item.variants && item.variants.length > 0 && (
                  <tr>
                    <td>
                      <code>variant</code>
                    </td>
                    <td>
                      <code>{item.variants.map((v) => `"${v}"`).join(" | ")}</code>
                    </td>
                    <td>No</td>
                    <td>Selects the active visual or behavioral variant for {family.name}.</td>
                  </tr>
                )}
                <tr>
                  <td>
                    <code>className</code>
                  </td>
                  <td>
                    <code>string</code>
                  </td>
                  <td>No</td>
                  <td>Optional CSS / Tailwind utility classes merged onto the root container.</td>
                </tr>
                <tr>
                  <td>
                    <code>children</code>
                  </td>
                  <td>
                    <code>React.ReactNode</code>
                  </td>
                  <td>No</td>
                  <td>Custom content or composition slot when extending {family.name}.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div id="doc-use-cases" className="v-doc-section">
          <h2>Use cases</h2>
          <ul className="v-doc-list">
            <li>Production interfaces needing a dedicated {family.category.toLowerCase()} pattern</li>
            <li>Interactive product dashboards, web apps, and marketing surfaces</li>
            <li>Theme-aware light and dark mode React applications</li>
          </ul>
        </div>

        <div id="doc-features" className="v-doc-section">
          <h2>Features</h2>
          <ul className="v-doc-list">
            <li>Copy-paste TypeScript &amp; React source that remains inside your repository</li>
            <li>Interactive live preview with desktop, tablet, mobile, and theme controls</li>
            <li>Consistent Velocity UI token support for light and dark themes</li>
            <li>Discoverable via Velocity MCP (<code>get_component</code> &amp; <code>get_install_plan</code>)</li>
            <li>Reduced-motion respectful transitions and clean keyboard navigation</li>
          </ul>
        </div>

        <div id="doc-accessibility" className="v-doc-section">
          <h2>Accessibility</h2>
          <ul className="v-doc-list">
            <li>Preserves semantic HTML landmarks, roles, and ARIA attributes where applicable</li>
            <li>Keyboard focus-visible outlines and logical tab order across interactive controls</li>
            <li>Respects <code>prefers-reduced-motion</code> media preferences</li>
          </ul>
        </div>

        <div id="doc-customization" className="v-doc-section">
          <h2>Customization</h2>
          <ul className="v-doc-list">
            <li>Override spacing, colors, and radii via CSS custom properties or Tailwind utility classes</li>
            <li>Use the <code>className</code> prop for local layout adjustments, or edit the copied source directly</li>
          </ul>
        </div>

        {related.length > 0 && (
          <div id="doc-related" className="v-doc-section">
            <h2>Related components</h2>
            <div className="v-doc-related">
              {related.map((rel) => (
                <a key={rel.slug} className="v-doc-related-card" href={hrefFor(rel.slug)}>
                  <strong>{rel.name}</strong>
                  <span>{rel.description || `Explore ${rel.name} in ${rel.category}.`}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div id="doc-guides" className="v-doc-section">
          <h2>Topic guides</h2>
          <p>See how {family.name} fits into broader Velocity UI architecture and tooling workflows.</p>
          <div className="v-doc-chips">
            <a className="v-doc-chip" href="/docs/guide/introduction">
              Introduction
            </a>
            <a className="v-doc-chip" href="/docs/guide/velocity-mcp">
              Velocity MCP Server
            </a>
            <a className="v-doc-chip" href="/docs/guide/theming">
              Theming &amp; Tokens
            </a>
            <a className="v-doc-chip" href="/docs/guide/accessibility">
              Accessible React Components
            </a>
          </div>
        </div>

        <div id="doc-faq" className="v-doc-section">
          <h2>{family.name} FAQ</h2>
          <div className="v-doc-faq">
            <details>
              <summary>Is {family.name} free to use in commercial projects?</summary>
              <p>
                Yes. Velocity UI original implementations are Apache-2.0 licensed and free for commercial and open-source
                projects.
              </p>
            </details>
            <details>
              <summary>How do I install {family.name}?</summary>
              <p>
                {packed ? <>Run <code>{install}</code> and import from <code>{packed.path}</code>.</> : "This example is outside the npm package. Follow the manual setup instructions."}
              </p>
            </details>
            <details>
              <summary>Can I use {family.name} in Next.js App Router?</summary>
              <p>
                Yes. All Velocity UI components work cleanly with Next.js App Router and React 19 client boundaries.
              </p>
            </details>
            <details>
              <summary>How do I retrieve {family.name} via Velocity MCP?</summary>
              <p>
                Call <code>get_component</code> or <code>get_install_plan</code> with id <code>{item.slug}</code>.
              </p>
            </details>
          </div>
          {(previous || next) && (
            <div className="v-doc-pager">
              {previous ? (
                <a href={hrefFor(previous.slug)}>
                  <small>← Previous</small>
                  <strong>{previous.name}</strong>
                </a>
              ) : (
                <div />
              )}
              {next && (
                <a href={hrefFor(next.slug)} style={{ textAlign: "right" }}>
                  <small>Next →</small>
                  <strong>{next.name}</strong>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <aside className="v-doc-toc" aria-label="On This Page">
        <div className="v-doc-toc-title">On This Page</div>
        <div className="v-doc-toc-list">
          {tocItems.map((t, idx) => (
            <button
              key={`${t.id}-${t.label}-${idx}`}
              type="button"
              className="v-doc-toc-item"
              data-sub={t.sub ? "true" : undefined}
              data-active={!t.sub && activeSection === t.id ? "true" : undefined}
              onClick={() => scrollToSection(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </aside>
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
      const rawHash = decodeURIComponent(location.hash.slice(1) || "home")
      if (/^(reference|references|credits)(\/|$)/i.test(rawHash)) {
        location.replace("/docs/guide/introduction")
        return
      }
      const next = resolveRoute(rawHash)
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
          <a href="/widgets">Widgets</a>
          <a href="/docs/guide/introduction">Documentation</a>
          <a href="/mcp">MCP</a>
  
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
                  siblings={siblings}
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
                    {(term || category) && <sup>{(term ? catalog : pool).length}</sup>}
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
