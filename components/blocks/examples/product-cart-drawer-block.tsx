"use client";

import React, { useState } from "react";
import { ShoppingBag, Trash2 } from "lucide-react";

export function ProductCartDrawerBlock({ variant = "Bag" }: { variant?: string }) {
  const [items, setItems] = useState([
    { id: "1", name: "Mechanical Keycap Set", price: 68, qty: 1 },
    { id: "2", name: "Aluminum Desk Mat", price: 42, qty: 1 },
  ]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const freeShipAt = 100;
  const pct = Math.min(100, Math.round((subtotal / freeShipAt) * 100));

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <ShoppingBag className="h-4 w-4 text-indigo-500" />
          Shopping Bag ({variant})
        </span>
        <span className="font-mono text-[11px] text-zinc-500">{items.length} items</span>
      </div>

      <div className="mb-3 rounded-xl bg-zinc-50 p-2.5 dark:bg-zinc-900">
        <div className="mb-1.5 flex justify-between text-[11px]">
          <span className="text-zinc-600 dark:text-zinc-400">
            {subtotal >= freeShipAt ? "Free shipping unlocked" : `$${freeShipAt - subtotal} away from free shipping`}
          </span>
          <span className="font-mono">{pct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-2.5">
            <div>
              <div className="font-medium text-zinc-900 dark:text-zinc-100">{item.name}</div>
              <div className="font-mono text-[11px] text-zinc-500">${item.price}</div>
            </div>
            <button
              type="button"
              aria-label={`Remove ${item.name}`}
              onClick={() => setItems((p) => p.filter((x) => x.id !== item.id))}
              className="rounded p-1 text-zinc-400 hover:text-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-zinc-200 pt-3 font-semibold dark:border-zinc-800">
        <span>Subtotal</span>
        <span className="font-mono text-sm">${subtotal}</span>
      </div>
    </div>
  );
}

export function Demo({ variant = "Bag" }: { variant?: string }) {
  return <ProductCartDrawerBlock variant={variant} />;
}

export default Demo;
