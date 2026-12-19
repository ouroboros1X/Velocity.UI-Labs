"use client"

import * as React from "react"
import { Check, Copy, Terminal } from "lucide-react"

export interface CopyCommandOption {
  id: string
  label: string
  command: string
}

export interface CopyButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  commands?: CopyCommandOption[]
  value?: string
}

const DEFAULT_COMMANDS: CopyCommandOption[] = [
  { id: "npm", label: "npm", command: "npx shadcn@latest add @spectrumui/globe-3d" },
  { id: "pnpm", label: "pnpm", command: "pnpm dlx shadcn@latest add @spectrumui/globe-3d" },
  { id: "bun", label: "bun", command: "bunx --bun shadcn@latest add @spectrumui/globe-3d" },
]

/** Multi-package-manager CLI copy bar and reusable clipboard feedback trigger. */
export function CopyButton({
  commands = DEFAULT_COMMANDS,
  value,
  className,
  ...props
}: CopyButtonProps) {
  const [manager, setManager] = React.useState(commands[0]?.id ?? "npm")
  const [copied, setCopied] = React.useState(false)
  const activeText = value ?? (commands.find((c) => c.id === manager)?.command ?? "")

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(activeText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard blocked in restricted sandboxes
    }
  }

  return (
    <div
      className={[
        "w-full max-w-lg overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 text-neutral-100 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {!value ? (
        <div className="flex items-center justify-between border-b border-neutral-800 px-3 py-1.5">
          <div className="flex items-center gap-1">
            <Terminal className="mr-1 size-3.5 text-neutral-400" />
            {commands.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setManager(c.id)}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition ${
                  manager === c.id ? "bg-neutral-800 text-white" : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <span className="text-[10px] text-neutral-500">CLI</span>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
        <code className="truncate font-mono text-xs text-sky-300">{activeText}</code>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy command"
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-neutral-700 px-2 py-1 text-[11px] text-neutral-200 hover:bg-neutral-800"
        >
          {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  )
}
