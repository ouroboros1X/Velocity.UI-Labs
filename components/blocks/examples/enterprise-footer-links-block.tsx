"use client"

import * as React from "react"

export default function EnterpriseFooterLinksBlock({ variant = "Default" }: { variant?: string }) {
  const [email, setEmail] = React.useState("")
  const [subscribed, setSubscribed] = React.useState(false)

  return (
    <footer
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="md:col-span-2 space-y-3">
          <div className="text-sm font-bold">Velocity UI</div>
          <p className="text-xs text-zinc-500 max-w-xs">
            Original React components, production blocks, and Velocity MCP tooling for modern teams.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setSubscribed(true)
            }}
            className="flex gap-2 max-w-sm"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-900"
            >
              {subscribed ? "Joined" : "Subscribe"}
            </button>
          </form>
        </div>
        <div className="space-y-2 text-xs">
          <div className="font-semibold">Product</div>
          <ul className="space-y-1.5 text-zinc-500">
            <li><a href="#components">Components</a></li>
            <li><a href="#blocks">Blocks</a></li>
            <li><a href="/velocity-1/visualizer">Velocity-1</a></li>
          </ul>
        </div>
        <div className="space-y-2 text-xs">
          <div className="font-semibold">Developers</div>
          <ul className="space-y-1.5 text-zinc-500">
            <li><a href="/docs/guide/introduction">Documentation</a></li>
            <li><a href="/docs/guide/velocity-mcp">MCP Server</a></li>
            <li><a href="/docs/guide/theming">Theming</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4 text-[11px] text-zinc-500">
        <span>© 2026 Velocity UI. Apache-2.0 License.</span>
        <span className="inline-flex items-center gap-1.5 text-emerald-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> All systems operational
        </span>
      </div>
    </footer>
  )
}
