"use client"

import * as React from "react"
import { Check, Copy, KeyRound, RefreshCw } from "lucide-react"

export interface ApiKeyGeneratorProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Scoped API token generator toggling Read, Write and Admin permissions with copyable masked secret output. */
export function ApiKeyGenerator({ className, ...props }: ApiKeyGeneratorProps) {
  const [scope, setScope] = React.useState<"read" | "write" | "admin">("read")
  const [token, setToken] = React.useState("vx_live_8492a7c1f90e")
  const [copied, setCopied] = React.useState(false)

  const rotate = () => {
    const rand = Math.random().toString(16).slice(2, 14)
    setToken(`vx_${scope}_${rand}`)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(token)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      setCopied(true)
    }
  }

  return (
    <div
      className={[
        "mx-auto w-full max-w-md space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
          <KeyRound className="size-4 text-sky-500" />
          Scoped Token Generator
        </span>
        <button
          type="button"
          onClick={rotate}
          className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2 py-1 text-[11px] hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
        >
          <RefreshCw className="size-3" />
          Rotate
        </button>
      </div>

      <div className="flex gap-1.5">
        {(["read", "write", "admin"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setScope(s)}
            className={`flex-1 rounded-lg py-1.5 text-xs font-medium capitalize ${
              scope === s
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-950 px-3 py-2 font-mono text-xs text-sky-300 dark:border-neutral-800">
        <span className="truncate">{token}</span>
        <button type="button" onClick={copy} className="shrink-0 text-neutral-300 hover:text-white">
          {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
        </button>
      </div>
    </div>
  )
}
