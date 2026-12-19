"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"

export interface ShinySweepButtonProps {
  label?: string
  onClick?: () => void
  className?: string
}

export function ShinySweepButton({
  label = "Upgrade to Pro",
  onClick,
  className = "",
}: ShinySweepButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-transform active:scale-95 ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
      <span>{label}</span>
    </button>
  )
}
