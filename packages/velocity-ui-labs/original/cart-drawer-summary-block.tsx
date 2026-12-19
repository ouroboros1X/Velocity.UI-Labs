"use client";

import React, { useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";

export type CartDrawerSummaryBlockVariant = "Drawer" | "Compact";

export interface CartDrawerSummaryBlockProps {
  variant?: CartDrawerSummaryBlockVariant;
  className?: string;
}

interface CartItem {
  id: string;
  name: string;
  meta: string;
  price: number;
  qty: number;
}

const INITIAL_CART: CartItem[] = [
  { id: "c1", name: "Velocity Pro Team License", meta: "Annual · 10 seats", price: 290, qty: 1 },
  { id: "c2", name: "Custom Theme Pack", meta: "Figma + Tailwind tokens", price: 49, qty: 2 },
];

export function CartDrawerSummaryBlock({
  variant = "Drawer",
  className = "",
}: CartDrawerSummaryBlockProps) {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART);
  const [promo, setPromo] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [checkedOut, setCheckedOut] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCheckedOut(false);
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = appliedPromo === "VELOCITY20" ? Math.round(subtotal * 0.2) : 0;
    const total = Math.max(0, subtotal - discount);
    return { subtotal, discount, total };
  }, [items, appliedPromo]);

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promo.trim().toUpperCase();
    if (!code) return;
    setAppliedPromo(code === "VELOCITY20" ? "VELOCITY20" : "INVALID");
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Order Summary</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {items.reduce((acc, i) => acc + i.qty, 0)} items · {variant} mode
            </p>
          </div>
        </div>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold tabular-nums dark:bg-zinc-900">
          ${totals.total}
        </span>
      </div>

      <div className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 py-3">
            <div>
              <div className="text-xs font-semibold">{item.name}</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {item.meta} · ${item.price} each
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  aria-label={`Decrease ${item.name}`}
                  onClick={() => updateQty(item.id, -1)}
                  className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-6 text-center text-xs font-medium tabular-nums">{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Increase ${item.name}`}
                  onClick={() => updateQty(item.id, 1)}
                  className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.name}`}
                onClick={() => updateQty(item.id, -item.qty)}
                className="p-1.5 text-zinc-400 hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
            Your cart is empty.
          </div>
        )}
      </div>

      <form onSubmit={applyCode} className="mt-3 flex gap-2">
        <div className="relative flex-1">
          <Tag className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
            placeholder="Promo code (try VELOCITY20)"
            className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-2.5 text-xs outline-none focus:border-amber-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </div>
        <button
          type="submit"
          className="h-8 rounded-lg border border-zinc-200 px-3 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          Apply
        </button>
      </form>

      {appliedPromo === "VELOCITY20" && (
        <div className="mt-2 text-[11px] text-emerald-600 dark:text-emerald-400">
          20% discount applied (-${totals.discount})
        </div>
      )}
      {appliedPromo === "INVALID" && (
        <div className="mt-2 text-[11px] text-rose-500">
          Code not recognized. Try VELOCITY20.
        </div>
      )}

      <div className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs dark:border-zinc-800">
        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
          <span>Subtotal</span>
          <span className="tabular-nums">${totals.subtotal}</span>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
            <span>Discount</span>
            <span className="tabular-nums">-${totals.discount}</span>
          </div>
        )}
        <div className="flex justify-between pt-1 text-sm font-semibold">
          <span>Total Due</span>
          <span className="tabular-nums">${totals.total}</span>
        </div>
      </div>

      <button
        type="button"
        disabled={items.length === 0}
        onClick={() => setCheckedOut(true)}
        className="mt-4 w-full rounded-xl bg-zinc-900 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-40 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
      >
        {checkedOut ? "Order Confirmed — Receipt Sent" : `Checkout · $${totals.total}`}
      </button>
    </div>
  );
}
