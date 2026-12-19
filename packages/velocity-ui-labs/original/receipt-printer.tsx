"use client"

import * as React from "react"
import { RotateCcw, Scissors } from "lucide-react"

export interface ReceiptLineItem {
  label: string
  amount: string
}

export interface ReceiptPrinterProps extends React.HTMLAttributes<HTMLDivElement> {
  merchant?: string
  receiptId?: string
  items: ReceiptLineItem[]
  total: string
  footerNote?: string
  onTear?: () => void
}

/** Tactile thermal printer card with staggered receipt printing reveal and drag-or-click tear perforation. */
export function ReceiptPrinter({
  merchant = "VELOCITY LABS",
  receiptId = "#VX-4092",
  items,
  total,
  footerNote = "THANK YOU FOR BUILDING",
  onTear,
  className,
  ...props
}: ReceiptPrinterProps) {
  const [printedCount, setPrintedCount] = React.useState(0)
  const [torn, setTorn] = React.useState(false)
  const [dragY, setDragY] = React.useState(0)
  const dragStart = React.useRef<number | null>(null)

  React.useEffect(() => {
    if (torn) return
    setPrintedCount(0)
    const timer = window.setInterval(() => {
      setPrintedCount((prev) => {
        if (prev >= items.length + 2) {
          window.clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 180)
    return () => window.clearInterval(timer)
  }, [items.length, torn])

  const reprint = () => {
    setTorn(false)
    setDragY(0)
  }

  const tear = () => {
    setTorn(true)
    setDragY(0)
    onTear?.()
  }

  return (
    <div
      className={["mx-auto flex w-full max-w-xs flex-col items-center select-none", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {/* Printer Feed Slot */}
      <div className="z-10 flex w-full items-center justify-between rounded-t-2xl border border-neutral-300 bg-neutral-900 px-4 py-3 text-neutral-100 shadow-md dark:border-neutral-700">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[11px] font-semibold tracking-wider">{merchant}</span>
        </div>
        <button
          type="button"
          onClick={reprint}
          aria-label="Reprint receipt"
          className="inline-flex items-center gap-1 rounded-md border border-neutral-700 bg-neutral-800 px-2 py-1 text-[10px] font-medium text-neutral-200 hover:bg-neutral-700"
        >
          <RotateCcw className="size-3" />
          Print
        </button>
      </div>
      <div className="h-2 w-[92%] rounded-b-sm bg-neutral-950 shadow-inner" />

      {/* Paper Receipt Sheet */}
      {!torn ? (
        <div
          onPointerDown={(e) => {
            dragStart.current = e.clientY
          }}
          onPointerMove={(e) => {
            if (dragStart.current == null) return
            const delta = Math.max(0, Math.min(72, e.clientY - dragStart.current))
            setDragY(delta)
          }}
          onPointerUp={() => {
            if (dragY > 44) tear()
            else setDragY(0)
            dragStart.current = null
          }}
          onPointerCancel={() => {
            setDragY(0)
            dragStart.current = null
          }}
          className="relative -mt-1 w-[84%] cursor-grab rounded-b-lg border-x border-b border-neutral-200 bg-neutral-50 px-4 py-4 font-mono text-xs text-neutral-900 shadow-lg transition-transform duration-150 active:cursor-grabbing dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
          style={{ transform: `translateY(${dragY}px)` }}
        >
          <div className="flex items-center justify-between border-b border-dashed border-neutral-300 pb-2 text-[10px] text-neutral-500 dark:border-neutral-700">
            <span>ORDER {receiptId}</span>
            <span>THERMAL POS</span>
          </div>

          <ul className="my-3 space-y-1.5">
            {items.map((item, idx) => (
              <li
                key={item.label}
                className={`flex items-center justify-between transition-all duration-200 ${
                  idx < printedCount ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
                }`}
              >
                <span className="truncate pr-2 text-neutral-700 dark:text-neutral-300">{item.label}</span>
                <span className="font-semibold">{item.amount}</span>
              </li>
            ))}
          </ul>

          <div
            className={`border-t border-dashed border-neutral-300 pt-2 transition-opacity duration-200 dark:border-neutral-700 ${
              printedCount >= items.length + 1 ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span>TOTAL</span>
              <span>{total}</span>
            </div>
            <p className="mt-2 text-center text-[10px] tracking-widest text-neutral-500">{footerNote}</p>
          </div>

          <button
            type="button"
            onClick={tear}
            className="mt-3 flex w-full items-center justify-center gap-1.5 border-t border-dotted border-neutral-300 pt-2 text-[10px] font-medium text-neutral-500 hover:text-neutral-900 dark:border-neutral-700 dark:hover:text-neutral-100"
          >
            <Scissors className="size-3" />
            Drag down or click to tear
          </button>
        </div>
      ) : (
        <div className="mt-2 rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-center text-xs text-neutral-500 dark:border-neutral-700">
          Receipt detached · Click Print above for a fresh slip
        </div>
      )}
    </div>
  )
}
