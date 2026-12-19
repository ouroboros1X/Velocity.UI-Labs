"use client";

import React, { useState } from "react";
import { Compass, Layers, Search, Settings, Terminal } from "lucide-react";

export interface FloatingDockBarProps {
  className?: string;
}

const ROUTES = [
  { id: "discover", label: "Discover", icon: <Compass className="h-4 w-4" /> },
  { id: "blocks", label: "Blocks", icon: <Layers className="h-4 w-4" /> },
  { id: "search", label: "Search", icon: <Search className="h-4 w-4" /> },
  { id: "cli", label: "CLI", icon: <Terminal className="h-4 w-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export function FloatingDockBar({ className = "" }: FloatingDockBarProps) {
  const [active, setActive] = useState("discover");

  return (
    <div className={`inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/90 px-3 py-2 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90 ${className}`}>
      {ROUTES.map((r) => {
        const isOn = active === r.id;
        return (
          <button
            key={r.id}
            type="button"
            aria-label={r.label}
            title={r.label}
            onClick={() => setActive(r.id)}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-150 hover:-translate-y-1 ${
              isOn
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            }`}
          >
            {r.icon}
          </button>
        );
      })}
    </div>
  );
}
