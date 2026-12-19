"use client";

import React, { useRef, useState } from "react";
import { Compass, FolderKanban, Home, Mail, Search, Settings, Terminal } from "lucide-react";

export interface ProximityDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface ProximityDockProps {
  items?: ProximityDockItem[];
  className?: string;
}

const DEFAULT_DOCK_ITEMS: ProximityDockItem[] = [
  { id: "home", label: "Home", icon: <Home className="h-5 w-5" /> },
  { id: "explore", label: "Explore", icon: <Compass className="h-5 w-5" /> },
  { id: "search", label: "Search", icon: <Search className="h-5 w-5" /> },
  { id: "projects", label: "Projects", icon: <FolderKanban className="h-5 w-5" /> },
  { id: "terminal", label: "CLI", icon: <Terminal className="h-5 w-5" /> },
  { id: "inbox", label: "Inbox", icon: <Mail className="h-5 w-5" /> },
  { id: "settings", label: "Settings", icon: <Settings className="h-5 w-5" /> },
];

export function ProximityDock({ items = DEFAULT_DOCK_ITEMS, className = "" }: ProximityDockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [activeId, setActiveId] = useState<string>("home");
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scaleFor = (idx: number) => {
    if (mouseX === null) return 1;
    const el = itemRefs.current[idx];
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - center);
    const maxDist = 110;
    if (dist > maxDist) return 1;
    return 1 + 0.45 * (1 - dist / maxDist);
  };

  return (
    <div
      onMouseMove={(e) => setMouseX(e.clientX)}
      onMouseLeave={() => setMouseX(null)}
      className={`inline-flex items-end gap-2 rounded-2xl border border-zinc-200 bg-white/80 px-3 py-2.5 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80 ${className}`}
    >
      {items.map((item, idx) => {
        const scale = scaleFor(idx);
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            title={item.label}
            aria-label={item.label}
            onClick={() => setActiveId(item.id)}
            style={{
              transform: `scale(${scale.toFixed(3)}) translateY(${-((scale - 1) * 12).toFixed(1)}px)`,
            }}
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-transform duration-150 ease-out hover:text-zinc-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:text-white"
          >
            {item.icon}
            <span className="pointer-events-none absolute -top-7 rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-zinc-100 dark:text-zinc-950">
              {item.label}
            </span>
            {isActive && <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-indigo-500" />}
          </button>
        );
      })}
    </div>
  );
}
