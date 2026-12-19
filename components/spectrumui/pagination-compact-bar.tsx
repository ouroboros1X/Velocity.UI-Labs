"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationCompactBarProps {
  totalPages?: number;
  className?: string;
}

export function PaginationCompactBar({ totalPages = 12, className = "" }: PaginationCompactBarProps) {
  const [page, setPage] = useState(4);

  const pages = [1, Math.max(2, page - 1), page, Math.min(totalPages - 1, page + 1), totalPages]
    .filter((v, i, arr) => v >= 1 && v <= totalPages && arr.indexOf(v) === i)
    .sort((a, b) => a - b);

  return (
    <nav aria-label="Pagination" className={`inline-flex items-center gap-1 rounded-2xl border border-zinc-200 bg-white p-2 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="rounded-lg p-1.5 text-zinc-600 hover:bg-zinc-100 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-900"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>

      {pages.map((n, idx) => (
        <React.Fragment key={n}>
          {idx > 0 && n - pages[idx - 1] > 1 && <span className="px-1 text-zinc-400">...</span>}
          <button
            type="button"
            aria-current={page === n ? "page" : undefined}
            onClick={() => setPage(n)}
            className={`min-w-[28px] rounded-lg px-2 py-1 font-mono font-medium transition ${
              page === n
                ? "bg-indigo-600 text-white"
                : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
            }`}
          >
            {n}
          </button>
        </React.Fragment>
      ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        className="rounded-lg p-1.5 text-zinc-600 hover:bg-zinc-100 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-900"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </nav>
  );
}
