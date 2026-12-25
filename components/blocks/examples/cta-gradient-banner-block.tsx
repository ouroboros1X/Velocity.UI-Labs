"use client"
import * as React from "react"
import { ArrowRight } from "lucide-react"

export default function CtaGradientBannerBlock({ variant = "Default" }: { variant?: string }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <section data-variant={variant} className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-transparent p-6 sm:p-8 text-zinc-950 dark:text-zinc-50">
      <div>
        <h2 className="text-xl font-bold">Start building with Velocity UI</h2>
        <p className="mt-1 text-xs text-zinc-500">Zero runtime lock-in. Copy clean TSX directly into your app.</p>
      </div>
      <button type="button" onClick={() => setCopied(true)} className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-900">
        {copied ? "CLI Copied" : "Get Started"} <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  )
}
