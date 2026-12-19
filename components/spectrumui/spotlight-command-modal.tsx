"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface SpotlightCommandModalProps {
  className?: string;
}

const ITEMS = [
  { title: "Documentation", hint: "Browse guides & API props", tag: "Docs" },
  { title: "Registry Search", hint: "Find any component by slug", tag: "Search" },
  { title: "MCP Inspector", hint: "Verify canonical tool outputs", tag: "Tools" },
];

export function SpotlightCommandModal({ className = "" }: SpotlightCommandModalProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(ITEMS[0].title);

  const visible = useMemo(
    () => ITEMS.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()) || i.hint.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <div className={`w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white text-xs shadow-lg dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center gap-2 border-b border-zinc-200 px-3.5 py-2.5 dark:border-zinc-800">
        <Search className="h-3.5 w-3.5 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to anything..."
          className="flex-1 bg-transparent text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
        />
        <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-900">⌘K</kbd>
      </div>

      <div className="space-y-1 p-2">
        {visible.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setSelected(item.title)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition ${
              selected === item.title ? "bg-indigo-500/10" : "hover:bg-zinc-50 dark:hover:bg-zinc-900"
            }`}
          >
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">{item.title}</div>
              <div className="text-[11px] text-zinc-500">{item.hint}</div>
            </div>
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
              {item.tag}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
