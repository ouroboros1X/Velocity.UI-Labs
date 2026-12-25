"use client"

import * as React from "react"
import { Check, Copy, Terminal } from "lucide-react"

export default function DeveloperDocsFooterBlock({ variant = "Default" }: { variant?: string }) {
  const [copied, setCopied] = React.useState(false)
  const cmd = "npx velocity-ui@latest init"

  return (
    <footer
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold">Velocity UI</div>
          <p className="text-xs text-zinc-500">Production-grade React components, 3D shaders, and MCP tooling.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(cmd)
            setCopied(true)
            setTimeout(() => setCopied(false), 1200)
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 font-mono text-xs"
        >
          <Terminal className="h-3.5 w-3.5 text-emerald-500" />
          {cmd}
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 text-zinc-400" />}
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-4 text-[11px] text-zinc-500">
        <span>© 2026 Velocity UI. Designed and developed by Vinayak Dhemare.</span>
        <div className="flex gap-4">
          <span>Components</span>
          <span>Blocks</span>
          <span>Documentation</span>
          <span>Velocity MCP</span>
        </div>
      </div>
    </footer>
  )
}
