"use client"
import * as React from "react"

export default function NewsletterCompactFooterBlock({ variant = "Default" }: { variant?: string }) {
  const [done, setDone] = React.useState(false)
  return (
    <footer data-variant={variant} className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-xs text-zinc-950 dark:text-zinc-50">
      <span>© 2026 Velocity UI. Designed and developed by Vinayak Dhemare.</span>
      <div className="flex gap-2">
        <input placeholder="you@velocityui.dev" aria-label="Email" className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-1.5 outline-none" />
        <button type="button" onClick={() => setDone(true)} className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3.5 py-1.5 font-semibold text-white dark:text-zinc-900">
          {done ? "Subscribed" : "Subscribe"}
        </button>
      </div>
    </footer>
  )
}
