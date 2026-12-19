"use client";

import React, { useState } from "react";
import { Compass, Folder, Home, Settings, Terminal } from "lucide-react";

export interface FloatingDockRailProps {
  className?: string;
}

const APPS = [
  { id: "home", label: "Home", icon: Home },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "files", label: "Files", icon: Folder },
  { id: "cli", label: "Terminal", icon: Terminal },
  { id: "prefs", label: "Settings", icon: Settings },
] as const;

export function FloatingDockRail({ className = "" }: FloatingDockRailProps) {
  const [active, setActive] = useState<string>("home");
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div
      className={`inline-flex items-end gap-2 rounded-2xl border border-zinc-200 bg-white/90 px-3 py-2 shadow-md backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90 ${className}`}
    >
      {APPS.map((app) => {
        const Icon = app.icon;
        const isHovered = hovered === app.id;
        const isActive = active === app.id;
        return (
          <button
            key={app.id}
            type="button"
            aria-label={app.label}
            onMouseEnter={() => setHovered(app.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActive(app.id)}
            className={`relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-transform duration-150 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 ${
              isHovered ? "-translate-y-1.5 scale-110" : ""
            }`}
          >
            <Icon className="h-4 w-4" />
            {isActive && (
              <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-indigo-500" />
            )}
          </button>
        );
      })}
    </div>
  );
}
