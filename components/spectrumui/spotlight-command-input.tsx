"use client";

import React, { useMemo, useState } from "react";
import { CornerDownLeft, Search } from "lucide-react";

export interface SpotlightCommandInputProps {
  className?: string;
}

const COMMANDS = [
  { id: "c1", title: "Create New Component", group: "Registry" },
  { id: "c2", title: "Toggle Dark Mode", group: "Appearance" },
  { id: "c3", title: "Copy Install Command", group: "CLI" },
  { id: "c4", title: "Inspect MCP Schema", group: "Developer" },
];

export function SpotlightCommandInput({ className = "" }: SpotlightCommandInputProps) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("c1");
  const [ran, setRan] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      COMMANDS.filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase())),
    [query]
  );

  return (
    <div
      className={`w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-zinc-200 px-3 py-2.5 dark:border-zinc-800">
        <Search className="h-4 w-4 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search commands..."
          className="flex-1 bg-transparent outline-none"
        />
        {ran && <span className="text-[11px] font-medium text-emerald-500">Ran: {ran}</span>}
      </div>

      <div className="p-1.5">
        {filtered.map((cmd) => (
          <button
            key={cmd.id}
            type="button"
            onClick={() => {
              setSelectedId(cmd.id);
              setRan(cmd.title);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition ${
              selectedId === cmd.id
                ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                : "hover:bg-zinc-100 dark:hover:bg-zinc-900"
            }`}
          >
            <span className="font-medium">{cmd.title}</span>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-zinc-400">
              {cmd.group}
              <CornerDownLeft className="h-3 w-3" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
