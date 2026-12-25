"use client"

import * as React from "react"
import { Copy, Check, BedDouble } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface HotelCheckinCardProps {
  surface?: VelocityWidgetSurface
  hotelName?: string
  bookingCode?: string
  className?: string
}

export function HotelCheckinCard({
  surface = "obsidian",
  hotelName = "Velocity Grand Shibuya",
  bookingCode = "VEL-9482-JP",
  className,
}: HotelCheckinCardProps) {
  const [copied, setCopied] = React.useState(false)

  const copyCode = () => {
    navigator.clipboard?.writeText(bookingCode).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <BedDouble className="h-4 w-4 text-sky-400 shrink-0" />
          <span className="truncate text-xs font-bold">{hotelName}</span>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
          Room Ready
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto grid grid-cols-2 gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] p-3">
        <div>
          <div className="text-[10px] text-zinc-500">Check-in</div>
          <div className="font-mono text-sm font-bold">Jan 14 · 3:00 PM</div>
        </div>
        <div>
          <div className="text-[10px] text-zinc-500">Check-out</div>
          <div className="font-mono text-sm font-bold">Jan 19 · 11:00 AM</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px]">
        <span className="font-mono text-zinc-500">
          Confirmation: <strong className="text-zinc-900 dark:text-zinc-100">{bookingCode}</strong>
        </span>
        <VelocityWidgetAction onClick={copyCode} className="h-6 gap-1 px-2.5 text-[10px] font-medium">
          {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
