"use client"

import * as React from "react"
import { Check, Copy, Eye, EyeOff } from "lucide-react"

const VARS = [
  { key: "VELOCITY_API_KEY", value: "vel_live_98f2a1d4c901", env: "Production" },
  { key: "DATABASE_URL", value: "postgres://velocity:secret@db.velocityui.dev:5432/app", env: "Production" },
  { key: "MCP_SIGNING_SECRET", value: "whsec_7719aa4402ef91", env: "Staging" },
]

export default function EnvSecretsManagerBlock({ variant = "Default" }: { variant?: string }) {
  const [env, setEnv] = React.useState<"All" | "Production" | "Staging">("All")
  const [revealed, setRevealed] = React.useState<Record<string, boolean>>({})
  const [copied, setCopied] = React.useState<string | null>(null)

  const visible = VARS.filter((v) => env === "All" || v.env === env)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-base font-semibold">Environment Secrets</h2>
          <p className="text-xs text-zinc-500">Encrypted runtime variables scoped per deployment environment.</p>
        </div>
        <div className="flex gap-1">
          {(["All", "Production", "Staging"] as const).map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setEnv(e)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                env === e ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {visible.map((v) => {
          const isShown = !!revealed[v.key]
          return (
            <div key={v.key} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
              <div>
                <div className="font-mono font-semibold">{v.key}</div>
                <div className="font-mono text-[11px] text-zinc-500">
                  {isShown ? v.value : "••••••••••••••••••••"}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-500">
                  {v.env}
                </span>
                <button
                  type="button"
                  aria-label={isShown ? `Hide ${v.key}` : `Reveal ${v.key}`}
                  onClick={() => setRevealed((r) => ({ ...r, [v.key]: !r[v.key] }))}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  {isShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  aria-label={`Copy ${v.key}`}
                  onClick={() => {
                    navigator.clipboard?.writeText(v.value)
                    setCopied(v.key)
                    setTimeout(() => setCopied(null), 1200)
                  }}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  {copied === v.key ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
