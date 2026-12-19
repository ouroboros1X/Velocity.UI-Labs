"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface CartLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export function CheckoutOrderSummaryBlock({ variant = "Summary" }: { variant?: string }) {
  const [lines, setLines] = useState<CartLine[]>([
    { id: "pro", name: "Velocity Pro License", price: 149, qty: 1 },
    { id: "mcp", name: "Enterprise MCP Add-on", price: 49, qty: 1 },
  ]);
  const [promo, setPromo] = useState("VELOCITY20");
  const [applied, setApplied] = useState(true);

  const updateQty = (id: string, delta: number) =>
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, l.qty + delta) } : l)));

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const discount = applied && promo.trim().toUpperCase() === "VELOCITY20" ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Order Summary ({variant})</span>
        <span className="font-mono text-[11px] text-zinc-500">{lines.length} items</span>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {lines.map((line) => (
          <div key={line.id} className="flex items-center justify-between py-3">
            <div>
              <div className="font-medium text-zinc-900 dark:text-zinc-100">{line.name}</div>
              <div className="font-mono text-[11px] text-zinc-500">${line.price} each</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease ${line.name}`}
                onClick={() => updateQty(line.id, -1)}
                className="rounded-md border border-zinc-200 p-1 dark:border-zinc-800"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-5 text-center font-mono font-semibold">{line.qty}</span>
              <button
                type="button"
                aria-label={`Increase ${line.name}`}
                onClick={() => updateQty(line.id, 1)}
                className="rounded-md border border-zinc-200 p-1 dark:border-zinc-800"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex gap-2">
        <input
          type="text"
          value={promo}
          onChange={(e) => {
            setPromo(e.target.value);
            setApplied(false);
          }}
          placeholder="Promo code"
          className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono uppercase outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="button"
          onClick={() => setApplied(true)}
          className="rounded-xl border border-zinc-200 px-3 py-1.5 font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          Apply
        </button>
      </div>

      <div className="mt-4 space-y-1 border-t border-zinc-200 pt-3 dark:border-zinc-800">
        <div className="flex justify-between text-zinc-500">
          <span>Subtotal</span>
          <span className="font-mono">${subtotal}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
            <span>Promo (20%)</span>
            <span className="font-mono">-${discount}</span>
          </div>
        )}
        <div className="flex justify-between pt-1 text-sm font-bold text-zinc-950 dark:text-zinc-50">
          <span>Total</span>
          <span className="font-mono">${total}</span>
        </div>
      </div>
    </div>
  );
}

export function Demo({ variant = "Summary" }: { variant?: string }) {
  return <CheckoutOrderSummaryBlock variant={variant} />;
}

export default Demo;
