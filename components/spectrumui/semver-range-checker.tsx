"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Package, XCircle } from "lucide-react";

export interface SemverRangeCheckerProps {
  className?: string;
}

const VERSIONS = ["2.4.0", "2.4.7", "2.5.1", "3.0.0"];

export function SemverRangeChecker({ className = "" }: SemverRangeCheckerProps) {
  const [range, setRange] = useState<"^2.4.0" | "~2.4.0" | ">=2.5.0">("^2.4.0");

  const results = useMemo(
    () =>
      VERSIONS.map((v) => {
        const [maj, min] = v.split(".").map(Number);
        let ok = false;
        if (range === "^2.4.0") ok = maj === 2 && min >= 4;
        if (range === "~2.4.0") ok = maj === 2 && min === 4;
        if (range === ">=2.5.0") ok = maj > 2 || (maj === 2 && min >= 5);
        return { v, ok };
      }),
    [range]
  );

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Package className="h-4 w-4 text-sky-500" />
          <span>Semver Range Tester</span>
        </div>
        <div className="flex gap-1">
          {(["^2.4.0", "~2.4.0", ">=2.5.0"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                range === r
                  ? "bg-sky-600 text-white"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {results.map((item) => (
          <div
            key={item.v}
            className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 font-mono text-xs dark:bg-zinc-900"
          >
            <span>{item.v}</span>
            {item.ok ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <XCircle className="h-3.5 w-3.5 text-zinc-400" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
