"use client"

import * as React from "react"
import { Copy, Check, RefreshCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

function buildPassword(len: number, upper: boolean, nums: boolean, syms: boolean, seed: number) {
  let chars = "abcdefghijkmnpqrstuvwxyz"
  if (upper) chars += "ABCDEFGHJKLMNPQRSTUVWXYZ"
  if (nums) chars += "23456789"
  if (syms) chars += "!@#$%^&*"
  let out = ""
  for (let i = 0; i < len; i++) {
    out += chars[(i * 17 + seed * 13 + i * i) % chars.length]
  }
  return out
}

export interface PasswordStrengthLabProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PasswordStrengthLab({ surface = "obsidian", className }: PasswordStrengthLabProps) {
  const [length, setLength] = React.useState(18)
  const [upper, setUpper] = React.useState(true)
  const [nums, setNums] = React.useState(true)
  const [syms, setSyms] = React.useState(true)
  const [seed, setSeed] = React.useState(7)
  const [copied, setCopied] = React.useState(false)

  const pwd = buildPassword(length, upper, nums, syms, seed)
  const score = Math.min(4, (length >= 16 ? 2 : 1) + (upper ? 1 : 0) + (syms || nums ? 1 : 0))

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold">Password Lab</span>
        <div className="flex gap-1 text-[9px]">
          {[
            { label: "A-Z", on: upper, toggle: () => setUpper((v) => !v) },
            { label: "0-9", on: nums, toggle: () => setNums((v) => !v) },
            { label: "!@#", on: syms, toggle: () => setSyms((v) => !v) },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={p.toggle}
              className={cn(
                "rounded-full px-2 py-0.5 font-mono font-bold transition",
                p.on ? "bg-emerald-500 text-zinc-950" : "border border-black/10 dark:border-white/10 text-zinc-500",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto flex items-center justify-between gap-2 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-2">
        <span className="truncate font-mono text-xs font-semibold">{pwd}</span>
        <div className="flex gap-1 shrink-0">
          <VelocityWidgetAction aria-label="Regenerate" onClick={() => setSeed((s) => s + 1)} className="h-7 w-7">
            <RefreshCw className="h-3 w-3" />
          </VelocityWidgetAction>
          <VelocityWidgetAction
            aria-label="Copy password"
            onClick={() => {
              navigator.clipboard?.writeText(pwd).catch(() => {})
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1200)
            }}
            className="h-7 w-7"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="range"
          min={12}
          max={32}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          aria-label="Password length"
          className="h-1 flex-1 cursor-pointer accent-emerald-500"
        />
        <span className="font-mono text-[10px] text-zinc-500">
          {length}ch · <strong className="text-emerald-500">{score >= 4 ? "Strong" : "Good"}</strong>
        </span>
      </div>
    </VelocityWidget>
  )
}
