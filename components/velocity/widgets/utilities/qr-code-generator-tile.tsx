"use client"

import * as React from "react"
import { QrCode, Copy, Check } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

function buildQrMatrix(seedText: string): boolean[] {
  let hash = 2166136261
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  const size = 9
  const cells: boolean[] = []
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const topLeft = r < 3 && c < 3
      const topRight = r < 3 && c >= size - 3
      const bottomLeft = r >= size - 3 && c < 3
      if (topLeft || topRight || bottomLeft) {
        const lr = topLeft || topRight ? r : r - (size - 3)
        const lc = topLeft || bottomLeft ? c : c - (size - 3)
        cells.push(lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1))
      } else {
        const bit = ((hash >>> ((r * size + c) % 24)) ^ (r * 7 + c * 13)) & 1
        cells.push(bit === 1)
      }
    }
  }
  return cells
}

export interface QrCodeGeneratorTileProps {
  surface?: VelocityWidgetSurface
  className?: string
  defaultUrl?: string
}

export function QrCodeGeneratorTile({
  surface = "obsidian",
  className,
  defaultUrl = "velocityui.dev",
}: QrCodeGeneratorTileProps) {
  const [url, setUrl] = React.useState(defaultUrl)
  const [copied, setCopied] = React.useState(false)
  const matrix = React.useMemo(() => buildQrMatrix(url || "velocity"), [url])

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <QrCode className="size-3.5 text-neutral-300" />
          <span className="text-[11px] font-medium text-neutral-400">
            Quick QR
          </span>
        </div>
        <VelocityWidgetAction
          aria-label="Copy QR target URL"
          className="size-6"
          onClick={handleCopy}
        >
          {copied ? (
            <Check className="size-3 text-emerald-400" />
          ) : (
            <Copy className="size-3" />
          )}
        </VelocityWidgetAction>
      </div>

      <div className="my-auto flex justify-center">
        <div className="rounded-xl bg-white p-2 shadow-xs">
          <div className="grid grid-cols-9 gap-[1.5px] size-[72px]">
            {matrix.map((on, idx) => (
              <span
                key={idx}
                className={cn(
                  "rounded-[1px]",
                  on ? "bg-neutral-950" : "bg-transparent"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        aria-label="QR target URL"
        className="w-full rounded-lg border border-black/[0.08] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] px-2 py-1 text-[10px] font-mono text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-sky-500/50"
      />
    </VelocityWidget>
  )
}
