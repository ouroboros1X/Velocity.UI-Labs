"use client";

import React, { useState } from "react";
import { Users } from "lucide-react";

export type SeatAllocationDepartmentBlockVariant = "Departments" | "Compact";

export interface SeatAllocationDepartmentBlockProps {
  variant?: SeatAllocationDepartmentBlockVariant;
  className?: string;
}

const INITIAL_DEPTS = [
  { id: "eng", name: "Engineering", used: 18, cap: 24 },
  { id: "design", name: "Design", used: 7, cap: 10 },
  { id: "product", name: "Product", used: 5, cap: 8 },
];

export function SeatAllocationDepartmentBlock({
  variant = "Departments",
  className = "",
}: SeatAllocationDepartmentBlockProps) {
  const [depts, setDepts] = useState(INITIAL_DEPTS);

  const adjustCap = (id: string, delta: number) => {
    setDepts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, cap: Math.max(d.used, d.cap + delta) } : d))
    );
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-4 text-sm font-semibold">
        <Users className="h-4 w-4 text-emerald-500" />
        <span>Department Seat Caps ({variant})</span>
      </div>

      <div className="space-y-3">
        {depts.map((d) => (
          <div key={d.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{d.name}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-zinc-500">
                  {d.used} / {d.cap} seats
                </span>
                <button
                  type="button"
                  onClick={() => adjustCap(d.id, -1)}
                  className="rounded border border-zinc-200 px-1.5 py-0.5 dark:border-zinc-700"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => adjustCap(d.id, 1)}
                  className="rounded border border-zinc-200 px-1.5 py-0.5 dark:border-zinc-700"
                >
                  +
                </button>
              </div>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${Math.round((d.used / d.cap) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
