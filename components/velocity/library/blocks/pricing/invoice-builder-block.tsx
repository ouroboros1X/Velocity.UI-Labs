"use client"

import * as React from "react"
import { Plus, Trash2 } from "lucide-react"

export type InvoiceBuilderBlockVariant = "Editor" | "Compact"

export interface InvoiceBuilderBlockProps {
  variant?: InvoiceBuilderBlockVariant
  className?: string
}

interface Line {
  id: string
  desc: string
  qty: number
  rate: number
}

/** Interactive invoice generator computing live line totals, tax and grand total with inline add/remove. */
export function InvoiceBuilderBlock({ variant = "Editor", className }: InvoiceBuilderBlockProps) {
  const [lines, setLines] = React.useState<Line[]>([
    { id: "1", desc: "Design System Architecture", qty: 1, rate: 1200 },
    { id: "2", desc: "Custom Shader Pack", qty: 2, rate: 350 },
  ])

  const subtotal = lines.reduce((acc, l) => acc + l.qty * l.rate, 0)
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + tax

  const addLine = () => {
    setLines((prev) => [...prev, { id: String(Date.now()), desc: "Additional Seat", qty: 1, rate: 150 }])
  }

  return (
    <section
      className={[
        "mx-auto w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
        <div>
          <h3 className="text-sm font-bold">Invoice #INV-2026-09</h3>
          <p className="text-[11px] text-neutral-500">Mode: {variant}</p>
        </div>
        <button
          type="button"
          onClick={addLine}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
        >
          <Plus className="size-3.5" />
          Add Line
        </button>
      </div>

      <div className="mt-3 space-y-2">
        {lines.map((l) => (
          <div key={l.id} className="grid grid-cols-[1fr_56px_74px_24px] items-center gap-2 text-xs">
            <input
              value={l.desc}
              onChange={(e) => setLines((prev) => prev.map((x) => (x.id === l.id ? { ...x, desc: e.target.value } : x)))}
              className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 outline-none dark:border-neutral-800 dark:bg-neutral-900"
            />
            <input
              type="number"
              min={1}
              value={l.qty}
              onChange={(e) => setLines((prev) => prev.map((x) => (x.id === l.id ? { ...x, qty: Math.max(1, Number(e.target.value)) } : x)))}
              className="rounded-lg border border-neutral-200 bg-neutral-50 px-2 py-1.5 text-center font-mono outline-none dark:border-neutral-800 dark:bg-neutral-900"
            />
            <span className="text-right font-mono font-semibold">${l.qty * l.rate}</span>
            <button
              type="button"
              aria-label="Remove item"
              onClick={() => setLines((prev) => prev.filter((x) => x.id !== l.id))}
              className="text-neutral-400 hover:text-rose-500"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-1 border-t border-neutral-200 pt-3 text-xs dark:border-neutral-800">
        <div className="flex justify-between text-neutral-500">
          <span>Subtotal</span>
          <span className="font-mono">${subtotal}</span>
        </div>
        <div className="flex justify-between text-neutral-500">
          <span>Tax (10%)</span>
          <span className="font-mono">${tax}</span>
        </div>
        <div className="flex justify-between pt-1 text-sm font-bold">
          <span>Total Due</span>
          <span className="font-mono text-sky-600 dark:text-sky-400">${total}</span>
        </div>
      </div>
    </section>
  )
}
