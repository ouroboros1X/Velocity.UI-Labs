"use client"

import * as React from "react"
import { Copy, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PRESETS = [
  { name: "Flat", cls: "shadow-none", css: "none" },
  { name: "Soft", cls: "shadow-md", css: "0 4px 12px rgba(0,0,0,0.18)" },
  { name: "Float", cls: "shadow-xl", css: "0 16px 32px rgba(0,0,0,0.35)" },
  { name: "Glow", cls: "shadow-[0_0_24px_rgba(16,185,129,0.45)]", css: "0 0 24px rgba(16,185,129,0.45)" },
] as const

export interface CssShadowLabProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CssShadowLab({ surface = "obsidian", className }: CssShadowLabProps) {
  const [idx, setIdx] = React.useState(3)
  const [copied, setCopied] = React.useState(false)
  const p = PRESETS[idx]

  const copyCls = () => {
    navigator.clipboard?.writeText(p.cls).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Shadow Lab</span>
        <VelocityWidgetAction aria-label="Copy Tailwind shadow class" onClick={copyCls} className="h-6 w-6">
          {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
        </VelocityWidgetAction>
      </div>

      <div className="my-auto flex items-center justify-center">
        <div
          className="flex h-16 w-28 items-center justify-center rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#141418] font-mono text-xs font-bold transition-shadow duration-300"
          style={{ boxShadow: p.css }}
        >
          {p.name}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1">
        {PRESETS.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-lg py-1 text-[9px] font-semibold transition",
              idx === i ? "bg-emerald-500 text-zinc-950" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
