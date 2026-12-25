"use client"

import * as React from "react"
import { Calculator } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface MiniCalculatorTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function MiniCalculatorTile({
  surface = "obsidian",
  className,
}: MiniCalculatorTileProps) {
  const [display, setDisplay] = React.useState("0")
  const [stored, setStored] = React.useState<number | null>(null)
  const [op, setOp] = React.useState<"+" | "-" | "×" | "÷" | null>(null)
  const [fresh, setFresh] = React.useState(true)

  const pressDigit = (d: string) => {
    if (fresh) {
      setDisplay(d === "." ? "0." : d)
      setFresh(false)
    } else {
      if (d === "." && display.includes(".")) return
      setDisplay(display === "0" && d !== "." ? d : display + d)
    }
  }

  const compute = (a: number, b: number, operator: "+" | "-" | "×" | "÷") => {
    switch (operator) {
      case "+":
        return a + b
      case "-":
        return a - b
      case "×":
        return a * b
      case "÷":
        return b === 0 ? 0 : a / b
    }
  }

  const pressOp = (nextOp: "+" | "-" | "×" | "÷") => {
    const val = Number.parseFloat(display) || 0
    if (stored !== null && op && !fresh) {
      const res = compute(stored, val, op)
      const formatted = Number(res.toFixed(6)).toString()
      setDisplay(formatted)
      setStored(res)
    } else {
      setStored(val)
    }
    setOp(nextOp)
    setFresh(true)
  }

  const pressEq = () => {
    if (stored === null || !op) return
    const val = Number.parseFloat(display) || 0
    const res = compute(stored, val, op)
    setDisplay(Number(res.toFixed(6)).toString())
    setStored(null)
    setOp(null)
    setFresh(true)
  }

  const pressClear = () => {
    setDisplay("0")
    setStored(null)
    setOp(null)
    setFresh(true)
  }

  const keys = [
    ["7", "8", "9", "÷"],
    ["4", "5", "6", "×"],
    ["1", "2", "3", "-"],
    ["C", "0", "=", "+"],
  ] as const

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2 px-0.5">
        <Calculator className="size-3 text-sky-400 shrink-0" />
        <div
          className="text-right text-lg font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-white truncate"
          aria-live="polite"
        >
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 mt-1.5">
        {keys.flat().map((k) => {
          const isOp = k === "+" || k === "-" || k === "×" || k === "÷"
          const isEq = k === "="
          const isClear = k === "C"
          return (
            <button
              key={k}
              type="button"
              onClick={() => {
                if (isClear) pressClear()
                else if (isEq) pressEq()
                else if (isOp) pressOp(k)
                else pressDigit(k)
              }}
              className={cn(
                "h-7 rounded-lg text-[11px] font-semibold tabular-nums transition-colors",
                isEq
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : isOp
                    ? "bg-sky-500/20 text-sky-400 hover:bg-sky-500/30"
                    : isClear
                      ? "bg-rose-500/15 text-rose-400 hover:bg-rose-500/25"
                      : "bg-black/[0.05] dark:bg-white/[0.07] text-neutral-800 dark:text-white hover:bg-black/[0.1] dark:hover:bg-white/15"
              )}
            >
              {k}
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
