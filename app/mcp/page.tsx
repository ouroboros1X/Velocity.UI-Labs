"use client"

import { useState, useMemo } from "react"
import { Terminal, Check, Copy, Play, Sparkles, Layers, Cpu, BookOpen } from "lucide-react"
import { Logo } from "../brand"
import { CodePanel, CopyButton } from "../code-panel"
import index from "@/content/docs/index.json"
import "../docs/docs.css"

type ClientId = "cursor" | "claude" | "vscode" | "windsurf" | "codex"
type ToolId =
  | "search_components"
  | "get_component"
  | "list_categories"
  | "get_install_plan"
  | "recommend_for_task"

const CLIENT_CONFIGS: Record<
  ClientId,
  { label: string; file: string; lang: string; code: string }
> = {
  cursor: {
    label: "Cursor",
    file: ".cursor/mcp.json",
    lang: "JSON",
    code: `{
  "mcpServers": {
    "velocity": {
      "command": "npx",
      "args": ["-y", "@velocity-ui-labs/mcp"]
    }
  }
}`,
  },
  claude: {
    label: "Claude Desktop",
    file: "claude_desktop_config.json",
    lang: "JSON",
    code: `{
  "mcpServers": {
    "velocity": {
      "command": "npx",
      "args": ["-y", "@velocity-ui-labs/mcp"]
    }
  }
}`,
  },
  vscode: {
    label: "VS Code",
    file: ".vscode/mcp.json",
    lang: "JSON",
    code: `{
  "servers": {
    "velocity": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@velocity-ui-labs/mcp"]
    }
  }
}`,
  },
  windsurf: {
    label: "Windsurf",
    file: "~/.codeium/windsurf/mcp_config.json",
    lang: "JSON",
    code: `{
  "mcpServers": {
    "velocity": {
      "command": "npx",
      "args": ["-y", "@velocity-ui-labs/mcp"]
    }
  }
}`,
  },
  codex: {
    label: "Codex CLI",
    file: "~/.codex/config.toml",
    lang: "TOML",
    code: `[mcp_servers.velocity]
command = "npx"
args = ["-y", "@velocity-ui-labs/mcp"]`,
  },
}

const TOOL_SPECS: {
  id: ToolId
  summary: string
  params: { name: string; type: string; required: string; desc: string }[]
  defaultArg: string
  argLabel: string
}[] = [
  {
    id: "search_components",
    summary: "Search across all components and blocks by keyword, kind, or category.",
    params: [
      { name: "query", type: "string", required: "No", desc: "Keyword matched against name, slug, category, and description." },
      { name: "kind", type: '"component" | "block"', required: "No", desc: "Filter results to components or blocks." },
      { name: "category", type: "string", required: "No", desc: "Restrict search to a specific category." },
      { name: "limit", type: "number", required: "No", desc: "Maximum items to return (default 20)." },
    ],
    defaultArg: "otp",
    argLabel: "query",
  },
  {
    id: "get_component",
    summary: "Retrieve full metadata, variants, dependencies, and install details by slug.",
    params: [
      { name: "id", type: "string", required: "Yes", desc: "Exact component or block slug (e.g. pin-input-otp-grid)." },
    ],
    defaultArg: "pin-input-otp-grid",
    argLabel: "id",
  },
  {
    id: "list_categories",
    summary: "Return all component and block categories with live item counts.",
    params: [
      { name: "kind", type: '"component" | "block"', required: "No", desc: "Optionally filter category counts by kind." },
    ],
    defaultArg: "all",
    argLabel: "kind",
  },
  {
    id: "get_install_plan",
    summary: "Resolve npm package imports, peer dependencies, and registry JSON commands.",
    params: [
      { name: "id", type: "string", required: "Yes", desc: "Target component or block slug." },
      { name: "packageManager", type: '"npm" | "pnpm" | "bun"', required: "No", desc: "Preferred CLI runner." },
    ],
    defaultArg: "billing-plan-switcher-block",
    argLabel: "id",
  },
  {
    id: "recommend_for_task",
    summary: "Match a natural-language UI requirement to the best Velocity components and blocks.",
    params: [
      { name: "task", type: "string", required: "Yes", desc: "Plain-English description of the UI or workflow needed." },
      { name: "limit", type: "number", required: "No", desc: "Number of recommendations to return (default 6)." },
    ],
    defaultArg: "pricing table with seat slider",
    argLabel: "task",
  },
]

const PROMPT_EXAMPLES = [
  "Use the velocity MCP server to find a 6-digit OTP input and show me its install plan.",
  "Call recommend_for_task on velocity MCP for a SaaS billing page with annual toggle and seat slider.",
  "Inspect pin-input-otp-grid and billing-plan-switcher-block via velocity MCP and wire them into my Next.js page.",
]

export default function McpDashboardPage() {
  const [client, setClient] = useState<ClientId>("cursor")
  const [tool, setTool] = useState<ToolId>("search_components")
  const [arg, setArg] = useState("otp")
  const [copiedCmd, setCopiedCmd] = useState(false)

  const stats = useMemo(() => {
    const components = index.filter((x) => !x.block).length
    const blocks = index.filter((x) => x.block).length
    const categories = new Set(index.map((x) => x.category)).size
    return { components, blocks, total: index.length, categories }
  }, [])

  const activeSpec = TOOL_SPECS.find((t) => t.id === tool)!

  const liveOutput = useMemo(() => {
    const q = arg.trim().toLowerCase()
    if (tool === "search_components") {
      const hits = index
        .filter((x) => !q || `${x.id} ${x.name} ${x.category}`.toLowerCase().includes(q))
        .slice(0, 5)
        .map((x) => ({ id: x.id, name: x.name, kind: x.block ? "block" : "component", category: x.category }))
      return JSON.stringify({ query: arg, count: hits.length, results: hits }, null, 2)
    }
    if (tool === "get_component") {
      const hit = index.find((x) => x.id.toLowerCase() === q) ?? index[0]
      return JSON.stringify(
        {
          id: hit.id,
          name: hit.name,
          kind: hit.block ? "block" : "component",
          category: hit.category,
          variants: hit.variants.map((v) => v.label),
          docsUrl: `/docs/${hit.id}`,
          registryJson: `/r/${hit.id}.json`,
        },
        null,
        2,
      )
    }
    if (tool === "list_categories") {
      const map = new Map<string, number>()
      for (const x of index) map.set(x.category, (map.get(x.category) ?? 0) + 1)
      const categories = Array.from(map.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([name, count]) => ({ name, count }))
      return JSON.stringify({ totalCategories: map.size, topCategories: categories }, null, 2)
    }
    if (tool === "get_install_plan") {
      const hit = index.find((x) => x.id.toLowerCase() === q) ?? index[0]
      return JSON.stringify(
        {
          id: hit.id,
          cli: `npx shadcn@latest add @velocity-ui/${hit.id}`,
          packageInstall: "npm install velocity-ui-labs",
          registryResource: `velocity://registry`,
        },
        null,
        2,
      )
    }
    const tokens = q.split(/\s+/).filter(Boolean)
    const scored = index
      .map((x) => {
        const hay = `${x.id} ${x.name} ${x.category}`.toLowerCase()
        const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0)
        return { x, score }
      })
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(({ x, score }) => ({ id: x.id, name: x.name, category: x.category, matchScore: score }))
    return JSON.stringify({ task: arg, recommendations: scored }, null, 2)
  }, [tool, arg])

  const copyCommand = () => {
    navigator.clipboard?.writeText("npx -y @velocity-ui-labs/mcp")
    setCopiedCmd(true)
    setTimeout(() => setCopiedCmd(false), 1600)
  }

  return (
    <div className="docs-app">
      <header className="docs-header">
        <Logo />
        <a href="/#components">Library</a>
        <a href="/#blocks">Blocks</a>
        <a href="/docs/guide/introduction">Documentation</a>
        <a href="/mcp" aria-current="page">
          MCP
        </a>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          <nav aria-label="MCP Sections">
            <h2>Velocity MCP</h2>
            <a href="#overview">Overview &amp; Live Status</a>
            <a href="#setup">Client Setup</a>
            <a href="#playground">Interactive Dashboard</a>
            <a href="#tools">Tool Reference</a>
            <a href="#prompts">Example Prompts</a>
            <a href="#verification">Resources &amp; Verification</a>
          </nav>
        </aside>

        <main className="docs-main">
          <div className="docs-reading" style={{ maxWidth: 880 }}>
            <div className="docs-breadcrumb">
              <a href="/#components">Velocity UI</a>
              <span>/</span>
              <span>MCP Dashboard</span>
            </div>

            <section id="overview" style={{ display: "grid", gap: 16, paddingBottom: 28, borderBottom: "1px solid var(--line)" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 600, color: "var(--accent)" }}>
                <Cpu size={14} /> MODEL CONTEXT PROTOCOL · @velocity-ui-labs/mcp
              </div>
              <h1 style={{ margin: 0, fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.03em" }}>
                Velocity MCP Dashboard
              </h1>
              <p style={{ margin: 0, color: "var(--sub)", fontSize: 15, lineHeight: 1.65 }}>
                Connect AI coding assistants directly to Velocity UI&apos;s canonical component and block registry over stdio. Search, inspect props, resolve dependencies, and generate install plans with zero drift.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                <button
                  type="button"
                  onClick={copyCommand}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 14px",
                    borderRadius: 12,
                    border: "1px solid var(--line)",
                    background: "var(--surface)",
                    color: "var(--ink)",
                    fontFamily: "var(--mono)",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  <Terminal size={14} />
                  <span>npx -y @velocity-ui-labs/mcp</span>
                  {copiedCmd ? <Check size={14} /> : <Copy size={14} />}
                </button>
                <a className="v-action" href="/docs/guide/velocity-mcp">
                  <BookOpen size={14} /> Guide Docs
                </a>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginTop: 6 }}>
                {[
                  { label: "Components Indexed", value: stats.components },
                  { label: "Blocks Indexed", value: stats.blocks },
                  { label: "Total Registry Items", value: stats.total },
                  { label: "Categories", value: stats.categories },
                  { label: "MCP Tools", value: "5 Active" },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      border: "1px solid var(--line)",
                      background: "var(--surface)",
                    }}
                  >
                    <div style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </section>

            <section id="setup" style={{ display: "grid", gap: 14, padding: "28px 0", borderBottom: "1px solid var(--line)" }}>
              <h2 style={{ margin: 0, fontSize: 22 }}>Client Setup</h2>
              <p style={{ margin: 0, fontSize: 14, color: "var(--sub)" }}>
                Select your AI editor or CLI below and paste the configuration into{" "}
                <code>{CLIENT_CONFIGS[client].file}</code>.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(Object.keys(CLIENT_CONFIGS) as ClientId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setClient(id)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: 10,
                      border: "1px solid var(--line)",
                      background: client === id ? "var(--ink)" : "var(--surface)",
                      color: client === id ? "var(--paper)" : "var(--ink)",
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {CLIENT_CONFIGS[id].label}
                  </button>
                ))}
              </div>
              <CodePanel code={CLIENT_CONFIGS[client].code} language={CLIENT_CONFIGS[client].lang} />
            </section>

            <section id="playground" style={{ display: "grid", gap: 14, padding: "28px 0", borderBottom: "1px solid var(--line)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <h2 style={{ margin: 0, fontSize: 22 }}>Interactive Tool Dashboard</h2>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Live canonical index query</span>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--sub)" }}>
                Test all 5 MCP tools against Velocity UI&apos;s live registry snapshot right in the browser.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {TOOL_SPECS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTool(t.id)
                      setArg(t.defaultArg)
                    }}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 9,
                      border: "1px solid var(--line)",
                      background: tool === t.id ? "var(--ink)" : "var(--surface)",
                      color: tool === t.id ? "var(--paper)" : "var(--ink)",
                      fontFamily: "var(--mono)",
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                  >
                    {t.id}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <label style={{ fontSize: 12, fontFamily: "var(--mono)", color: "var(--muted)" }}>
                  {activeSpec.argLabel}:
                </label>
                <input
                  value={arg}
                  onChange={(e) => setArg(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 220,
                    padding: "8px 12px",
                    borderRadius: 10,
                    border: "1px solid var(--line)",
                    background: "var(--surface)",
                    color: "var(--ink)",
                    fontSize: 13,
                    fontFamily: "var(--mono)",
                  }}
                />
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--accent)" }}>
                  <Play size={12} /> Live Response
                </span>
              </div>
              <CodePanel code={liveOutput} language="JSON" />
            </section>

            <section id="tools" style={{ display: "grid", gap: 18, padding: "28px 0", borderBottom: "1px solid var(--line)" }}>
              <h2 style={{ margin: 0, fontSize: 22 }}>Tool Reference</h2>
              {TOOL_SPECS.map((spec) => (
                <div
                  key={spec.id}
                  style={{
                    padding: 18,
                    borderRadius: 16,
                    border: "1px solid var(--line)",
                    background: "var(--surface)",
                    display: "grid",
                    gap: 10,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Layers size={15} />
                    <code style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 600 }}>{spec.id}</code>
                  </div>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--sub)" }}>{spec.summary}</p>
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, textAlign: "left" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--line)", color: "var(--muted)" }}>
                          <th style={{ padding: "8px 10px" }}>Parameter</th>
                          <th style={{ padding: "8px 10px" }}>Type</th>
                          <th style={{ padding: "8px 10px" }}>Required</th>
                          <th style={{ padding: "8px 10px" }}>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {spec.params.map((p) => (
                          <tr key={p.name} style={{ borderBottom: "1px solid var(--line)" }}>
                            <td style={{ padding: "8px 10px", fontFamily: "var(--mono)" }}>{p.name}</td>
                            <td style={{ padding: "8px 10px", fontFamily: "var(--mono)" }}>{p.type}</td>
                            <td style={{ padding: "8px 10px" }}>{p.required}</td>
                            <td style={{ padding: "8px 10px", color: "var(--sub)" }}>{p.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </section>

            <section id="prompts" style={{ display: "grid", gap: 12, padding: "28px 0", borderBottom: "1px solid var(--line)" }}>
              <h2 style={{ margin: 0, fontSize: 22 }}>Example Prompts</h2>
              {PROMPT_EXAMPLES.map((prompt) => (
                <div
                  key={prompt}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "12px 14px",
                    borderRadius: 12,
                    border: "1px solid var(--line)",
                    background: "var(--surface)",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                    <Sparkles size={14} /> {prompt}
                  </span>
                  <CopyButton value={prompt} label="Copy" />
                </div>
              ))}
            </section>

            <section id="verification" style={{ display: "grid", gap: 10, padding: "28px 0" }}>
              <h2 style={{ margin: 0, fontSize: 22 }}>Resources &amp; Verification</h2>
              <p style={{ margin: 0, fontSize: 14, color: "var(--sub)", lineHeight: 1.65 }}>
                The MCP server also exposes <code>velocity://registry</code> as an MCP resource containing the live snapshot of all {stats.total} entries. To verify locally in this workspace, run:
              </p>
              <CodePanel code={`npm run mcp:smoke`} language="Shell" />
            </section>
          </div>
        </main>

        <aside className="docs-toc">
          <nav aria-label="On this page">
            <h2>On this page</h2>
            <a href="#overview">Overview &amp; Live Status</a>
            <a href="#setup">Client Setup</a>
            <a href="#playground">Interactive Dashboard</a>
            <a href="#tools">Tool Reference</a>
            <a href="#prompts">Example Prompts</a>
            <a href="#verification">Resources &amp; Verification</a>
          </nav>
        </aside>
      </div>
    </div>
  )
}
