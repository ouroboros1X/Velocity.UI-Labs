"use client"

import * as React from "react"
import { RefreshCw } from "lucide-react"

export default function WebhookSigningConfigBlock({ variant = "Default" }: { variant?: string }) {
  const [secret, setSecret] = React.useState("whsec_vel_991a04bc22")

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Webhook Signing Secret</h2>
      <p className="text-xs text-zinc-500">Verify incoming HMAC-SHA256 webhook signatures in your backend.</p>
      <div className="flex items-center gap-2">
        <code className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs">{secret}</code>
        <button
          type="button"
          onClick={() => setSecret(`whsec_vel_${Math.random().toString(36).slice(2, 12)}`)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Rotate
        </button>
      </div>
    </section>
  )
}
