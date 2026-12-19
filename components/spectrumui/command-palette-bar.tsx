"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface CommandEntry {
  id: string;
  label: string;
  shortcut: string;
  group: string;
}

export interface CommandPaletteBarProps {
  entries?: CommandEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: CommandEntry[] = [
  { id: "new-comp", label: "Create new component", shortcut: "⌘N", group: "Actions" },
  { id: "sync-mcp", label: "Sync Velocity MCP registry", shortcut: "⌘M", group: "Tools" },
  { id: "toggle-theme", label: "Toggle dark mode", shortcut: "⌘D", group: "Preferences" },
  { id: "open-docs", label: "Open API documentation", shortcut: "⌘/", group: "Navigation" },
];

export function CommandPaletteBar({ entries = DEFAULT_ENTRIES, className = "" }: CommandPaletteBarProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [lastRun, setLastRun] = useState<string | null>(null);

  const filtered = useMemo(
    () => entries.filter((e) => e.label.toLowerCase().includes(query.toLowerCase()) || e.group.toLowerCase().includes(query.toLowerCase())),
    [entries, query],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      setLastRun(filtered[activeIdx % filtered.length].label);
    }
  };

  return (
    <div className={`w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white text-xs shadow-lg dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center gap-2 border-b border-zinc-200 px-3 py-2.5 dark:border-zinc-800">
        <Search className="h-3.5 w-3.5 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Type a command or search..."
          className="flex-1 bg-transparent text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
        />
        <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-900">ESC</kbd>
      </div>

      <div className="max-h-44 overflow-y-auto p-1.5">
        {filtered.length === 0 && <div className="py-4 text-center text-zinc-400">No matching commands</div>}
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLastRun(item.label)}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition ${
              idx === activeIdx ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" : "text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900"
            }`}
          >
            <span>{item.label}</span>
            <span className="font-mono text-[10px] text-zinc-400">{item.shortcut}</span>
          </button>
        ))}
      </div>

      {lastRun && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-3 py-1.5 text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
          Executed: <span className="font-medium text-zinc-800 dark:text-zinc-200">{lastRun}</span>
        </div>
      )}
    </div>
  );
}
