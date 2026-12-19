"use client";

import React, { useState } from "react";
import { Command } from "lucide-react";

export interface KeyboardShortcutBarProps {
  className?: string;
}

const SHORTCUTS = [
  { id: "search", label: "Quick Search", mac: ["⌘", "K"], win: ["Ctrl", "K"] },
  { id: "save", label: "Save Draft", mac: ["⌘", "S"], win: ["Ctrl", "S"] },
  { id: "deploy", label: "Ship Preview", mac: ["⌘", "⇧", "P"], win: ["Ctrl", "Shift", "P"] },
  { id: "theme", label: "Toggle Theme", mac: ["⌘", "J"], win: ["Ctrl", "J"] },
];

export function KeyboardShortcutBar({ className = "" }: KeyboardShortcutBarProps) {
  const [os, setOs] = useState<"mac" | "win">("mac");
  const [activeId, setActiveId] = useState("search");

  return (
    <div
      className={`w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <Command className="h-3.5 w-3.5 text-indigo-500" />
          <span>Workspace Shortcuts</span>
        </div>
        <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          {(["mac", "win"] as const).map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => setOs(platform)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                os === platform
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {platform === "mac" ? "macOS" : "Windows"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {SHORTCUTS.map((sc) => {
          const keys = os === "mac" ? sc.mac : sc.win;
          const active = activeId === sc.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveId(sc.id)}
              className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition ${
                active
                  ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                  : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              <span>{sc.label}</span>
              <span className="flex items-center gap-0.5">
                {keys.map((k) => (
                  <kbd
                    key={k}
                    className="rounded border border-zinc-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-800 shadow-2xs dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {k}
                  </kbd>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
