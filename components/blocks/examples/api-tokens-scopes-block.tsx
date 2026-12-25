"use client"

import * as React from "react"
import { KeyRound } from "lucide-react"

const SCOPES = ["registry:read", "registry:write", "mcp:connect", "billing:read"]

export default function ApiTokensScopesBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState<string[]>(["registry:read", "mcp:connect"])
  const [tokens, setTokens] = React.useState([
    { id: "tok_1", name: "CI Build Runner", scopes: ["registry:read"], expires: "30d" },
    { id: "tok_2", name: "Local Agent MCP", scopes: ["registry:read", "mcp:connect"], expires: "90d" },
  ])

  const toggleScope = (s: string) =>
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-5"
    >
      <div>
        <h2 className="text-base font-semibold">API Access Tokens</h2>
        <p className="text-xs text-zinc-500">Create scoped personal tokens for CLI and Velocity MCP automation.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {SCOPES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => toggleScope(s)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs transition ${
              selected.includes(s)
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"
            }`}
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            setTokens((t) => [
              { id: `tok_${Date.now()}`, name: `Token #${t.length + 1}`, scopes: selected.length ? selected : ["registry:read"], expires: "30d" },
              ...t,
            ])
          }
          className="ml-auto rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          Generate Token
        </button>
      </div>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {tokens.map((t) => (
          <div key={t.id} className="flex items-center justify-between py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-4 w-4 text-zinc-400" />
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="font-mono text-[11px] text-zinc-500">{t.scopes.join(", ")} · expires in {t.expires}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTokens((prev) => prev.filter((x) => x.id !== t.id))}
              className="rounded-lg border border-rose-500/30 px-2.5 py-1 text-[11px] text-rose-500 hover:bg-rose-500/10"
            >
              Revoke
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
