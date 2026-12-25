"use client"

import * as React from "react"
import { KeyRound, Copy, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const CODES = ["482 917", "913 604", "274 851", "639 102"]

export interface Totp2faCodeTileProps {
  surface?: VelocityWidgetSurface
  issuer?: string
  className?: string
}

export function Totp2faCodeTile({ surface = "obsidian", issuer = "Velocity Cloud", className }: Totp2faCodeTileProps) {
  const [sec, setSec] = React.useState(24)
  const [codeIdx, setCodeIdx] = React.useState(0)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setSec((s) => {
        if (s <= 1) {
          setCodeIdx((c) => (c + 1) % CODES.length)
          return 30
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const code = CODES[codeIdx]
  const r = 13
  const c = 2 * Math.PI * r

  const copy = () => {
    navigator.clipboard?.writeText(code.replace(/\s+/g, "")).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
          <KeyRound className="h-3.5 w-3.5" />
          Authenticator
        </span>
        <div className="relative flex h-8 w-8 items-center justify-center">
          <svg viewBox="0 0 32 32" className="h-8 w-8 -rotate-90">
            <circle cx="16" cy="16" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
            <circle
              cx="16"
              cy="16"
              r={r}
              fill="none"
              stroke={sec <= 6 ? "#f43f5e" : "#10b981"}
              strokeWidth="3"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - sec / 30)}
              className="transition-all duration-500"
            />
          </svg>
          <span className="absolute font-mono text-[9px] font-bold">{sec}</span>
        </div>
      </div>

      <div className="my-auto text-center">
        <div className="text-[10px] text-zinc-500">{issuer}</div>
        <div className="mt-1 font-mono text-2xl font-bold tracking-widest">{code}</div>
      </div>

      <VelocityWidgetAction onClick={copy} className="w-full gap-1.5 py-1.5 text-[10px] font-semibold">
        {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
        {copied ? "Copied OTP" : "Copy 6-Digit Code"}
      </VelocityWidgetAction>
    </VelocityWidget>
  )
}
