"use client"

import * as React from "react"
import { ShieldCheck } from "lucide-react"

export interface WatermarkStampCardProps {
  defaultText?: string
  defaultAngle?: number
  defaultOpacity?: number
}

export function WatermarkStampCard({
  defaultText = "VELOCITY CONFIDENTIAL",
  defaultAngle = -24,
  defaultOpacity = 0.14,
}: WatermarkStampCardProps) {
  const [text, setText] = React.useState(defaultText)
  const [angle, setAngle] = React.useState(defaultAngle)
  const [opacity, setOpacity] = React.useState(defaultOpacity)

  const svgDataUri = React.useMemo(() => {
    const safe = text.replace(/[<>&"']/g, "")
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="140"><text x="110" y="75" fill="currentColor" font-family="ui-sans-serif,system-ui" font-size="12" font-weight="700" letter-spacing="2" text-anchor="middle" transform="rotate(${angle} 110 75)">${safe}</text></svg>`
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`
  }, [text, angle])

  return (
    <div className="w-full max-w-md space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-zinc-900 dark:text-zinc-100"
          style={{ backgroundImage: svgDataUri, opacity }}
        />
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            SOC2 Audit Artifact #4092
          </div>
          <p className="text-sm font-semibold">Q4 Infrastructure Security Attestation</p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            All production clusters enforce TLS 1.3, hardware-backed key rotation, and zero-trust service meshes.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Watermark text"
          className="col-span-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-2.5 py-1.5 text-xs outline-none"
        />
        <label className="col-span-2 flex items-center gap-2 text-[11px] text-zinc-500">
          Angle {angle}°
          <input
            type="range"
            min={-45}
            max={45}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-zinc-900 dark:accent-zinc-100"
          />
        </label>
        <label className="flex items-center gap-1.5 text-[11px] text-zinc-500">
          {Math.round(opacity * 100)}%
          <input
            type="range"
            min={0.05}
            max={0.4}
            step={0.01}
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-full accent-zinc-900 dark:accent-zinc-100"
          />
        </label>
      </div>
    </div>
  )
}
