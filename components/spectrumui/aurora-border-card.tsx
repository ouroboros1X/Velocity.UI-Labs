"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"

export interface AuroraBorderCardProps {
  title?: string
  description?: string
  className?: string
}

export function AuroraBorderCard({
  title = "Aurora Edge Runtime",
  description = "Deploy interactive React modules globally with zero cold starts.",
  className = "",
}: AuroraBorderCardProps) {
  return (
    <div className={`relative w-full max-w-xs rounded-2xl p-[1.5px] bg-gradient-to-br from-emerald-400 via-cyan-500 to-indigo-500 shadow-lg ${className}`}>
      <div className="rounded-[15px] bg-white dark:bg-zinc-950 p-5 h-full">
        <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500 mb-3">
          <Sparkles className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
      </div>
    </div>
  )
}
