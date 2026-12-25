"use client"

import * as React from "react"

export default function MinimalBrandFooterBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <footer data-variant={variant} className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-5 text-xs text-zinc-500">
      <span className="font-semibold text-zinc-950 dark:text-zinc-50">Velocity UI</span>
      <span>© 2026 Velocity UI. Designed and developed by Vinayak Dhemare.</span>
      <div className="flex gap-4">
        <span>Docs</span>
        <span>Components</span>
        <span>MCP</span>
      </div>
    </footer>
  )
}
