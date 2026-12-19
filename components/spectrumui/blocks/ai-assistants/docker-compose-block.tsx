"use client"

import * as React from "react"
import { Box, Check, Copy } from "lucide-react"

export type DockerComposeBlockVariant = "Stack" | "Yaml"

export interface DockerComposeBlockProps {
  variant?: DockerComposeBlockVariant
  className?: string
}

const SERVICES = [
  { name: "web", image: "node:24-alpine", port: "3000:3000", status: "healthy" },
  { name: "postgres", image: "postgres:16", port: "5432:5432", status: "healthy" },
  { name: "redis", image: "redis:7-alpine", port: "6379:6379", status: "healthy" },
]

const COMPOSE_YAML = `services:
  web:
    image: node:24-alpine
    ports: ["3000:3000"]
  postgres:
    image: postgres:16
    ports: ["5432:5432"]
  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]`

/** Multi-service Docker Compose inspector toggling between container health cards and copyable YAML manifest. */
export function DockerComposeBlock({ variant = "Stack", className }: DockerComposeBlockProps) {
  const [tab, setTab] = React.useState<"stack" | "yaml">(variant === "Yaml" ? "yaml" : "stack")
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    setTab(variant === "Yaml" ? "yaml" : "stack")
  }, [variant])

  const copyYaml = async () => {
    try {
      await navigator.clipboard.writeText(COMPOSE_YAML)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      setCopied(true)
    }
  }

  return (
    <section
      className={[
        "mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Box className="size-4 text-sky-500" />
          <span className="font-mono text-xs font-semibold">docker-compose.yml</span>
        </div>
        <div className="flex items-center gap-1.5">
          {(["stack", "yaml"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition ${
                tab === t
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900"
              }`}
            >
              {t}
            </button>
          ))}
          <button
            type="button"
            onClick={copyYaml}
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2 py-1 text-[11px] text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {tab === "yaml" ? (
        <pre className="overflow-x-auto bg-neutral-950 p-4 font-mono text-xs leading-relaxed text-sky-300">
          {COMPOSE_YAML}
        </pre>
      ) : (
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {SERVICES.map((svc) => (
            <div key={svc.name} className="flex items-center justify-between px-4 py-3 text-xs">
              <div>
                <p className="font-mono font-semibold text-neutral-900 dark:text-neutral-100">{svc.name}</p>
                <p className="text-[11px] text-neutral-500">{svc.image}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-[10px] text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                  {svc.port}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {svc.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
