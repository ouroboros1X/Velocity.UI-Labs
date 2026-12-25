"use client"

import * as React from "react"
import { FileCode2, Eye, PenLine } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const DEFAULT_MD = `# Velocity v2.6
- **Tabular** metrics ready
- \`npx velocity-ui add\` CLI
- [x] Zero runtime bloat`

export interface MarkdownLivePreviewProps {
  surface?: VelocityWidgetSurface
  className?: string
  initialMarkdown?: string
}

export function MarkdownLivePreview({
  surface = "obsidian",
  className,
  initialMarkdown = DEFAULT_MD,
}: MarkdownLivePreviewProps) {
  const [mode, setMode] = React.useState<"write" | "preview">("preview")
  const [text, setText] = React.useState(initialMarkdown)

  const renderLine = (line: string, idx: number) => {
    if (line.startsWith("# ")) {
      return (
        <div
          key={idx}
          className="text-sm font-semibold text-neutral-900 dark:text-white"
        >
          {line.slice(2)}
        </div>
      )
    }
    if (line.startsWith("- [x] ")) {
      return (
        <div key={idx} className="flex items-center gap-1.5 text-xs text-emerald-400">
          <span className="inline-block size-3 rounded-xs bg-emerald-500/20 border border-emerald-500/50 text-center leading-[10px] text-[9px]">
            ✓
          </span>
          <span className="text-neutral-700 dark:text-neutral-200">{line.slice(6)}</span>
        </div>
      )
    }
    if (line.startsWith("- ")) {
      const content = line.slice(2)
      const boldMatch = content.match(/\*\*(.+?)\*\*(.*)/)
      if (boldMatch) {
        return (
          <div key={idx} className="text-xs text-neutral-600 dark:text-neutral-300">
            • <strong className="text-neutral-900 dark:text-white">{boldMatch[1]}</strong>
            {boldMatch[2]}
          </div>
        )
      }
      const codeMatch = content.match(/`(.+?)`(.*)/)
      if (codeMatch) {
        return (
          <div key={idx} className="text-xs text-neutral-600 dark:text-neutral-300">
            •{" "}
            <code className="rounded bg-black/[0.06] dark:bg-white/10 px-1 py-0.5 font-mono text-[10px] text-sky-400">
              {codeMatch[1]}
            </code>
            {codeMatch[2]}
          </div>
        )
      }
      return (
        <div key={idx} className="text-xs text-neutral-600 dark:text-neutral-300">
          • {content}
        </div>
      )
    }
    return (
      <p key={idx} className="text-xs text-neutral-500 dark:text-neutral-400">
        {line}
      </p>
    )
  }

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <FileCode2 className="size-3.5 text-sky-400" />
          <span>release-notes.mdx</span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setMode("write")}
            className={cn(
              "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-medium transition-colors",
              mode === "write"
                ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                : "text-neutral-500 dark:text-neutral-400"
            )}
          >
            <PenLine className="size-2.5" />
            Write
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={cn(
              "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-medium transition-colors",
              mode === "preview"
                ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                : "text-neutral-500 dark:text-neutral-400"
            )}
          >
            <Eye className="size-2.5" />
            Preview
          </button>
        </div>
      </div>

      {mode === "write" ? (
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Markdown editor"
          className="mt-2 h-[112px] w-full resize-none rounded-xl border border-black/[0.08] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-2.5 font-mono text-[11px] leading-relaxed text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-1 focus:ring-sky-500/50"
        />
      ) : (
        <div className="mt-2 h-[112px] overflow-y-auto rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02] p-2.5 space-y-1.5">
          {text.split("\n").map(renderLine)}
        </div>
      )}
    </VelocityWidget>
  )
}
