"use client";

import React, { useState } from "react";
import { Inbox } from "lucide-react";

export interface EmptyResultIllustrationProps {
  title?: string;
  description?: string;
  className?: string;
}

export function EmptyResultIllustration({
  title = "No records yet",
  description = "Create your first entry to populate this collection.",
  className = "",
}: EmptyResultIllustrationProps) {
  const [created, setCreated] = useState(0);

  return (
    <div className={`w-full max-w-xs rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 dark:bg-zinc-900">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
      <p className="mt-1 text-zinc-500 dark:text-zinc-400">{description}</p>
      <button
        type="button"
        onClick={() => setCreated((c) => c + 1)}
        className="mt-4 rounded-xl bg-zinc-950 px-3.5 py-2 font-semibold text-white hover:bg-zinc-800 dark:bg-indigo-500"
      >
        {created > 0 ? `Created (${created})` : "Create entry"}
      </button>
    </div>
  );
}
