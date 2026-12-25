"use client"

import * as React from "react"
import { Mail, TrendingUp } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const ISSUES = [
  { label: "#41", subs: 14800, open: 51.4, click: 7.9 },
  { label: "#42", subs: 15540, open: 52.1, click: 8.1 },
  { label: "#43", subs: 16210, open: 53.0, click: 8.3 },
  { label: "#44", subs: 16980, open: 52.8, click: 8.2 },
  { label: "#45", subs: 17690, open: 53.9, click: 8.5 },
  { label: "#46", subs: 18420, open: 54.2, click: 8.7 },
]

export interface NewsletterGrowthCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function NewsletterGrowthCard({
  surface = "obsidian",
  className,
}: NewsletterGrowthCardProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(ISSUES.length - 1)
  const active = ISSUES[selectedIdx]

  const minSubs = 14000
  const maxSubs = 19000
  const points = ISSUES.map((d, i) => {
    const x = (i / (ISSUES.length - 1)) * 180
    const y = 44 - ((d.subs - minSubs) / (maxSubs - minSubs)) * 36
    return { x, y }
  })
  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ")
  const areaPath = `${linePath} L180,48 L0,48 Z`

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-400">
            <Mail className="size-3.5 text-sky-400" />
            <span>Velocity Dispatch · Issue {active.label}</span>
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-white">
              {active.subs.toLocaleString()}
            </span>
            <span className="text-[11px] text-neutral-400">subscribers</span>
          </div>
        </div>
        <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10">
          <TrendingUp className="size-3" />
          +14.2%
        </VelocityWidgetBadge>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="flex gap-4 tabular-nums">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-neutral-400">
              Open Rate
            </div>
            <div className="text-sm font-semibold text-neutral-900 dark:text-white">
              {active.open}%
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-neutral-400">
              Click Rate
            </div>
            <div className="text-sm font-semibold text-neutral-900 dark:text-white">
              {active.click}%
            </div>
          </div>
        </div>

        <div className="w-[184px] shrink-0">
          <svg
            viewBox="0 0 180 48"
            className="w-full h-12 overflow-visible"
            aria-label="Newsletter subscriber sparkline"
          >
            <defs>
              <linearGradient id="vel-news-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#vel-news-grad)" />
            <path
              d={linePath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((pt, idx) => (
              <circle
                key={ISSUES[idx].label}
                cx={pt.x}
                cy={pt.y}
                r={idx === selectedIdx ? 4 : 2.5}
                fill={idx === selectedIdx ? "#38bdf8" : "#0ea5e9"}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => setSelectedIdx(idx)}
              />
            ))}
          </svg>
        </div>
      </div>
    </VelocityWidget>
  )
}
