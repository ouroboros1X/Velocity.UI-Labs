"use client"
import { useState, useEffect, lazy, Suspense } from "react"
import { CodePanel, CopyButton } from "../code-panel"
import { DocsShell, Heading } from "./shell"
import type { DocFamily } from "./types"
import index from "@/content/docs/index.json"

const PackedExample = lazy(() =>
  import("./packed-examples").then((m) => ({
    default: ({ id }: { id: string }) => m.packedExamples[id]?.(),
  })),
)

function SourceViewer({ files }: { files: { path: string; url: string }[] }) {
  const [file, setFile] = useState(0)
  const [code, setCode] = useState("")
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open || !files[file]) return
    const controller = new AbortController()
    setCode("")
    setFailed(false)
    fetch(files[file].url, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error()
        return r.text()
      })
      .then(setCode)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => controller.abort()
  }, [files, file, open])

  if (!files.length) return null

  return (
    <details className="docs-source-viewer" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Read source files</summary>
      <label>
        Source file{" "}
        <select value={file} onChange={(e) => setFile(+e.target.value)}>
          {files.map((f, i) => (
            <option key={f.path} value={i}>
              {f.path}
            </option>
          ))}
        </select>
      </label>
      <CodePanel code={code} failed={failed} language={files[file].path.endsWith(".css") ? "CSS" : "TSX"} />
    </details>
  )
}

export function DocPage({ doc, selected }: { doc: DocFamily; selected: string }) {
  const v = doc.variants.find((x) => x.id === selected) ?? doc.variants[0]
  const [option, setOption] = useState(0)
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [installTab, setInstallTab] = useState<"cli" | "manual">("cli")
  const [packed, setPacked] = useState(!!v.packageInfo)
  const [copiedPrompt, setCopiedPrompt] = useState(false)

  const sections = v.external
    ? ["Overview", "Technologies", "Source", "Related components"]
    : [
        "Installation",
        "Variants",
        "Overview",
        "Technologies",
        "Usage",
        "Props",
        "Use cases",
        "Features",
        "Accessibility",
        "Customization",
        "Related components",
        "FAQ",
      ]

  const familyIndex = index.findIndex((x) => x.id === doc.id)
  const next = index[familyIndex + 1]
  const previous = index[familyIndex - 1]
  const related = index.filter((x) => x.category === doc.category && x.block === doc.block && x.id !== doc.id).slice(0, 4)

  const usage =
    v.packageInfo?.usage ||
    v.usage?.replace(/variant=\{"[^"]*"\}/, "variant=" + JSON.stringify(v.options[option] ?? v.options[0])) ||
    `<${doc.name.replace(/[^A-Za-z0-9]/g, "")} />`

  const cliCommand = v.packageInfo
    ? `npm install velocity-ui-labs`
    : v.install || ""

  const technologies = [
    "React",
    "TypeScript",
    "Tailwind CSS",
    ...(v.dependencies.includes("framer-motion") || v.dependencies.includes("motion") ? ["Framer Motion"] : []),
    ...(v.dependencies.some((d) => d.includes("@radix-ui")) ? ["Radix UI"] : []),
    ...(v.dependencies.includes("lucide-react") ? ["Lucide Icons"] : []),
    ...(v.dependencies.includes("recharts") ? ["Recharts"] : []),
  ]

  const copyPrompt = () => {
    const promptText = `Add the Velocity UI ${doc.name} (${v.id}) ${doc.block ? "block" : "component"} using ${cliCommand || "the documented source files"} and render:\n${usage}`
    navigator.clipboard?.writeText(promptText)
    setCopiedPrompt(true)
    setTimeout(() => setCopiedPrompt(false), 1500)
  }

  const allProps = v.interfaces.flatMap((f) => f.exports.flatMap((e) => e.fields ?? []))

  return (
    <DocsShell active={doc.id} title={doc.category + " / " + doc.name} sections={sections}>
      <p className="docs-kicker">
        {doc.block ? "Block" : "Component"} · {doc.category}
      </p>
      <h1>{doc.name}</h1>
      <p className="docs-intro">
        {v.packageInfo?.purpose ??
          v.description ??
          (v.external
            ? "A reference to an externally hosted example."
            : `${doc.name} — an interactive, customizable ${doc.block ? "section block" : "UI component"} built with React and TypeScript.`)}
      </p>

      {!v.external && (
        <>
          <div className="docs-toolbar">
            <div className="docs-tabs" role="tablist" aria-label="Example view">
              <button type="button" role="tab" aria-selected={tab === "preview"} onClick={() => setTab("preview")}>
                Preview
              </button>
              <button type="button" role="tab" aria-selected={tab === "code"} onClick={() => setTab("code")}>
                Code
              </button>
            </div>
            <div className="docs-pill-row">
              <CopyButton value={cliCommand || usage} label={cliCommand ? "Copy install command" : "Copy usage"} />
              <button type="button" className="docs-action" onClick={copyPrompt}>
                {copiedPrompt ? "Prompt copied" : "Copy Prompt"}
              </button>
              {v.packageInfo && (
                <button type="button" className="docs-action" aria-pressed={packed} onClick={() => setPacked(!packed)}>
                  {packed ? "Catalog demo" : "Package export"}
                </button>
              )}
              <a className="docs-action" href={"/" + v.route}>
                Library detail →
              </a>
            </div>
          </div>

          {tab === "preview" ? (
            packed && v.packageInfo ? (
              <div className="docs-packed">
                <Suspense fallback={<p>Loading example…</p>}>
                  <PackedExample id={v.id} />
                </Suspense>
              </div>
            ) : (
              <iframe
                key={v.id + option}
                className="docs-preview"
                title={doc.name + " live example"}
                src={"/demo?item=" + encodeURIComponent(v.id) + "&choice=" + option}
                loading="lazy"
              />
            )
          ) : (
            <CodePanel code={usage} language="TSX" />
          )}
        </>
      )}

      {v.external ? (
        <>
          <section>
            <Heading>Overview</Heading>
            <p>This entry links to an external reference example. No local implementation or installable source is redistributed here.</p>
          </section>
          <section>
            <Heading>Technologies</Heading>
            <div className="docs-tech-pills">
              {technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </section>
          <section>
            <Heading>Source</Heading>
            {v.url && (
              <a href={v.url} target="_blank" rel="noreferrer">
                Visit original reference ↗
              </a>
            )}
          </section>
        </>
      ) : (
        <>
          <section>
            <Heading>Installation</Heading>
            <div className="docs-tabs" role="tablist" aria-label="Installation method" style={{ marginBottom: 12 }}>
              <button type="button" role="tab" aria-selected={installTab === "cli"} onClick={() => setInstallTab("cli")}>
                CLI
              </button>
              <button type="button" role="tab" aria-selected={installTab === "manual"} onClick={() => setInstallTab("manual")}>
                Manual
              </button>
            </div>
            {installTab === "cli" && cliCommand ? (
              <>
                <CodePanel code={cliCommand} language="Shell" />
                {v.packageInfo && (
                  <CodePanel code={'@import "tailwindcss";\n@import "velocity-ui-labs/styles.css";'} language="CSS" />
                )}
              </>
            ) : (
              <>
                <p>
                  Copy the source files below into your project and configure the <code>@/</code> path alias. See the{" "}
                  <a href="/docs/guide/installation">copy-paste setup guide</a>.
                </p>
                {v.install && <CodePanel code={v.install} language="Shell" />}
                <ul className="docs-files">
                  {v.files.map((f) => (
                    <li key={f.path}>
                      <a href={f.url} download={f.path.split("/").pop()}>
                        {f.path}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section>
            <Heading>Variants</Heading>
            {doc.variants.length > 1 && (
              <div className="docs-variants">
                {doc.variants.map((x) => (
                  <a key={x.id} href={"/docs/" + x.id} aria-current={x.id === v.id ? "page" : undefined}>
                    {x.label}
                  </a>
                ))}
              </div>
            )}
            {v.options.length > 0 ? (
              <label className="docs-option">
                Active variant{" "}
                <select value={option} onChange={(e) => setOption(+e.target.value)}>
                  {v.options.map((x, i) => (
                    <option key={x} value={i}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <p>Default variant with editable Tailwind utility classes and theme-aware styling.</p>
            )}
          </section>

          <section>
            <Heading>Overview</Heading>
            <p>
              {v.description || doc.name} The implementation starts at <code>{v.source}</code>
              {v.elements.length > 0 && (
                <>
                  {" "}
                  and renders <code>{v.elements.slice(0, 8).join(", ")}</code>
                </>
              )}
              .
            </p>
            {v.packageInfo?.guidance.map((g) => (
              <p key={g}>{g}</p>
            ))}
            {doc.block && <p>This block uses sample data; connect callbacks and state to your application backend.</p>}
          </section>

          <section>
            <Heading>Technologies</Heading>
            <div className="docs-tech-pills">
              {technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </section>

          <section>
            <Heading>Usage</Heading>
            <p>Render the {doc.block ? "block" : "component"} inside a Client Component (`&quot;use client&quot;`).</p>
            <CodePanel code={usage} language="TSX" />
          </section>

          <section>
            <Heading>Props</Heading>
            {allProps.length > 0 ? (
              <div className="docs-table">
                <table>
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Type</th>
                      <th>Required</th>
                      <th>Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProps.map((p, idx) => (
                      <tr key={p.name + idx}>
                        <td>
                          <code>{p.name}</code>
                        </td>
                        <td>
                          <code>{p.type}</code>
                        </td>
                        <td>{p.required === null ? "Optional" : p.required ? "Yes" : "No"}</td>
                        <td>
                          <code>{p.default || "—"}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>Accepts standard React HTML props and `className` for surface customization. Review the source viewer below for exact TypeScript types.</p>
            )}
          </section>

          <section>
            <Heading>Use cases</Heading>
            <ul className="docs-bullets">
              <li>Production {doc.category.toLowerCase()} workflows requiring accessible interactive controls</li>
              <li>Light and dark mode interfaces built with Tailwind CSS v4 tokens</li>
              <li>Composable Next.js and React applications via copy-paste or npm package</li>
            </ul>
          </section>

          <section>
            <Heading>Features</Heading>
            <ul className="docs-bullets">
              <li>Standalone TypeScript source with zero proprietary lock-in</li>
              <li>Responsive layout behavior across mobile, tablet, and desktop viewports</li>
              <li>Discoverable through Velocity MCP (`get_component`, `get_install_plan`)</li>
            </ul>
          </section>

          <section>
            <Heading>Accessibility</Heading>
            <ul className="docs-bullets">
              {v.attributes.some((a) => a.includes("aria-")) && (
                <li>Includes explicit ARIA attributes (`{v.attributes.find((a) => a.includes("aria-"))}`) — preserve them when customizing.</li>
              )}
              <li>Keyboard navigable controls with visible focus rings and semantic roles.</li>
              <li>Verify color contrast and screen-reader announcements inside your target page context.</li>
            </ul>
          </section>

          <section>
            <Heading>Customization</Heading>
            <p>
              Pass <code>className</code> for quick spacing or border adjustments, or edit the copied Tailwind classes directly in{" "}
              <code>{v.source}</code>.
            </p>
            <SourceViewer key={v.id} files={v.files} />
          </section>
        </>
      )}

      {related.length > 0 && (
        <section>
          <Heading>Related components</Heading>
          <div className="docs-related-grid">
            {related.map((x) => (
              <a key={x.id} className="docs-related-card" href={"/docs/" + x.id}>
                <strong>{x.name}</strong>
                <span>{x.category} · View documentation &amp; live preview</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {!v.external && (
        <section>
          <Heading>FAQ</Heading>
          <div className="docs-faq">
            <details>
              <summary>Is {doc.name} free to use in commercial projects?</summary>
              <p>Yes. Velocity UI original implementations are Apache-2.0 licensed and free for commercial and open-source projects.</p>
            </details>
            <details>
              <summary>Can I use {doc.name} with Next.js App Router?</summary>
              <p>Yes. All interactive examples include the `&quot;use client&quot;` directive so they work cleanly in Next.js App Router.</p>
            </details>
            <details>
              <summary>How do I install {doc.name} with Velocity MCP?</summary>
              <p>
                Ask your MCP-connected assistant to call <code>get_install_plan</code> with id <code>{v.id}</code>.
              </p>
            </details>
          </div>
        </section>
      )}

      <div className="docs-pager">
        {previous ? (
          <a href={"/docs/" + previous.id}>
            <small>Previous</small>
            <strong>← {previous.name}</strong>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a href={"/docs/" + next.id}>
            <small>Next</small>
            <strong>{next.name} →</strong>
          </a>
        ) : (
          <span />
        )}
      </div>
    </DocsShell>
  )
}
