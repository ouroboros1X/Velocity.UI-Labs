"use client"
import * as React from "react"

export default function GitBranchProtectionBlock({ variant = "Default" }: { variant?: string }) {
  const [requirePr, setRequirePr] = React.useState(true)
  const [requireChecks, setRequireChecks] = React.useState(true)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Branch Protection (`main`)</h2>
      <button type="button" onClick={() => setRequirePr((v) => !v)} className="flex w-full justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs">
        <span>Require pull request reviews</span><span className="font-semibold">{requirePr ? "On" : "Off"}</span>
      </button>
      <button type="button" onClick={() => setRequireChecks((v) => !v)} className="flex w-full justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs">
        <span>Require passing typecheck & build</span><span className="font-semibold">{requireChecks ? "On" : "Off"}</span>
      </button>
    </section>
  )
}
