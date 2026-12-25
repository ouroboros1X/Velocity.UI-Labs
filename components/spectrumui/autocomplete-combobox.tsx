"use client";

import React, { useMemo, useState } from "react";
import { X } from "lucide-react";

export interface AutocompleteComboboxProps {
  options?: string[];
  className?: string;
}

const DEFAULT_OPTIONS = [
  "HeroUI",
  "shadcn/ui",
  "Aceternity UI",
  "Velocity Core",
  "Velocity 3D",
  "Velocity Blocks",
  "Velocity Motion",
  "Velocity MCP",
];

export function AutocompleteCombobox({
  options = DEFAULT_OPTIONS,
  className = "",
}: AutocompleteComboboxProps) {
  const [query, setQuery] = useState("React");
  const [open, setOpen] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(
    () => options.filter((o) => o.toLowerCase().includes(query.toLowerCase())),
    [options, query],
  );

  const select = (val: string) => {
    setQuery(val);
    setOpen(false);
  };

  return (
    <div className={`w-full max-w-xs space-y-1.5 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <label className="block font-medium text-zinc-700 dark:text-zinc-300">Reference Ecosystem</label>
      <div className="relative flex items-center">
        <input
          type="text"
          role="combobox"
          aria-expanded={open}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIdx(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && filtered.length) {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % filtered.length);
            } else if (e.key === "ArrowUp" && filtered.length) {
              e.preventDefault();
              setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (e.key === "Enter" && filtered.length) {
              e.preventDefault();
              select(filtered[activeIdx % filtered.length]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder="Search library..."
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-7 pl-3 text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setOpen(true);
            }}
            className="absolute right-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div role="listbox" className="max-h-36 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          {filtered.length === 0 && <div className="py-3 text-center text-zinc-400">No matches found</div>}
          {filtered.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              role="option"
              aria-selected={idx === activeIdx}
              onClick={() => select(opt)}
              className={`block w-full rounded-lg px-2.5 py-1.5 text-left transition ${
                idx === activeIdx ? "bg-indigo-500/10 font-medium text-indigo-600 dark:text-indigo-400" : "text-zinc-700 dark:text-zinc-300"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
