"use client"

import * as React from "react"

export default function CommunityLinksFooterBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <footer data-variant={variant} className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-xs text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <div className="font-bold text-sm">Velocity UI</div>
          <p className="mt-1 text-zinc-500">Open-architecture React components and blocks.</p>
        </div>
        <div className="space-y-1 text-zinc-500">
          <div className="font-semibold text-zinc-950 dark:text-zinc-50">Resources</div>
          <div>Components</div>
          <div>Blocks</div>
          <div>3D & WebGL</div>
        </div>
        <div className="space-y-1 text-zinc-500">
          <div className="font-semibold text-zinc-950 dark:text-zinc-50">Community</div>
          <div>GitHub</div>
          <div>Documentation</div>
          <div>Velocity MCP</div>
        </div>
      </div>
      <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3 text-[11px] text-zinc-500">
        © 2026 Velocity UI. Designed and developed by Vinayak Dhemare.
      </div>
    </footer>
  )
}
