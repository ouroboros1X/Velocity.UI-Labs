"use client"

import * as React from "react"

export default function ChangelogStatusFooterBlock({ variant = "Default" }: { variant?: string }) {
  const [email, setEmail] = React.useState("")
  const [subscribed, setSubscribed] = React.useState(false)

  return (
    <footer
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50"
    >
      <div className="grid gap-6 md:grid-cols-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold">
            Velocity UI
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All systems operational
            </span>
          </div>
          <p className="text-xs text-zinc-500 max-w-sm">
            Subscribe for release notes, new 3D primitives, and Velocity MCP updates.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setSubscribed(true)
            }}
            className="flex max-w-sm gap-2 pt-1"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@velocityui.dev"
              aria-label="Newsletter email"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-1.5 text-xs outline-none"
            />
            <button type="submit" className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-900">
              {subscribed ? "Joined" : "Join"}
            </button>
          </form>
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="font-semibold">Library</div>
          <div className="text-zinc-500">Components</div>
          <div className="text-zinc-500">Blocks</div>
          <div className="text-zinc-500">3D & WebGL</div>
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="font-semibold">Ecosystem</div>
          <div className="text-zinc-500">Documentation</div>
          <div className="text-zinc-500">Velocity MCP</div>
          <div className="text-zinc-500">CLI Reference</div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-4 text-[11px] text-zinc-500">
        <span>© 2026 Velocity UI. Designed and developed by Vinayak Dhemare.</span>
        <span>v2.4.1</span>
      </div>
    </footer>
  )
}
