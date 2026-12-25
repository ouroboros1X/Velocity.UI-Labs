"use client"

import * as React from "react"

export default function MultiRegionFooterBlock({ variant = "Default" }: { variant?: string }) {
  const [region, setRegion] = React.useState("Global (EN)")

  return (
    <footer data-variant={variant} className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-xs text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-bold text-sm">Velocity UI</span>
        <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region" className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs">
          <option>Global (EN)</option>
          <option>Europe (EU)</option>
          <option>Asia Pacific (AP)</option>
        </select>
      </div>
      <div className="flex flex-wrap justify-between border-t border-zinc-200 dark:border-zinc-800 pt-4 text-[11px] text-zinc-500">
        <span>© 2026 Velocity UI · {region}</span>
        <span>Privacy · Terms · Security</span>
      </div>
    </footer>
  )
}
