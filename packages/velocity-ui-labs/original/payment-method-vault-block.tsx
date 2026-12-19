"use client";

import React, { useState } from "react";
import { CreditCard, Trash2 } from "lucide-react";

export type PaymentMethodVaultBlockVariant = "Cards" | "Compact";

export interface PaymentMethodVaultBlockProps {
  variant?: PaymentMethodVaultBlockVariant;
  className?: string;
}

const INITIAL_CARDS = [
  { id: "pm1", brand: "Visa", last4: "4242", exp: "09/28" },
  { id: "pm2", brand: "Mastercard", last4: "8819", exp: "11/27" },
];

export function PaymentMethodVaultBlock({
  variant = "Cards",
  className = "",
}: PaymentMethodVaultBlockProps) {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [defaultId, setDefaultId] = useState("pm1");

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <CreditCard className="h-4 w-4 text-indigo-500" />
        <span>Saved Payment Methods ({variant})</span>
      </div>

      <div className="space-y-2">
        {cards.map((c) => {
          const isDefault = c.id === defaultId;
          return (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="font-semibold">
                  {c.brand} •••• {c.last4}
                </div>
                <div className="text-[11px] text-zinc-500">Expires {c.exp}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDefaultId(c.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    isDefault
                      ? "bg-indigo-600 text-white"
                      : "border border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {isDefault ? "Default" : "Make Default"}
                </button>
                <button
                  type="button"
                  onClick={() => setCards((prev) => prev.filter((x) => x.id !== c.id))}
                  aria-label="Remove card"
                  className="text-zinc-400 hover:text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
