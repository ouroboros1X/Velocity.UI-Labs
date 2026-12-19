"use client";

import React, { useState } from "react";

export interface FlowingMenuItem {
  label: string;
  marquee: string;
  href?: string;
}

export interface FlowingMenuProps {
  items?: FlowingMenuItem[];
  className?: string;
}

const DEFAULT_ITEMS: FlowingMenuItem[] = [
  { label: "Design System", marquee: "Tokens • Typography • Motion • Accessibility" },
  { label: "Interactive Blocks", marquee: "Dashboards • Billing • AI Workspaces • Tables" },
  { label: "Velocity MCP", marquee: "Canonical Registry • CLI Sync • Live Discovery" },
];

export function FlowingMenu({ items = DEFAULT_ITEMS, className = "" }: FlowingMenuProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className={`w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityFlowMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      {items.map((item, idx) => {
        const active = hovered === idx;
        return (
          <a
            key={item.label}
            href={item.href ?? "#"}
            onClick={(e) => {
              if (!item.href) e.preventDefault();
            }}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(idx)}
            onBlur={() => setHovered(null)}
            className="relative flex h-14 items-center justify-center overflow-hidden border-b border-zinc-200 last:border-b-0 focus:outline-none dark:border-zinc-800"
          >
            <span
              className={`text-sm font-semibold tracking-tight transition-opacity duration-200 ${
                active ? "opacity-0" : "text-zinc-900 opacity-100 dark:text-zinc-100"
              }`}
            >
              {item.label}
            </span>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 flex items-center bg-zinc-900 text-white transition-transform duration-300 dark:bg-indigo-600 ${
                active ? "translate-y-0" : "translate-y-full"
              }`}
            >
              <div
                className="flex whitespace-nowrap text-xs font-medium uppercase tracking-widest"
                style={{ animation: "velocityFlowMarquee 10s linear infinite" }}
              >
                <span className="px-4">{item.marquee}</span>
                <span className="px-4">{item.marquee}</span>
                <span className="px-4">{item.marquee}</span>
                <span className="px-4">{item.marquee}</span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
