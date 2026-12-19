"use client";

import React, { useState } from "react";
import { SearchX } from "lucide-react";

const SUGGESTIONS = ["alpha-slider", "ring-progress", "warp-background", "hero-split-product-block"];

export function EmptySearchSuggestionsBlock({ variant = "Suggestions" }: { variant?: string }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="w-full max-w-md rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900">
        <SearchX className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {selected ? `Jumping to "${selected}"` : `No matching components (${variant})`}
      </h3>
      <p className="mt-1 text-zinc-500">Try one of these popular queries or clear your active filters.</p>

      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSelected(s)}
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] text-zinc-700 hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {s}
          </button>
        ))}
      </div>

      {selected && (
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="mt-3 text-[11px] font-medium text-indigo-600 dark:text-indigo-400"
        >
          Reset selection
        </button>
      )}
    </div>
  );
}

export function Demo({ variant = "Suggestions" }: { variant?: string }) {
  return <EmptySearchSuggestionsBlock variant={variant} />;
}

export default Demo;
