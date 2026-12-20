"use client";

import React, { useState } from "react";
import { Tag } from "lucide-react";

export type CheckoutCouponAppliedBlockVariant = "Summary" | "Compact";

export interface CheckoutCouponAppliedBlockProps {
  variant?: CheckoutCouponAppliedBlockVariant;
  className?: string;
}

export function CheckoutCouponAppliedBlock({
  variant = "Summary",
  className = "",
}: CheckoutCouponAppliedBlockProps) {
  const [coupon, setCoupon] = useState("LAUNCH20");
  const [applied, setApplied] = useState(true);

  const subtotal = 290;
  const discount = applied ? 58 : 0;
  const total = subtotal - discount;

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Tag className="h-4 w-4 text-emerald-500" />
          Checkout Total ({variant})
        </span>
        <span className="text-lg font-bold tabular-nums">${total}</span>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={coupon}
          onChange={(e) => {
            setCoupon(e.target.value);
            setApplied(false);
          }}
          className="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 font-mono uppercase outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="button"
          onClick={() => setApplied(coupon.trim().toUpperCase() === "LAUNCH20")}
          className="h-8 rounded-lg bg-zinc-900 px-3 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          {applied ? "Applied (-20%)" : "Apply"}
        </button>
      </div>

      <div className="mt-3 space-y-1 border-t border-zinc-200 pt-2.5 dark:border-zinc-800">
        <div className="flex justify-between text-zinc-500">
          <span>Subtotal</span>
          <span>${subtotal}</span>
        </div>
        {applied && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
            <span>Coupon (LAUNCH20)</span>
            <span>-${discount}</span>
          </div>
        )}
      </div>
    </div>
  );
}
