"use client"

import * as React from "react"
import { Copy, Check, Flame } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, useCountdown, type VelocityWidgetSurface } from "../_core"

export interface FlashSaleCountdownProps {
  surface?: VelocityWidgetSurface
  code?: string
  discount?: string
  className?: string
}

export function FlashSaleCountdown({
  surface = "obsidian",
  code = "VEL40",
  discount = "40% OFF",
  className,
}: FlashSaleCountdownProps) {
  const timer = useCountdown(4 * 3600 + 18 * 60 + 52)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    timer.start()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const hrs = Math.floor(timer.remaining / 3600)
  const mins = Math.floor((timer.remaining % 3600) / 60)
  const secs = timer.remaining % 60

  const copyCode = () => {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Flame className="h-3.5 w-3.5 text-rose-500" />
          Flash Drop
        </span>
        <VelocityWidgetBadge className="border-rose-500/30 bg-rose-500/15 text-rose-500 font-mono font-bold">
          {discount}
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto flex items-center justify-between gap-4">
        <div className="font-mono text-3xl font-bold tracking-tight">
          {String(hrs).padStart(2, "0")} : {String(mins).padStart(2, "0")} : {String(secs).padStart(2, "0")}
        </div>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 font-mono text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied!" : code}
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-zinc-500">
          <span>Stock claimed</span>
          <span className="font-mono font-semibold text-amber-500">82% claimed</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-amber-500 to-rose-500" />
        </div>
      </div>
    </VelocityWidget>
  )
}
