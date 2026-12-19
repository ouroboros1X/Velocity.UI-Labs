"use client";

import React, { useState } from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";

export interface BreadcrumbOverflowTrailProps {
  className?: string;
}

export function BreadcrumbOverflowTrail({ className = "" }: BreadcrumbOverflowTrailProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <nav
      aria-label="Breadcrumb"
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 ${className}`}
    >
      <span className="hover:text-zinc-900 dark:hover:text-zinc-100">Workspace</span>
      <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
      {expanded ? (
        <>
          <span>Engineering</span>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          <span>Design Systems</span>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand collapsed breadcrumbs"
            className="rounded-md bg-zinc-100 px-1.5 py-0.5 hover:bg-zinc-200 dark:bg-zinc-900"
          >
            <MoreHorizontal className="h-3.5 w-3.5" />
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
        </>
      )}
      <span className="font-semibold text-zinc-900 dark:text-zinc-100">Components</span>
    </nav>
  );
}
