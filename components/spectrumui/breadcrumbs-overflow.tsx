"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbsOverflowProps {
  items?: string[];
  className?: string;
}

const DEFAULT_TRAIL = ["Workspace", "Packages", "velocity-ui-labs", "Components", "Navigation", "Breadcrumbs"];

export function BreadcrumbsOverflow({
  items = DEFAULT_TRAIL,
  className = "",
}: BreadcrumbsOverflowProps) {
  const [expanded, setExpanded] = useState(false);

  const shown = expanded || items.length <= 4 ? items : [items[0], "...", ...items.slice(-2)];

  return (
    <nav aria-label="Breadcrumb" className={`inline-flex flex-wrap items-center gap-1 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      {shown.map((label, idx) => {
        const isLast = idx === shown.length - 1;
        return (
          <React.Fragment key={`${label}-${idx}`}>
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />}
            {label === "..." ? (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label="Expand collapsed breadcrumbs"
                className="rounded px-1.5 py-0.5 font-mono text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                ...
              </button>
            ) : (
              <span className={isLast ? "font-semibold text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400"}>
                {label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
