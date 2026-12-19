"use client";

import React, { useMemo, useState } from "react";
import { Binary } from "lucide-react";

export interface Base64CodecPillProps {
  className?: string;
}

export function Base64CodecPill({ className = "" }: Base64CodecPillProps) {
  const [text, setText] = useState("velocity-ui");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const output = useMemo(() => {
    try {
      return mode === "encode" ? btoa(text) : atob(text);
    } catch {
      return "Invalid Base64 input";
    }
  }, [text, mode]);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Binary className="h-4 w-4 text-emerald-500" />
          Base64 Codec
        </span>
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {(["encode", "decode"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded px-2 py-0.5 text-[11px] font-medium capitalize ${
                mode === m
                  ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 font-mono text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900"
      />
      <div className="mt-2 truncate rounded-lg bg-zinc-950 px-3 py-2 font-mono text-[11px] text-emerald-300">
        {output}
      </div>
    </div>
  );
}
