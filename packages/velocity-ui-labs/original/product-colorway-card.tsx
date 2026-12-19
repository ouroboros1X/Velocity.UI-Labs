"use client"

import * as React from "react"
import { Check, ShoppingBag } from "lucide-react"

export interface ProductColorwayCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const COLORWAYS = [
  { name: "Obsidian", hex: "#0f172a", bg: "linear-gradient(135deg,#0f172a,#334155)" },
  { name: "Cobalt", hex: "#2563eb", bg: "linear-gradient(135deg,#1d4ed8,#0284c7)" },
  { name: "Emerald", hex: "#059669", bg: "linear-gradient(135deg,#059669,#0d9488)" },
  { name: "Crimson", hex: "#e11d48", bg: "linear-gradient(135deg,#be123c,#fb7185)" },
]

/** E-commerce SKU card with live colorway gradient preview, size pills and add-to-bag state. */
export function ProductColorwayCard({ className, ...props }: ProductColorwayCardProps) {
  const [colorIdx, setColorIdx] = React.useState(0)
  const [size, setSize] = React.useState("M")
  const [bagCount, setBagCount] = React.useState(0)

  const color = COLORWAYS[colorIdx]

  return (
    <div
      className={[
        "mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div
        className="flex h-36 items-end justify-between p-4 text-white transition-all duration-300"
        style={{ background: color.bg }}
      >
        <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
          {color.name} · {size}
        </span>
        <span className="font-mono text-sm font-bold">$128</span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Studio Shell Jacket</h3>
          <p className="text-[11px] text-neutral-500">3-layer breathable technical fleece</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {COLORWAYS.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                aria-label={c.name}
                onClick={() => setColorIdx(idx)}
                className={`size-5 rounded-full border transition ${
                  colorIdx === idx ? "scale-110 ring-2 ring-sky-500 ring-offset-2 dark:ring-offset-neutral-950" : "border-black/15"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          <div className="flex gap-1">
            {["S", "M", "L"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  size === s
                    ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                    : "border border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setBagCount((c) => c + 1)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-neutral-900 py-2 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
        >
          {bagCount > 0 ? <Check className="size-3.5 text-emerald-400" /> : <ShoppingBag className="size-3.5" />}
          {bagCount > 0 ? `In Bag (${bagCount})` : "Add to Bag"}
        </button>
      </div>
    </div>
  )
}
