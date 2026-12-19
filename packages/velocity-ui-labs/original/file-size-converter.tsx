"use client";

import React, { useMemo, useState } from "react";
import { HardDrive } from "lucide-react";

export interface FileSizeConverterProps {
  className?: string;
}

export function FileSizeConverter({ className = "" }: FileSizeConverterProps) {
  const [megabytes, setMegabytes] = useState(256);
  const [mode, setMode] = useState<"binary" | "decimal">("binary");

  const values = useMemo(() => {
    const base = mode === "binary" ? 1024 : 1000;
    const bytes = megabytes * base * base;
    const kb = bytes / base;
    const gb = megabytes / base;
    return {
      bytes: bytes.toLocaleString(),
      kb: kb.toLocaleString(undefined, { maximumFractionDigits: 1 }),
      gb: gb.toFixed(3),
      unitK: mode === "binary" ? "KiB" : "KB",
      unitM: mode === "binary" ? "MiB" : "MB",
      unitG: mode === "binary" ? "GiB" : "GB",
    };
  }, [megabytes, mode]);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <HardDrive className="h-4 w-4 text-cyan-500" />
          <span>File Size Converter</span>
        </div>
        <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          {(["binary", "decimal"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${
                mode === m
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={1}
          max={100000}
          value={megabytes}
          onChange={(e) => setMegabytes(Math.max(1, Number(e.target.value) || 1))}
          className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs outline-none focus:border-cyan-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <span className="text-xs font-semibold text-zinc-500">{values.unitM}</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-zinc-500">{values.unitK}</div>
          <div className="mt-0.5 font-mono font-semibold">{values.kb}</div>
        </div>
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-zinc-500">{values.unitG}</div>
          <div className="mt-0.5 font-mono font-semibold">{values.gb}</div>
        </div>
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-zinc-500">Bytes</div>
          <div className="mt-0.5 truncate font-mono font-semibold">{values.bytes}</div>
        </div>
      </div>
    </div>
  );
}
