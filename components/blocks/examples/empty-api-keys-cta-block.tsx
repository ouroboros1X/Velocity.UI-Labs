"use client"

import * as React from "react"
import { KeyRound } from "lucide-react"

export default function EmptyApiKeysCtaBlock({ variant = "Default" }: { variant?: string }) {
  const [keyId, setKeyId] = React.useState<string | null>(null)

  return (
    <section data-variant={variant} className="mx-auto flex w-full max-w-lg flex-col items-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-8 text-center text-zinc-950 dark:text-zinc-50">
      <KeyRound className="h-7 w-7 text-zinc-400 mb-3" />
      <h2 className="text-base font-semibold">No API keys yet</h2>
      <p className="mt-1 text-xs text-zinc-500">Create a scoped token to authenticate CLI and MCP requests.</p>
      <button type="button" onClick={() => setKeyId("vel_key_live_8291")} className="mt-4 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900">
        {keyId ? `Created: ${keyId}` : "Create API Key"}
      </button>
    </section>
  )
}
