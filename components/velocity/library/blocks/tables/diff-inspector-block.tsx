"use client"

import * as React from "react"

export type DiffInspectorBlockVariant = "Unified" | "Compact"

export interface DiffInspectorBlockProps {
  variant?: DiffInspectorBlockVariant
  className?: string
}

const LINES = [
  { num: 14, kind: "ctx", text: 'import { Globe3D } from "@/components/velocity/library/globe-3d"' },
  { num: 15, kind: "del", text: '<Globe3D size={240} speed={0.2} />' },
  { num: 16, kind: "add", text: '<Globe3D size={300} speed={0.45} dotColor="#38bdf8" />' },
  { num: 17, kind: "ctx", text: "export default Hero" },
] as const

/** Unified code diff viewer displaying added/removed lines with line numbers and hunk stats. */
export function DiffInspectorBlock({ variant = "Unified", className }: DiffInspectorBlockProps) {
  const [onlyChanges, setOnlyChanges] = React.useState(variant === "Compact")

  const shown = onlyChanges ? LINES.filter((l) => l.kind !== "ctx") : LINES

  return (
    <section
      className={[
        "mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 text-neutral-100 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-2 text-xs">
        <span className="font-mono text-neutral-300">app/hero.tsx</span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-emerald-400">+1</span>
          <span className="font-mono text-[11px] text-rose-400">-1</span>
          <button
            type="button"
            onClick={() => setOnlyChanges((o) => !o)}
            className="rounded border border-neutral-700 px-2 py-0.5 text-[10px] text-neutral-300 hover:bg-neutral-800"
          >
            {onlyChanges ? "Show context" : "Changes only"}
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto py-2 font-mono text-xs leading-relaxed">
        {shown.map((l) => (
          <div
            key={l.num}
            className={`flex px-4 py-0.5 ${
              l.kind === "add"
                ? "bg-emerald-500/15 text-emerald-200"
                : l.kind === "del"
                  ? "bg-rose-500/15 text-rose-200"
                  : "text-neutral-400"
            }`}
          >
            <span className="mr-3 w-5 select-none text-right text-neutral-600">{l.num}</span>
            <span className="mr-2 select-none">{l.kind === "add" ? "+" : l.kind === "del" ? "-" : " "}</span>
            <span>{l.text}</span>
          </div>
        ))}
      </pre>
    </section>
  )
}
