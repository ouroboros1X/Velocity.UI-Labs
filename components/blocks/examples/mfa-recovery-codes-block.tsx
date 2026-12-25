"use client"
import * as React from "react"

const CODES = ["VEL-9182-AA", "VEL-4401-BC", "VEL-7729-DE", "VEL-1044-FG"]

export default function MfaRecoveryCodesBlock({ variant = "Default" }: { variant?: string }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-md rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <h2 className="text-base font-semibold">MFA Recovery Codes</h2>
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        {CODES.map((c) => (
          <div key={c} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-center">{c}</div>
        ))}
      </div>
      <button type="button" onClick={() => setCopied(true)} className="w-full rounded-xl bg-zinc-900 dark:bg-zinc-100 py-2 text-xs font-semibold text-white dark:text-zinc-900">
        {copied ? "Recovery Codes Copied" : "Copy All Codes"}
      </button>
    </section>
  )
}
