"use client";

import React, { useState } from "react";

export interface RegexFlagTogglesProps {
  className?: string;
}

const FLAGS = [
  { flag: "g", label: "Global" },
  { flag: "i", label: "Case-insensitive" },
  { flag: "m", label: "Multiline" },
  { flag: "s", label: "DotAll" },
  { flag: "u", label: "Unicode" },
] as const;

export function RegexFlagToggles({ className = "" }: RegexFlagTogglesProps) {
  const [active, setActive] = useState<string[]>(["g", "i"]);

  const toggle = (f: string) => {
    setActive((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
  };

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5">
        <span className="font-semibold">Regex Flags</span>
        <code className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] dark:bg-zinc-900">
          /{active.join("") || "none"}
        </code>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {FLAGS.map((item) => {
          const on = active.includes(item.flag);
          return (
            <button
              key={item.flag}
              type="button"
              onClick={() => toggle(item.flag)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                on
                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "border-zinc-200 text-zinc-500 dark:border-zinc-800"
              }`}
            >
              <span className="font-mono font-bold">{item.flag}</span> · {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
